"use client";

import { useEffect, useRef, useState } from "react";

/** An iframe laid out at least `minWidth` wide, scaled down to fit a narrower box. */
export function ScaledFrame({
  src,
  title,
  minWidth,
}: {
  src: string;
  title: string;
  minWidth: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / minWidth));
    fit();
    const resize = new ResizeObserver(fit);
    resize.observe(el);
    return () => resize.disconnect();
  }, [minWidth]);

  return (
    <div ref={box} className="overflow-hidden">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        className="absolute top-0 left-0 origin-top-left border-0"
        style={{
          width: `${100 / scale}%`,
          height: `${100 / scale}%`,
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
}
