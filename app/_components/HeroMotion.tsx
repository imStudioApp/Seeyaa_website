"use client";

import { useEffect, useRef, useState } from "react";
import { ASSET_ROOT } from "../site";

export function HeroMotion() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const media = video.current;
    if (!media) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!motionPreference.matches) {
      void media.play().catch(() => undefined);
    }

    function handlePreferenceChange(event: MediaQueryListEvent) {
      if (event.matches) media?.pause();
    }

    motionPreference.addEventListener("change", handlePreferenceChange);
    return () => motionPreference.removeEventListener("change", handlePreferenceChange);
  }, []);

  function togglePlayback() {
    const media = video.current;
    if (!media) return;

    if (media.paused) {
      void media.play().catch(() => undefined);
    } else {
      media.pause();
    }
  }

  return (
    <figure className="hero-media">
      <video
        ref={video}
        src={`${ASSET_ROOT}/hero-loop.mp4`}
        poster={`${ASSET_ROOT}/hero-still.jpg`}
        width={900}
        height={900}
        muted
        loop
        playsInline
        preload="none"
        aria-label="An illustrated eye opens as a bicycle, leaves, and other familiar objects circle it."
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setUnavailable(true)}
      />
      {!unavailable && (
        <button
          type="button"
          className="motion-toggle"
          aria-label={playing ? "Pause animation" : "Play animation"}
          onClick={togglePlayback}
        >
          <span className={playing ? "pause-icon" : "play-icon"} aria-hidden="true" />
        </button>
      )}
    </figure>
  );
}
