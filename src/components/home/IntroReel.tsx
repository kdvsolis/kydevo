"use client";

import { LoomLink } from "@/components/media/LoomLink";
import { site } from "@/data/site";

export function IntroButton() {
  return (
    <LoomLink shareUrl={site.introVideo} title="2-minute introduction" className="btn btn-ghost">
      Watch my 2-minute intro
    </LoomLink>
  );
}

export function IntroCard() {
  return (
    <LoomLink shareUrl={site.introVideo} title="2-minute introduction" className="intro-card">
      <span className="play-btn" aria-hidden="true"><PlayMark /> Play</span>
      <span className="intro-copy">
        <span className="eyebrow eyebrow-on-dark">2-minute intro</span>
        <strong>Watch how I work with founders.</strong>
        <span className="intro-sub">A short reel, in plain language. No slide deck.</span>
      </span>
    </LoomLink>
  );
}

function PlayMark() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
      <path d="M1.5 1.2v13.6L12.8 8 1.5 1.2Z" fill="currentColor" />
    </svg>
  );
}
