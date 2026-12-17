"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { ABOUT } from "@/data/about";
import { HOME_CONTACT } from "@/data/home";
import { HOME_TYPE, PAGE_GUTTER } from "@/lib/layout";
import { scrollBehavior } from "@/lib/homeScroll";
import { PLANE_DURATION_MS, createPlane } from "@/lib/paperPlane";
import { cn } from "@/lib/utils";

import "./home-letter.css";

/** Paintings used as the envelope's lining and its stamp. */
const LINING = "/images/paintings/tiger-daughter-2026.png";
const STAMP = "/images/paintings/thumbs/ride-or-die.png";

/** How long the flap and letter take to open or close; matches home-letter.css. */
const ENVELOPE_MS = 1150;
/** The letter lifts clear of the envelope before it folds. */
const LIFT_MS = 380;

type Stage = "closed" | "open" | "lifting" | "flying" | "sent";

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

function subjectFor(name: string) {
  return name ? `A letter from ${name}` : "A letter from your portfolio";
}

function mailtoLink(message: string, name: string) {
  const body = name ? `${message}\n\n${name}` : message;
  return `mailto:${ABOUT.connect.email}?subject=${encodeURIComponent(subjectFor(name))}&body=${encodeURIComponent(body)}`;
}

function gmailLink(message: string, name: string) {
  const body = name ? `${message}\n\n${name}` : message;
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: ABOUT.connect.email,
    su: subjectFor(name),
    body,
  });
  return `https://mail.google.com/mail/?${params}`;
}

/** Break text into lines the way the textarea shows it. */
function wrapText(ctx: CanvasRenderingContext2D, text: string, width: number): string[] {
  return text.split("\n").flatMap((paragraph) => {
    const lines: string[] = [];
    let line = "";
    for (const piece of paragraph.split(/(?<=\s)/)) {
      let word = piece;
      if (line && ctx.measureText((line + word).trimEnd()).width > width) {
        lines.push(line);
        line = "";
      }
      // A single word longer than the line is broken up.
      while (ctx.measureText(word.trimEnd()).width > width && word.length > 1) {
        let end = word.length - 1;
        while (end > 1 && ctx.measureText(word.slice(0, end)).width > width) end -= 1;
        lines.push(word.slice(0, end));
        word = word.slice(end);
      }
      line += word;
    }
    return [...lines, line];
  });
}

/** Copy what's written on the letter onto a canvas, in the same places. */
function drawLetter(letter: HTMLElement, pixelRatio: number): HTMLCanvasElement {
  const width = letter.offsetWidth;
  const height = letter.offsetHeight;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  ctx.scale(pixelRatio, pixelRatio);
  ctx.textBaseline = "alphabetic";

  const page = letter.getBoundingClientRect();
  for (const element of letter.querySelectorAll<HTMLElement>("[data-ink]")) {
    const style = getComputedStyle(element);
    const box = element.getBoundingClientRect();
    const left = box.left - page.left + (Number.parseFloat(style.paddingLeft) || 0);
    const top = box.top - page.top + (Number.parseFloat(style.paddingTop) || 0);
    const size = Number.parseFloat(style.fontSize);
    const lineHeight = Number.parseFloat(style.lineHeight) || size * 1.3;
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.fillStyle = style.color;

    const isField = element instanceof HTMLTextAreaElement || element instanceof HTMLInputElement;
    const text = isField ? element.value : (element.textContent ?? "");
    const lines =
      element instanceof HTMLTextAreaElement ? wrapText(ctx, text, element.clientWidth) : [text];

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, box.top - page.top, width, box.height + 4);
    ctx.clip();
    lines.forEach((line, i) => {
      ctx.fillText(line, left, top + lineHeight * i + lineHeight / 2 + size * 0.34 - element.scrollTop);
    });
    ctx.restore();
  }
  return canvas;
}

/** Fold the letter up and fly it off the page. Resolves once it has gone. */
function flyAway(letter: HTMLElement, onDrawn: () => void): Promise<void> {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const viewport = { width: document.documentElement.clientWidth, height: window.innerHeight };
  const canvas = document.createElement("canvas");
  canvas.className = "letter-flight";
  canvas.setAttribute("aria-hidden", "true");
  canvas.width = viewport.width * pixelRatio;
  canvas.height = viewport.height * pixelRatio;
  const ctx = canvas.getContext("2d");
  if (!ctx) return Promise.resolve();

  const { left, top, width, height } = letter.getBoundingClientRect();
  const draw = createPlane({
    from: { left, top, width, height },
    viewport,
    letter: drawLetter(letter, pixelRatio),
    letterSize: { width, height },
  });

  return new Promise((resolve) => {
    let frame = 0;
    let started = 0;
    const finish = () => {
      window.clearTimeout(limit);
      cancelAnimationFrame(frame);
      canvas.remove();
      resolve();
    };
    // Animation frames stop in a background tab; don't leave the letter hanging.
    const limit = window.setTimeout(finish, PLANE_DURATION_MS + 1500);
    const tick = (now: number) => {
      started ||= now;
      const t = Math.min(1, (now - started) / PLANE_DURATION_MS);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      ctx.clearRect(0, 0, viewport.width, viewport.height);
      draw(ctx, t);
      if (!canvas.isConnected) {
        document.body.append(canvas);
        onDrawn();
      }
      if (t < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
  });
}

/**
 * Contact, at the foot of the homepage: an envelope with a letter in it. Sending
 * folds the letter into a paper plane, then hands it to the visitor's email app.
 */
export function HomeLetter() {
  const [stage, setStage] = useState<Stage>("closed");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [missing, setMissing] = useState(false);
  const letterRef = useRef<HTMLFormElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const doneRef = useRef<HTMLParagraphElement>(null);
  const focusTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(focusTimer.current), []);

  const isOut = stage === "open" || stage === "lifting" || stage === "flying";

  const open = () => {
    setStage("open");
    window.clearTimeout(focusTimer.current);
    focusTimer.current = window.setTimeout(() => {
      letterRef.current?.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
      messageRef.current?.focus({ preventScroll: true });
    }, scrollBehavior() === "instant" ? 0 : ENVELOPE_MS);
  };

  const close = () => {
    window.clearTimeout(focusTimer.current);
    setStage("closed");
    setMissing(false);
    window.setTimeout(() => openRef.current?.focus({ preventScroll: true }));
  };

  const send = async (event: FormEvent) => {
    event.preventDefault();
    const letter = letterRef.current;
    if (stage !== "open" || !letter) return;
    if (!message.trim()) {
      setMissing(true);
      messageRef.current?.focus();
      return;
    }

    if (scrollBehavior() === "smooth") {
      setStage("lifting");
      await wait(LIFT_MS);
      await flyAway(letter, () => setStage("flying"));
    }
    setStage("sent");
    window.location.href = mailtoLink(message.trim(), name.trim());
    window.setTimeout(() => doneRef.current?.focus({ preventScroll: true }));
  };

  const writeAnother = () => {
    setMessage("");
    open();
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      data-stage={stage}
      className={cn("home-letter", PAGE_GUTTER)}
    >
      <h2 id="contact-heading" className={cn(HOME_TYPE.display, "text-center text-zinc-900")}>
        {HOME_CONTACT.headline}
      </h2>
      <p className={cn(HOME_TYPE.body, "mt-4 text-center text-zinc-600")}>{HOME_CONTACT.blurb}</p>

      <div className={cn("envelope-space", isOut && "is-out")}>
        <div className={cn("envelope", isOut && "is-open")}>
          <div className="envelope__back">
            <Image src={LINING} alt="" fill sizes="540px" className="envelope__lining" />
          </div>

          <div className="envelope__flap" aria-hidden>
            <div className="envelope__flap-inside">
              <div>
                <Image src={LINING} alt="" fill sizes="540px" className="envelope__lining" />
              </div>
            </div>
            <div className="envelope__flap-outside">
              <div />
            </div>
            <div className="envelope__stamp">
              <Image src={STAMP} alt="" width={160} height={207} />
            </div>
          </div>

          <div className="envelope__slot">
            <form ref={letterRef} className="letter" onSubmit={send} inert={stage !== "open"} noValidate>
              <p className="letter__greeting" data-ink>
                Dear Shiyo,
              </p>
              <textarea
                ref={messageRef}
                data-ink
                className="letter__message"
                aria-label="Your message"
                aria-invalid={missing}
                aria-describedby={missing ? "letter-missing" : undefined}
                placeholder="I saw your work and…"
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  setMissing(false);
                }}
              />
              <label className="letter__from">
                <span data-ink>From</span>
                <input
                  data-ink
                  type="text"
                  autoComplete="name"
                  placeholder="your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </label>
              <div className="letter__actions">
                <button type="button" className="letter__close" onClick={close}>
                  Put it back
                </button>
                {missing ? (
                  <p id="letter-missing" className="letter__missing" role="alert">
                    Write a line or two first.
                  </p>
                ) : null}
                <button type="submit" className="letter__send">
                  Fold &amp; send
                </button>
              </div>
            </form>
          </div>

          <svg className="envelope__pocket" viewBox="0 0 540 350" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="pocket-front" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#efe5d0" />
                <stop offset="1" stopColor="#e6dabf" />
              </linearGradient>
              <filter id="pocket-edge" x="-5%" y="-10%" width="110%" height="120%">
                <feDropShadow dx="0" dy="-1.5" stdDeviation="2.5" floodColor="#4a3822" floodOpacity="0.28" />
              </filter>
            </defs>
            <path d="M0 0 L262 190 Q272 197 262 204 L0 350Z" fill="#e4d8bd" />
            <path d="M540 0 L278 190 Q268 197 278 204 L540 350Z" fill="#e9dec6" />
            <path d="M0 350 L256 172 Q270 162 284 172 L540 350Z" fill="url(#pocket-front)" filter="url(#pocket-edge)" />
          </svg>

          {stage === "closed" ? (
            <button
              ref={openRef}
              type="button"
              className="envelope__open"
              aria-label="Open the envelope and write me a letter"
              onClick={open}
            />
          ) : null}
        </div>
      </div>

      <div className="home-letter__foot">
        {stage === "sent" ? (
          <>
            <p ref={doneRef} tabIndex={-1} role="status" className="home-letter__status">
              Your letter is waiting in your email app. Press send there and it&rsquo;s on its way.
            </p>
            <p className="home-letter__links">
              <a href={mailtoLink(message.trim(), name.trim())}>Open it again</a>
              <a href={gmailLink(message.trim(), name.trim())} target="_blank" rel="noopener noreferrer">
                Use Gmail instead
              </a>
              <button type="button" onClick={writeAnother}>
                Write another
              </button>
            </p>
          </>
        ) : (
          <>
            <p className="home-letter__status">
              {stage === "closed" ? "Open the envelope to write to me, or find me here:" : "Or find me here:"}
            </p>
            <p className="home-letter__links">
              <a href={`mailto:${ABOUT.connect.email}`}>{ABOUT.connect.email}</a>
              {HOME_CONTACT.secondaryLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              ))}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
