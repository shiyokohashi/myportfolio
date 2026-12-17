import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import "./macbook.css";

/**
 * A MacBook screen, drawn in CSS, with `children` on its screen.
 *
 * The screen has a fixed 1200 × 750 resolution and is scaled to fit, like a real
 * display, so the desktop keeps its layout at any window size. Small screens get
 * a close-up instead: full width, at real size, so everything stays tappable.
 */
export function MacBook({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mac", className)}>
      <div className="mac__lid">
        <div className="mac__screen">
          <div className="mac__display">{children}</div>
        </div>
        <span className="mac__notch" aria-hidden />
      </div>
    </div>
  );
}
