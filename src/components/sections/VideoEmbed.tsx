"use client";
import { useState } from "react";

// The Loom player loads only after a click, so pages stay fast and set no third-party cookies before that.
export function VideoEmbed({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="video">
      <div className="video-frame">
        {playing ? (
          <iframe src={`https://www.loom.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; fullscreen" allowFullScreen />
        ) : (
          <button type="button" onClick={() => setPlaying(true)}>Play: {title}</button>
        )}
      </div>
      <figcaption>
        <a href={`https://www.loom.com/share/${id}`} target="_blank" rel="noreferrer">Watch on Loom</a>
      </figcaption>
    </figure>
  );
}
