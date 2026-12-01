"use client";

import { workHref } from "@/data/works";

const SCRAL_URL = "https://scral.app";

/**
 * The live site. Browsing works in the frame, but browsers hold back sign-in
 * cookies from embedded sites, so writing needs the link to the real tab.
 */
export function ScralWindowContents() {
  return (
    <div className="scral-window">
      <div className="scral-window__site">
        <iframe title="scral" className="desktop-window__iframe" src={SCRAL_URL} />
      </div>
      <div className="scral-window__bar">
        <a href={workHref("scral")} target="_blank" rel="noopener noreferrer">
          About this project
        </a>
        <a href={SCRAL_URL} target="_blank" rel="noopener noreferrer">
          Open scral.app to sign in and write ↗
        </a>
      </div>
    </div>
  );
}
