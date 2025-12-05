// src/components/blog/ShareWidget.tsx
"use client";

import { useState } from "react";

interface ShareWidgetProps {
  url: string;
  title: string;
}

export default function ShareWidget({ url, title }: ShareWidgetProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error("Failed to copy", e);
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const twitterHref = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

  const handleWebShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ url, title });
      } catch {
        // user cancelled, ignore
      }
    }
  };

  return (
    <div
      className="
        mt-8 mb-10 flex flex-wrap items-center gap-3
        border border-white/10 rounded-2xl px-4 py-3
        bg-black/40 backdrop-blur-xl
      "
    >
      <span className="text-xs uppercase tracking-wide text-neutral-400 mr-2">
        Share
      </span>

      {typeof navigator !== "undefined" && navigator.share && (
        <button
          onClick={handleWebShare}
          className="
            text-xs px-3 py-1 rounded-full border border-[#00C2C2]/40 
            text-[#00C2C2] hover:bg-[#00C2C2]/10 transition
          "
        >
          Native
        </button>
      )}

      <a
        href={twitterHref}
        target="_blank"
        rel="noopener noreferrer"
        className="
          text-xs px-3 py-1 rounded-full border border-neutral-700 
          text-neutral-300 hover:border-[#00C2C2]/50 hover:text-[#00C2C2]
          transition
        "
      >
        X / Twitter
      </a>

      <a
        href={linkedInHref}
        target="_blank"
        rel="noopener noreferrer"
        className="
          text-xs px-3 py-1 rounded-full border border-neutral-700 
          text-neutral-300 hover:border-[#00C2C2]/50 hover:text-[#00C2C2]
          transition
        "
      >
        LinkedIn
      </a>

      <button
        onClick={handleCopy}
        className="
          text-xs px-3 py-1 rounded-full border border-neutral-700 
          text-neutral-300 hover:border-[#00C2C2]/50 hover:text-[#00C2C2]
          transition
        "
      >
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
