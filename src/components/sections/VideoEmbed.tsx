"use client";

import Image from "next/image";
import { useState } from "react";
import { loomEmbed } from "@/lib/loom";

// The Loom player loads only after a click, so the page stays fast.
export function VideoEmbed({ shareUrl, title, image, label = "Play walkthrough" }: { shareUrl: string; title: string; image?: string; label?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="video" id="walkthrough">
      <div className="video-frame">
        {playing ? (
          <iframe src={loomEmbed(shareUrl)} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : (
          <>
            {image && <Image src={image} alt="" fill sizes="(max-width: 860px) 100vw, 680px" />}
            <button type="button" onClick={() => setPlaying(true)}>
              <span>{label}</span>
            </button>
          </>
        )}
      </div>
      <figcaption>
        <a href={shareUrl} target="_blank" rel="noopener noreferrer">Open on Loom</a>
      </figcaption>
    </figure>
  );
}
