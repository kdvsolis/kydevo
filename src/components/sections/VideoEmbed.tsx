"use client";
import Image from "next/image";
import { useState } from "react";

// The Loom player loads only after a click, so pages stay fast and set no third-party cookies before that.
export function VideoEmbed({ id, title, image }: { id: string; title: string; image?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="video">
      <div className="video-frame">
        {playing ? (
          <iframe src={`https://www.loom.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; fullscreen" allowFullScreen />
        ) : (
          <>
            {image && <Image src={image} alt="" fill sizes="(max-width: 820px) 100vw, 640px" />}
            <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${title}`}><span>Play video</span></button>
          </>
        )}
      </div>
      <figcaption>
        <a href={`https://www.loom.com/share/${id}`} target="_blank" rel="noreferrer">Watch on Loom</a>
      </figcaption>
    </figure>
  );
}
