"use client";

import { useState } from "react";
import { Check, Share } from "lucide-react";

/** Share icon next to the product title: the phone's share sheet where available, otherwise copies the link. */
export function ShareButton({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = new URL(path, window.location.origin).toString();
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // closed by the user
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Kopirajte link:", url);
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      aria-label="Podijeli"
      title="Podijeli"
      className="relative mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-ink/80 transition-colors hover:bg-surface-2 hover:text-ink"
    >
      {copied ? <Check size={21} className="text-success" /> : <Share size={21} strokeWidth={1.75} />}
      {copied && (
        <span className="absolute right-0 top-full z-10 mt-1 whitespace-nowrap rounded-[3px] bg-ink px-2 py-1 text-[12px] text-paper">Link kopiran</span>
      )}
    </button>
  );
}
