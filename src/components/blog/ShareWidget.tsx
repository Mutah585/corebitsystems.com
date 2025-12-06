// src/components/blog/ShareWidget.tsx
"use client";

import { useState, useEffect } from "react";
import { Share2, Twitter, Linkedin } from "lucide-react";

interface Props {
  url: string;
  title: string;
}

export default function ShareWidget({ url, title }: Props) {
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    // Выполняется только на клиенте
    if (navigator && "share" in navigator) {
      setCanShare(true);
    }
  }, []);

  const handleWebShare = async () => {
    try {
      await navigator.share({
        title,
        url,
      });
    } catch (err) {
      console.error("Share failed:", err);
    }
  };

  return (
    <div
      className="
        mt-8 mb-12 flex items-center gap-4
        text-neutral-300 text-sm
      "
    >
      {/* Twitter */}
      <a
        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="
          text-xs px-3 py-1 rounded-full border border-neutral-700 
          hover:border-[#00C2C2]/50 hover:text-[#00C2C2]
          transition-all duration-300
        "
      >
        <Twitter size={14} className="inline-block mr-1" />
        Tweet
      </a>

      {/* LinkedIn */}
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="
          text-xs px-3 py-1 rounded-full border border-neutral-700 
          hover:border-[#00C2C2]/50 hover:text-[#00C2C2]
          transition-all duration-300
        "
      >
        <Linkedin size={14} className="inline-block mr-1" />
        Share
      </a>

      {/* Web Share API (mobile) */}
      {canShare && (
        <button
          onClick={handleWebShare}
          className="
            text-xs px-3 py-1 rounded-full border border-[#00C2C2]/40 
            text-[#00C2C2]
            hover:bg-[#00C2C2]/10 transition-all duration-300
          "
        >
          <Share2 size={14} className="inline-block mr-1" />
          Share
        </button>
      )}
    </div>
  );
}
