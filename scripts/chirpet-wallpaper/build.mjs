/**
 * Builds public/apps/chirpet from the Chirpet project next door.
 *
 *   npm install --no-save esbuild
 *   node scripts/chirpet-wallpaper/build.mjs ~/chirpet
 */
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import esbuild from "esbuild";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const chirpet = path.resolve(process.argv[2] ?? "../chirpet");
const out = path.resolve(here, "../../public/apps/chirpet");

await rm(out, { recursive: true, force: true });

const rigs = [];
/** Every picture the birds load, so the page can ask for them up front. */
const pictures = [];
for (const id of (await readdir(path.join(chirpet, "public/birds"))).sort()) {
  const from = path.join(chirpet, "public/birds", id);
  const rig = JSON.parse(
    await readFile(path.join(from, "rig.json"), "utf8").catch(() => "null"),
  );
  if (!rig?.active) continue;
  const to = path.join(out, "birds", id);
  await mkdir(to, { recursive: true });
  for (const name of [
    "source",
    ...(rig.maps ? ["normal", "reflect", "surface"] : []),
  ]) {
    const picture = sharp(path.join(from, `${name}.png`));
    // Chirpet stretches the lighting maps to fit the picture, so half size will do.
    const { width } = await picture.metadata();
    await (name === "source" ? picture : picture.resize(Math.round(width / 2)))
      .webp({ quality: name === "source" ? 84 : 78, alphaQuality: 90 })
      .toFile(path.join(to, `${name}.webp`));
    pictures.push(`birds/${id}/${name}.webp`);
  }
  // `credit` is a working note about where the picture came from, not for the page.
  delete rig.credit;
  rigs.push({ ...rig, image: `birds/${id}/source.webp` });
}

await esbuild.build({
  entryPoints: [path.join(here, "entry.ts")],
  outfile: path.join(out, "app.js"),
  bundle: true,
  minify: true,
  format: "esm",
  splitting: false,
  target: "es2022",
  define: {
    RIGS: JSON.stringify(rigs),
    "process.env.NODE_ENV": '"production"',
  },
  nodePaths: [path.join(chirpet, "node_modules")],
  plugins: [
    {
      name: "chirpet",
      setup(build) {
        build.onResolve({ filter: /^chirpet\// }, (args) => ({
          path:
            path.join(chirpet, "src", args.path.replace(/^chirpet\//, "")) +
            ".ts",
        }));
        build.onResolve({ filter: /\/speakers$/ }, () => ({
          path: path.join(here, "speakers.ts"),
        }));
        // The lighting maps are saved as WebP here.
        build.onLoad({ filter: /render\/puppet\.ts$/ }, async (args) => {
          const source = await readFile(args.path, "utf8");
          if (!source.includes("`${n}.png`"))
            throw new Error("puppet.ts no longer loads its maps as `${n}.png`");
          return {
            contents: source.replace("`${n}.png`", "`${n}.webp`"),
            loader: "ts",
          };
        });
        // Under the desktop's menu bar the notes line needs to sit lower, in smaller type.
        build.onLoad({ filter: /sky\/lines\.ts$/ }, async (args) => {
          const source = await readFile(args.path, "utf8");
          const swaps = [
            ["type = Math.max(13, Math.min(15, W / 80))", "type = Math.max(11, Math.min(12.5, W / 96))"],
            ["top = Math.max(66, H * 0.115)", "top = W < 560 ? H * 0.53 : Math.max(96, H * 0.16)"],
          ];
          let contents = source;
          for (const [from, to] of swaps) {
            if (!contents.includes(from))
              throw new Error(`lines.ts no longer has ${from}`);
            contents = contents.replace(from, to);
          }
          return { contents, loader: "ts" };
        });
      },
    },
  ],
});

await writeFile(
  path.join(out, "index.html"),
  `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Chirpet</title>
<link rel="modulepreload" href="app.js">
${pictures.map((src) => `<link rel="preload" as="image" href="${src}">`).join("\n")}
<style>
  html, body { height: 100%; margin: 0; overflow: hidden; background: #9bcae3; }
  .layer { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity .45s; }
  [data-ready] .layer { opacity: 1; }
  .grain { background-size: 300px; }
  body { transition: background-color 1.2s; }
  body[data-night] { background: #121315; }
  [data-ready][data-night] .grain { opacity: .5; }
  .flock canvas { display: block; }
  .lines { pointer-events: none; font-family: Helvetica, "Helvetica Neue", Arial, sans-serif; }
</style>
<body><script type="module" src="app.js"></script></body>
</html>
`,
);
console.log(
  `Built ${rigs.length} birds into ${path.relative(process.cwd(), out)}`,
);
