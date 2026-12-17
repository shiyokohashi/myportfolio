/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck -- "chirpet/…" lives in the Chirpet project; build.mjs finds it there.
/**
 * Chirpet as the MacBook's wallpaper: the sky and its birds, with no words or
 * buttons. The page around it drives it through `window.chirpet`.
 */
import { Sky } from "chirpet/sky/engine";
import { grain } from "chirpet/sky/ground";
import type { Rig } from "chirpet/rig/types";

declare const RIGS: Rig[];

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const layer = <T extends HTMLElement>(el: T, name: string) => {
  el.className = name;
  document.body.append(el);
  return el;
};

const clouds = layer(document.createElement("canvas"), "layer");
layer(document.createElement("div"), "layer grain").style.backgroundImage =
  `url(${grain()})`;
// The workings: fine white lines behind the birds, and their few words in front.
const paper = layer(document.createElement("canvas"), "layer lines");
const host = layer(document.createElement("div"), "layer flock");
const words = layer(document.createElement("canvas"), "layer lines");

const sky = new Sky();
let ready = false;
let running = true;
let hearing = false;

// Sky keeps its drawing loop to itself; this is the one thing the wallpaper needs from it.
const ticker = () =>
  (
    sky as unknown as {
      stage: { app: { ticker: { start(): void; stop(): void } } };
    }
  ).stage.app.ticker;
const apply = () => {
  if (ready) ticker()[running ? "start" : "stop"]();
};

const api = {
  /** Draw only while someone can see it. */
  run(on: boolean) {
    if (still) return;
    running = on;
    apply();
  },
  /** Hang the lamp where the mouse is. Both run from 0 to 1 across the sky. */
  aim(x: number, y: number) {
    dispatchEvent(
      new PointerEvent("pointermove", {
        clientX: x * innerWidth,
        clientY: y * innerHeight,
        pointerType: "mouse",
      }),
    );
  },
  /** Open the microphone; must come from a click. Nothing heard is stored or sent. */
  async listen() {
    await sky.lendVoice();
    hearing = true;
    // Asking them to listen is asking them to move.
    if (still) {
      running = true;
      apply();
    }
  },
  /** Soft black sky with glowing white birds that leave faint trails. */
  night(on: boolean) {
    sky.night = on;
    document.body.toggleAttribute("data-night", on);
    // Reduced motion holds the sky still: let it draw the change, then hold again.
    if (still && ready && !hearing) {
      running = true;
      apply();
      setTimeout(() => {
        running = false;
        apply();
      }, 1800);
    }
  },
  /** Draw how they hear: the live sound, the note each bird answers to, each voice's rise and fall. */
  lines(on: boolean) {
    sky.showLines(on ? paper : null, on ? words : null);
  },
  stop() {
    sky.stopListening();
    hearing = false;
    if (still) {
      running = false;
      apply();
    }
  },
};
(window as unknown as { chirpet: typeof api }).chirpet = api;

sky
  .start(host, clouds, RIGS, "")
  .then(() => {
    ready = true;
    // Reduced motion: let the birds take their places out of sight, then hold them there.
    setTimeout(
      () => {
        if (still) {
          running = false;
          apply();
        }
        document.body.dataset.ready = "";
      },
      still ? 900 : 60,
    );
    apply();
  })
  .catch((error) => console.warn("Chirpet could not draw the sky:", error));
