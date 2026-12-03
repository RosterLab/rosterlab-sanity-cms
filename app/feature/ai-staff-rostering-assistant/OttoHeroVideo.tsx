"use client";

import { useEffect, useRef, useState } from "react";
import { PiPauseFill, PiPlayFill } from "react-icons/pi";

export default function OttoHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const manuallyControlled = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!video || motionPreference.matches || manuallyControlled.current) return;

    void video.play().catch(() => setPlaying(!video.paused));
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    manuallyControlled.current = true;
    if (video.paused) {
      void video.play().catch(() => setPlaying(!video.paused));
    } else {
      video.pause();
    }
    setPlaying(!video.paused);
  }

  const buttonLabel = playing ? "Pause Otto demo" : "Play Otto demo";

  return (
    <figure className="relative mx-auto mt-10 w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm sm:mt-14 xl:max-w-6xl">
      <video
        ref={videoRef}
        src="/landing/otto/hero-demo-hd.mp4"
        poster="/landing/otto/hero-demo-poster.webp"
        width={1866}
        height={1080}
        preload="none"
        muted
        loop
        playsInline
        aria-label="Otto product demo"
        onPlay={(event) => setPlaying(!event.currentTarget.paused)}
        onPause={(event) => setPlaying(!event.currentTarget.paused)}
        onError={() => setPlaying(false)}
        className="block aspect-[1866/1080] h-auto w-full"
      />
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={buttonLabel}
        title={buttonLabel}
        className="group absolute inset-0 cursor-pointer rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#1F2A5C]"
      >
        <span aria-hidden="true" className="absolute bottom-2 right-2 grid size-11 place-items-center rounded-full border border-slate-200 bg-white/85 text-[#1F2A5C] group-hover:bg-white sm:bottom-4 sm:right-4">
          {playing ? <PiPauseFill /> : <PiPlayFill />}
        </span>
      </button>
      <figcaption className="sr-only">
        Otto reviews a staffing gap, suggests swapping George and Lydia’s shifts, and prepares the changes for review.
      </figcaption>
    </figure>
  );
}
