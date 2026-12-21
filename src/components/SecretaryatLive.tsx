"use client";

import { useEffect, useRef, useState } from "react";

const APP = "/sandbox/secretaryat/index.html";
/** The app needs a desktop window's room; narrower, it's laid out this wide and scaled down. */
const MIN_WIDTH = 900;

type Run = {
  strip: string;
  frameCount: number;
  frameW: number;
  frameH: number;
  fps: number;
  direction: number;
  x: number;
  y: number;
  height: number;
};

/**
 * Secretaryat itself, as big as the tablets on the other project pages but with no frame or
 * background around it. When a task is checked off, its horse runs out of the window and
 * across the whole page.
 */
export function SecretaryatLive() {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / MIN_WIDTH));
    fit();
    const resize = new ResizeObserver(fit);
    resize.observe(el);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onMessage = (event: MessageEvent) => {
      if (
        event.origin !== location.origin ||
        event.source !== frame.current?.contentWindow
      )
        return;
      if (event.data?.type !== "secretaryat:run" || still) return;
      run(event.data.run as Run, frame.current!);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <figure className="w-[80vw] max-w-none [margin-inline:calc((100%-80vw)/2)]">
      <div
        ref={box}
        className="relative aspect-[3/4] overflow-hidden sm:aspect-[3/2]"
      >
        <iframe
          ref={frame}
          src={APP}
          title="Secretaryat: add tasks, then check them off"
          loading="lazy"
          className="absolute top-0 left-0 origin-top-left border-0 bg-transparent"
          style={{
            width: `${100 / scale}%`,
            height: `${100 / scale}%`,
            transform: `scale(${scale})`,
          }}
        />
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-zinc-500">
        The real app, running here. Add a task, then check it off. Nothing is
        saved.
      </figcaption>
    </figure>
  );
}

/** A horse running from where it stood in the app, out across the page and off its edge. */
function run(r: Run, iframe: HTMLIFrameElement) {
  const rect = iframe.getBoundingClientRect();
  const s = rect.width / iframe.offsetWidth || 1;
  const height = r.height * s;
  const width = (r.frameW / r.frameH) * height;
  const x = rect.left + r.x * s;
  const y = rect.top + r.y * s;
  const el = document.createElement("div");
  Object.assign(el.style, {
    position: "fixed",
    zIndex: "60",
    pointerEvents: "none",
    left: `${x - width / 2}px`,
    top: `${y - height / 2}px`,
    width: `${width}px`,
    height: `${height}px`,
    backgroundImage: `url(${r.strip})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: `${width * r.frameCount}px ${height}px`,
    transform: `scaleX(${r.direction})`,
  });
  document.body.append(el);
  let f = 0;
  const step = window.setInterval(() => {
    f = (f + 1) % r.frameCount;
    el.style.backgroundPositionX = `${-f * width}px`;
  }, 1000 / r.fps);
  const distance = r.direction > 0 ? window.innerWidth - x + width : x + width;
  const anim = el.animate(
    [{ translate: "0 0" }, { translate: `${r.direction * distance}px 0` }],
    {
      duration: (distance / 320) * 1000,
      easing: "ease-in",
    },
  );
  anim.onfinish = () => {
    window.clearInterval(step);
    el.remove();
  };
}
