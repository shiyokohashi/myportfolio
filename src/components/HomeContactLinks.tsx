"use client";

import { useState } from "react";

import { ABOUT } from "@/data/about";
import { cn } from "@/lib/utils";

/**
 * Resume, email and LinkedIn in plain sight. The email is a mailto link that
 * shows the address, with a Copy button for people without a mail app.
 */
export function HomeContactLinks({ className }: { className?: string }) {
  const { email, resume, linkedin } = ABOUT.connect;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // No clipboard access: the address is on screen to select by hand.
    }
  };

  const link = "text-sm font-medium text-zinc-900 underline-offset-4 hover:underline";

  return (
    <ul className={cn("flex flex-wrap items-center gap-x-6 gap-y-3", className)} aria-label="Contact">
      <li>
        <a href={resume.href} target="_blank" rel="noopener noreferrer" className={link}>
          Resume <span aria-hidden className="text-zinc-400">↗</span>
        </a>
      </li>
      <li className="flex items-center gap-2">
        <a href={`mailto:${email}`} className={link}>
          {email}
        </a>
        <button
          type="button"
          onClick={copy}
          className="border border-zinc-300 px-2 py-0.5 text-xs text-zinc-600 transition-colors hover:border-zinc-500 hover:text-zinc-900"
        >
          {copied ? "Copied" : "Copy"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "Email address copied" : ""}
        </span>
      </li>
      <li>
        <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className={link}>
          LinkedIn <span aria-hidden className="text-zinc-400">↗</span>
        </a>
      </li>
    </ul>
  );
}
