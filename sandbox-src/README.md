# Sandbox sources

The project pages show some desktop apps running in a tablet. They're served from `public/sandbox/`.

- **secretaryat**: the app's own `index.html`, `app.js` and `styles.css` (from the Secretaryat
  repo), with `web.js` and `web.css` standing in for the Electron bridge. Images were converted to
  WebP. Edit in place.
- **tabl**: tabl's own Vite build (`dist/`), copied as is.
- **deskkeeper**: Deskkeeper's `src/`, bundled with a pretend desktop in place of the Electron
  bridge. The bridge is `deskkeeper/web-bridge.ts.txt` (`.txt` so this site's type check skips it).
  To rebuild, put Deskkeeper's `src/` next to it as `web-bridge.ts`, add a `web-main.ts` with
  `import './web-bridge'` and `import './src/main'`, then from this repo run:

  ```
  NODE_PATH=$PWD/node_modules npx esbuild <dir>/web-main.ts --bundle --format=esm --jsx=automatic \
    --minify --target=es2020 --define:process.env.NODE_ENV='"production"' \
    --outfile=public/sandbox/deskkeeper/assets/app.js
  ```
