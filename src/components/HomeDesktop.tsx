"use client";

import { DesktopShell } from "@/app/lab/home/draft/desktop/DesktopShell";
import { HomeIterationsPanel } from "@/components/HomeIterationsPanel";
import { MacBook } from "@/components/MacBook";

/** The desktop homepage, running on a MacBook. */
export function HomeDesktop() {
  return (
    <div className="mac-desk">
      <MacBook>
        <DesktopShell
          showAboutFile
          wallpaper="chirpet"
          location="San Francisco – San Diego"
        />
      </MacBook>
      <p className="mac-desk__below">
        <HomeIterationsPanel variant="page" />
      </p>
    </div>
  );
}
