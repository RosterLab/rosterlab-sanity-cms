"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { PiPauseFill, PiPlayFill } from "react-icons/pi";

function playVideo(video: HTMLVideoElement, source: string) {
  if (video.getAttribute("src") !== source) video.src = source;
  return video.play();
}

export default function OttoHeroVideo({ isUS = false }: { isUS?: boolean }) {
  const descriptionId = useId();
  const source = isUS ? "/landing/otto/hero-demo-us.mp4" : "/landing/otto/hero-demo-hd.mp4?v=3";
  const poster = isUS ? "/landing/otto/hero-demo-us-poster.webp" : "/landing/otto/hero-demo-poster.webp?v=2";
  const videoRef = useRef<HTMLVideoElement>(null);
  const manuallyControlled = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [showPoster, setShowPoster] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    if (!video || !desktop.matches || motionPreference.matches || manuallyControlled.current) return;

    void playVideo(video, source).catch(() => setPlaying(!video.paused));
  }, [source]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    manuallyControlled.current = true;
    if (video.paused) {
      void playVideo(video, source).catch(() => setPlaying(!video.paused));
    } else {
      video.pause();
    }
    setPlaying(!video.paused);
  }

  const buttonLabel = playing ? "Pause demo" : "Play 28-second demo";

  return (
    <figure className="relative mx-auto mt-10 w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm sm:mt-14 xl:max-w-6xl">
      <video
        ref={videoRef}
        width={2560}
        height={1482}
        preload="none"
        muted
        loop
        playsInline
        aria-label="Otto product demo"
        aria-describedby={descriptionId}
        onPlay={(event) => setPlaying(!event.currentTarget.paused)}
        onPause={(event) => setPlaying(!event.currentTarget.paused)}
        onPlaying={() => setShowPoster(false)}
        onError={() => {
          setPlaying(false);
          setShowPoster(true);
        }}
        className="block aspect-[2560/1482] h-auto w-full"
      />
      {showPoster && (
        <Image
          src={poster}
          alt=""
          fill
          unoptimized
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
      )}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={buttonLabel}
        className="group absolute inset-0 grid w-full cursor-pointer place-items-center rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#1F2A5C]"
      >
        <span
          aria-hidden="true"
          className={`grid size-14 place-items-center rounded-2xl bg-black/40 text-3xl text-white motion-safe:transition-opacity sm:size-20 sm:text-4xl ${playing ? "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" : "opacity-100"}`}
        >
          {playing ? <PiPauseFill /> : <PiPlayFill />}
        </span>
      </button>
      <figcaption id={descriptionId} className="sr-only">
        {isUS
          ? "Otto analyzes how night shifts are shared, compares staffing options, and prepares schedule changes for review."
          : "Otto analyses how night shifts are shared, compares staffing options, and prepares roster changes for review."}
      </figcaption>
    </figure>
  );
}
