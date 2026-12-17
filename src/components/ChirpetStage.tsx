"use client";

import { useEffect, useRef, useState } from "react";

import { ChirpetWallpaper, type ChirpetHandle } from "@/components/ChirpetWallpaper";

import "./chirpet-stage.css";

const ERRORS: Record<string, string> = {
  NotAllowedError: "The microphone is blocked. Allow it in your browser, then try again.",
  NotFoundError: "No microphone was found.",
  insecure: "The microphone needs a secure address.",
  loading: "The birds are still on their way. Try again in a moment.",
};

/**
 * Chirpet live on its case study: the same sky as the homepage wallpaper, with
 * its three switches. The lamp follows the mouse; Listen opens the microphone.
 */
export function ChirpetStage() {
  const ref = useRef<ChirpetHandle>(null);
  const [state, setState] = useState<"off" | "asking" | "on">("off");
  const [night, setNight] = useState(false);
  const [lines, setLines] = useState(false);
  const [notice, setNotice] = useState("Press Listen, then talk or play some music. The light follows your mouse.");

  const toggleListen = async () => {
    if (state === "asking") return;
    if (state === "on") {
      ref.current?.stop();
      setState("off");
      setNotice("");
      return;
    }
    setState("asking");
    setNotice("");
    try {
      await ref.current?.listen();
      setState("on");
      setNotice("Listening. Talk, or play some music.");
    } catch (error) {
      const { name, message } = error as Error;
      setState("off");
      setNotice(ERRORS[name] ?? ERRORS[message] ?? "The microphone did not open.");
    }
  };

  // Stop listening when the sky scrolls away or the page closes.
  useEffect(() => () => ref.current?.stop(), []);

  return (
    <div className="chirpet-stage" data-night={night || undefined}>
      <ChirpetWallpaper
        ref={ref}
        night={night}
        lines={lines}
        onHidden={() => {
          if (state !== "off") {
            ref.current?.stop();
            setState("off");
          }
        }}
      />
      <p className="chirpet-stage__notice" aria-live="polite">
        {notice}
      </p>
      <div className="chirpet-stage__controls" role="group" aria-label="The birds">
        <button type="button" aria-pressed={state === "on"} disabled={state === "asking"} onClick={toggleListen}>
          {state === "on" ? "Stop listening" : state === "asking" ? "Opening the mic…" : "Listen"}
        </button>
        <button type="button" aria-pressed={lines} onClick={() => setLines((on) => !on)}>
          {lines ? "Hide visualizer" : "Visualize your audio"}
        </button>
        <button type="button" aria-pressed={night} onClick={() => setNight((on) => !on)}>
          {night ? "Day mode" : "Night mode"}
        </button>
      </div>
    </div>
  );
}
