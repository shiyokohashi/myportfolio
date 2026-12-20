"use client";

import { DesktopShell } from "@/app/lab/home/draft/desktop/DesktopShell";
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
            title: "Go on, play around.",
            body: "Up for paintings, down for my work, or press Listen and play some music for the birds.",
            reopenLabel: "Welcome",
          }}
        />
      </MacBook>
    </div>
  );
}
