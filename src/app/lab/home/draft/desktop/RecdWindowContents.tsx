"use client";

import Image from "next/image";

/**
 * recd only runs on an iPhone, so its window shows it instead: a screen
 * recording once there is one, and until then the app's icon and what it is.
 */
const RECD_DEMO: string | null = null;

export function RecdWindowContents() {
  if (RECD_DEMO) {
    return (
      <div className="recd-window recd-window--film">
        <video src={RECD_DEMO} autoPlay muted loop playsInline controls />
      </div>
    );
  }

  return (
    <div className="recd-window">
      <Image src="/images/projects/recd/icon.png" alt="" width={112} height={112} className="recd-window__icon" />
      <p className="recd-window__name">recd</p>
      <p className="recd-window__about">Coming soon</p>
    </div>
  );
}
