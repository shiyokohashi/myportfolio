/**
 * Folds a sheet of paper into a dart and flies it away, on a 2D canvas.
 *
 * The sheet is cut along its creases into flat facets. Every fold turns the
 * facets on one side of a crease around it, exactly as paper does. Seen without
 * perspective, each facet is a straight stretch of the sheet, so whatever is
 * drawn on the letter stays on the paper as it folds.
 *
 * Sheet units: half the sheet's width is 1, x = 0 is the middle, y points up.
 */
type Point = [number, number];
type Vec3 = [number, number, number];

type Crease = {
  /** A point on the crease, and the unit direction in the sheet towards the part that moves. */
  at: Point;
  toward: Point;
};

type Facet = {
  /** Corners on the unfolded sheet. */
  sheet: Point[];
  /** The same corners once the two nose folds are done. */
  flat: Point[];
  moves: { corner: boolean; edge: boolean; wing: boolean };
  /** Stacking order in the folded paper, 0 at the bottom. */
  layer: number;
  side: 1 | -1;
};

const RAD = Math.PI / 180;
/** How far each half is raised from flat; the wings fold back down by as much. */
const KEEL_ANGLE = 80 * RAD;

const clamp = (t: number) => Math.min(1, Math.max(0, t));
const span = (t: number, from: number, to: number) => clamp((t - from) / (to - from));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Crease through the nose, `angle` away from the middle of the sheet. */
function noseCrease(height: number, angle: number): Crease {
  return { at: [0, height], toward: [Math.cos(angle), Math.sin(angle)] };
}

function creases(height: number) {
  return {
    corner: noseCrease(height, 45 * RAD),
    edge: noseCrease(height, 22.5 * RAD),
    wing: noseCrease(height, 6.5 * RAD),
  };
}

const offset = (p: Point, c: Crease) =>
  (p[0] - c.at[0]) * c.toward[0] + (p[1] - c.at[1]) * c.toward[1];

/** Split a facet along a crease: [the part that stays, the part that moves]. */
function cut(facet: Facet, crease: Crease): [Facet | null, Facet | null] {
  const halves = [1, -1].map((sign) => {
    const sheet: Point[] = [];
    const flat: Point[] = [];
    facet.flat.forEach((p, i) => {
      const j = (i + 1) % facet.flat.length;
      const q = facet.flat[j];
      const a = offset(p, crease) * sign;
      const b = offset(q, crease) * sign;
      if (a <= 1e-6) {
        flat.push(p);
        sheet.push(facet.sheet[i]);
      }
      if ((a < -1e-6 && b > 1e-6) || (a > 1e-6 && b < -1e-6)) {
        const t = a / (a - b);
        const s = facet.sheet[i];
        const e = facet.sheet[j];
        flat.push([mix(p[0], q[0], t), mix(p[1], q[1], t)]);
        sheet.push([mix(s[0], e[0], t), mix(s[1], e[1], t)]);
      }
    });
    return flat.length < 3 ? null : { ...facet, sheet, flat };
  });
  return [halves[0], halves[1]];
}

function foldOver(facet: Facet, crease: Crease): Point[] {
  return facet.flat.map((p) => {
    const d = 2 * offset(p, crease);
    return [p[0] - d * crease.toward[0], p[1] - d * crease.toward[1]];
  });
}

function buildFacets(height: number): Facet[] {
  const { corner, edge, wing } = creases(height);
  const half: Point[] = [[0, 0], [1, 0], [1, height], [0, height]];
  let facets: Facet[] = [
    { sheet: half, flat: half, moves: { corner: false, edge: false, wing: false }, layer: 0, side: 1 },
  ];

  facets = facets.flatMap((facet) => {
    const [stay, move] = cut(facet, corner);
    return [
      stay,
      move && { ...move, flat: foldOver(move, corner), layer: 1, moves: { ...move.moves, corner: true } },
    ].filter((f): f is Facet => Boolean(f));
  });

  facets = facets.flatMap((facet) => {
    const [stay, move] = cut(facet, edge);
    return [
      stay,
      // Folding a stack over turns it upside down.
      move && { ...move, flat: foldOver(move, edge), layer: 3 - move.layer, moves: { ...move.moves, edge: true } },
    ].filter((f): f is Facet => Boolean(f));
  });

  facets = facets.flatMap((facet) => {
    const [stay, move] = cut(facet, wing);
    return [stay, move && { ...move, moves: { ...move.moves, wing: true } }].filter(
      (f): f is Facet => Boolean(f),
    );
  });

  const flip = (p: Point): Point => [-p[0], p[1]];
  return [
    ...facets,
    ...facets.map((f) => ({ ...f, side: -1 as const, sheet: f.sheet.map(flip), flat: f.flat.map(flip) })),
  ];
}

/** Turn a point around a crease; a positive angle lifts the moving side towards the viewer. */
function turn([x, y, z]: Vec3, crease: Crease, angle: number): Vec3 {
  const [nx, ny] = crease.toward;
  const d = offset([x, y], crease);
  const moved = d * Math.cos(angle) - z * Math.sin(angle);
  return [x + (moved - d) * nx, y + (moved - d) * ny, d * Math.sin(angle) + z * Math.cos(angle)];
}

export type PlaneFlight = {
  /** Where the letter lies, in viewport pixels. */
  from: { left: number; top: number; width: number; height: number };
  viewport: { width: number; height: number };
  /** The written side of the letter. */
  letter: CanvasImageSource;
  letterSize: { width: number; height: number };
};

export const PLANE_DURATION_MS = 4000;

/** Returns a function that draws the scene at `t` (0 = flat letter, 1 = gone). */
export function createPlane({ from, viewport, letter, letterSize }: PlaneFlight) {
  const height = (2 * from.height) / from.width;
  const facets = buildFacets(height);
  const lines = creases(height);
  const unit = from.width / 2;
  const start = { x: from.left + from.width / 2, y: from.top + from.height / 2 };
  const { width: vw, height: vh } = viewport;

  // Fold in the middle of the screen, then rise, dip and swoop out to the right.
  const hold = { x: mix(start.x, vw / 2, 0.6), y: mix(start.y, vh * 0.5, 0.8) };
  const path = [
    hold,
    { x: hold.x - vw * 0.12, y: hold.y - vh * 0.5 },
    { x: hold.x + vw * 0.12, y: hold.y + vh * 0.42 },
    { x: vw + 260, y: -vh * 0.05 },
  ];
  const bezier = (t: number, axis: "x" | "y") => {
    const u = 1 - t;
    return (
      u ** 3 * path[0][axis] +
      3 * u * u * t * path[1][axis] +
      3 * u * t * t * path[2][axis] +
      t ** 3 * path[3][axis]
    );
  };

  return function draw(ctx: CanvasRenderingContext2D, t: number) {
    const corner = ease(span(t, 0.02, 0.17)) * Math.PI;
    const edge = ease(span(t, 0.17, 0.33)) * Math.PI;
    const raise = ease(span(t, 0.33, 0.5)) * KEEL_ANGLE;
    const wing = -ease(span(t, 0.4, 0.56)) * KEEL_ANGLE;
    const pose = ease(span(t, 0.38, 0.6));
    const fly = span(t, 0.56, 1) ** 1.7;

    const settle = ease(span(t, 0, 0.35));
    const x = fly > 0 ? bezier(fly, "x") : mix(start.x, hold.x, settle);
    const y = fly > 0 ? bezier(fly, "y") : mix(start.y, hold.y, settle);

    // Point the nose along the path: 0 is up the screen, positive leans right.
    const ahead = Math.min(1, fly + 0.01);
    const behind = Math.max(0, ahead - 0.02);
    const course = Math.atan2(bezier(ahead, "x") - bezier(behind, "x"), bezier(behind, "y") - bezier(ahead, "y"));
    const heading = course * pose;
    const pitch = -52 * RAD * pose;
    const bank = (Math.sin(fly * Math.PI * 1.6) * 34 - 14) * RAD * pose;
    const scale = unit * mix(1, 0.74, settle) * mix(1, 0.34, fly);

    const [cb, sb] = [Math.cos(bank), Math.sin(bank)];
    const [cp, sp] = [Math.cos(pitch), Math.sin(pitch)];
    const [ch, sh] = [Math.cos(heading), Math.sin(heading)];

    const place = (facet: Facet, p: Point): Vec3 => {
      let v: Vec3 = [p[0] * facet.side, p[1], 0];
      if (facet.moves.corner) v = turn(v, lines.corner, corner);
      if (facet.moves.edge) v = turn(v, lines.edge, edge);
      if (facet.moves.wing) v = turn(v, lines.wing, wing);
      v = turn(v, { at: [0, 0], toward: [1, 0] }, raise);

      // Side, middle of the sheet, then bank, pitch and heading.
      const [mx, my, mz] = [v[0] * facet.side, v[1] - height / 2, v[2]];
      const bx = mx * cb + mz * sb;
      const bz = -mx * sb + mz * cb;
      const py = my * cp - bz * sp;
      const pz = my * sp + bz * cp;
      return [bx * ch + py * sh, -bx * sh + py * ch, pz];
    };

    // The wings and the two sides of the keel are each flat stacks of paper.
    const stacks = new Map<string, { depth: number; facets: { facet: Facet; points: Vec3[] }[] }>();
    for (const facet of facets) {
      const points = facet.sheet.map((p) => place(facet, p));
      const key = `${facet.side}${facet.moves.wing}`;
      const stack = stacks.get(key) ?? { depth: 0, facets: [] };
      stack.facets.push({ facet, points });
      stacks.set(key, stack);
    }
    const folding = raise === 0;
    for (const [key, stack] of stacks) {
      const all = stack.facets.flatMap((f) => f.points);
      // While the nose is folding the paper moves inwards over the keel, so draw that last.
      stack.depth = folding ? (key.endsWith("true") ? 0 : 1) : all.reduce((s, p) => s + p[2], 0) / all.length;
    }
    const ordered = [...stacks.values()].sort((a, b) => a.depth - b.depth);

    const toScreen = (p: Vec3): Point => [x + p[0] * scale, y - p[1] * scale];
    const trace = (points: Point[]) => {
      points.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
      ctx.closePath();
    };

    // One soft shadow for the whole thing, drawn before any of the paper.
    ctx.save();
    ctx.shadowColor = `rgb(40 30 20 / ${mix(0.22, 0.14, fly)})`;
    ctx.shadowBlur = mix(26, 34, pose) * (ctx.getTransform().a || 1);
    ctx.shadowOffsetY = mix(10, 46, pose) * (ctx.getTransform().a || 1);
    ctx.fillStyle = "#f3eee2";
    for (const { points } of ordered.flatMap((s) => s.facets).filter((f) => f.facet.layer === 0 || folding)) {
      ctx.beginPath();
      trace(points.map(toScreen));
      ctx.fill();
    }
    ctx.restore();

    for (const stack of ordered) {
      const faced = stack.facets.map(({ facet, points }) => {
        // Which side of this bit of paper we're looking at.
        const [a, b, c] = points;
        const u: Vec3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        const v: Vec3 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
        const n: Vec3 = [
          u[1] * v[2] - u[2] * v[1],
          u[2] * v[0] - u[0] * v[2],
          u[0] * v[1] - u[1] * v[0],
        ];
        const length = Math.hypot(...n) || 1;
        // Mirroring the left half reverses its corners.
        const written = n[2] * facet.side > 0;
        const toViewer = Math.sign(n[2]) || 1;
        const lit = ((n[0] * -0.45 + n[1] * 0.5 + n[2] * 0.74) / length) * toViewer;
        const turned = facet.moves.corner !== facet.moves.edge;
        return { facet, points, written, lit, upright: written !== turned };
      });

      // Seen from behind, the bottom of the stack is the nearest.
      const upright = faced[0].upright || folding;
      faced.sort((a, b) => (a.facet.layer - b.facet.layer) * (upright ? 1 : -1));

      for (const { facet, points, written, lit } of faced) {
        const screen = points.map(toScreen);
        ctx.beginPath();
        trace(screen);
        ctx.fillStyle = written ? "#fffdf8" : "#f8f3e7";
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = 0.8;
        ctx.lineJoin = "round";
        ctx.fill();
        ctx.stroke();

        if (written) {
          // Map the letter onto the facet using three points of the sheet.
          const origin = toScreen(place(facet, [0, height]));
          const right = toScreen(place(facet, [1, height]));
          const down = toScreen(place(facet, [0, height - 1]));
          const px = letterSize.width / 2;
          ctx.save();
          ctx.beginPath();
          trace(screen);
          ctx.clip();
          ctx.transform(
            (right[0] - origin[0]) / px,
            (right[1] - origin[1]) / px,
            (down[0] - origin[0]) / px,
            (down[1] - origin[1]) / px,
            origin[0],
            origin[1],
          );
          ctx.drawImage(letter, -px, 0, letterSize.width, letterSize.height);
          ctx.restore();
        }

        // Lying flat, the paper takes no shade, so it matches the letter it replaces.
        const shade = Math.min(0.3, clamp((0.74 - lit) * 0.62 + (written ? 0 : 0.025)));
        ctx.beginPath();
        trace(screen);
        ctx.fillStyle = `rgb(74 56 34 / ${shade * 0.7})`;
        ctx.fill();
        // Creases show once the paper has been folded along them.
        if (raise > 0) {
          ctx.strokeStyle = `rgb(74 56 34 / ${(raise / KEEL_ANGLE) * 0.13})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }
  };
}
