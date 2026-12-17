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
          welcome={{
            title: "I bring whimsy to tech.",
            body: [
              "↓ Scroll down for featured work",
              "↑ Scroll up for paintings",
              "Or just play around on this page",
            ],
            reopenLabel: "Welcome",
          }}
        />
      </MacBook>
      <div className="mac-desk__below">
        <HomeIterationsPanel variant="page" />
      </div>
    </div>
  );
}
