"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import Container from "@/components/ui/Container";
import {
  trackButtonClick,
  trackSmartButtonClick,
} from "@/components/analytics/tracking";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

// Analytics `location` for every click originating in this section.
const LOCATION = "Landing Capabilities";

/**
 * How long each capability holds on desktop before the next takes over: long
 * enough to read the title and description without feeling rushed.
 */
const HOLD_MS = 12000;

// Longest frame delta the timer will credit, so a main-thread stall pauses
// the bar instead of jumping it forward when frames resume.
const MAX_FRAME_MS = 50;

export interface Capability {
  /** Short uppercase tag above the title: BUILD, ADAPT, ENGAGE. */
  tag: string;
  title: string;
  description: string;
  cta: { label: string; href: string };
  /**
   * Product image in two cuts. `src` is 3:2 (2000×1333) for the stacked
   * mobile cards. `wide` is 21:9 (2520×1080) for the desktop showcase, sized so
   * the full-width image and the row of three fit on one laptop screen; on
   * short screens that frame is capped by height and trims a little top and
   * bottom, so keep the subject in the middle 85%.
   */
  image: { src: string; wide: string; alt: string };
  /** The images' background colour, for the active tab's square and bar. */
  color: string;
}

export const CAPABILITIES_AU: Capability[] = [
  {
    tag: "Build",
    title: "Build the rosters spreadsheets can't",
    description:
      "RosterLab generates fully optimised rosters using an automated rules-based engine to balance staffing demand, skill mix, fatigue limits, union agreements, and other constraints.",
    cta: {
      label: "Explore automated rostering",
      href: "/feature/automated-rostering",
    },
    image: {
      src: "/landing/capabilities/build-rules.webp",
      wide: "/landing/capabilities/build-rules-wide.webp",
      alt: "The RosterLab Rule Builder listing hours, night-shift and days-off rules, in front of a roster being generated from them",
    },
    color: "#3779DE",
  },
  {
    tag: "Adapt",
    title: "Adapt the roster as plans change",
    description:
      "Handle absences and last-minute changes without rebuilding the roster from scratch. Automate shift swaps and fill gaps instantly while keeping coverage and compliance intact.",
    cta: { label: "Explore re-rostering", href: "/feature/re-rostering" },
    image: {
      src: "/landing/capabilities/adapt-open-shifts.webp",
      wide: "/landing/capabilities/adapt-open-shifts-wide.webp",
      alt: "An open night shift on the roster, with a staff member accepting it from the RosterLab app",
    },
    color: "#66E3B9",
  },
  {
    tag: "Engage",
    title: "Let staff shape their rosters",
    description:
      "Give staff greater flexibility around when they work with self-service tools to submit preferences, request leave, and see their latest shifts in one app.",
    cta: { label: "Explore self-scheduling", href: "/feature/self-scheduling" },
    image: {
      src: "/landing/capabilities/engage-preferences.webp",
      wide: "/landing/capabilities/engage-preferences-wide.webp",
      alt: "A staff member picks a Short Day preference in the RosterLab app and it appears on the manager's Preferences view",
    },
    color: "#61C8C7",
  },
];

function CapabilityLink({ cta }: { cta: Capability["cta"] }) {
  return (
    <Link
      href={cta.href}
      prefetch={true}
      onClick={() => trackSmartButtonClick(cta.label, cta.href, LOCATION)}
      className="group mt-5 inline-flex items-center gap-2 self-start text-sm md:text-base font-semibold text-blue-600 hover:text-blue-700"
    >
      {cta.label}
      <LuArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}

/**
 * Desktop showcase, after Intercom's helpdesk section: one wide product image
 * over a row of the three capabilities. The row works as tabs — the active
 * one is lifted onto white with a bar along its top edge that fills over
 * HOLD_MS, then hands over to the next. Clicking one takes it and restarts
 * its run. Runs only while on screen, and doesn't run at all under reduced
 * motion.
 */
function CapabilityShowcase({ capabilities }: { capabilities: Capability[] }) {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const elapsedRef = useRef(0);
  const count = capabilities.length;

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The bar is written straight to the DOM each frame so the timer doesn't
  // re-render the section; state only changes on hand-over.
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    if (reduceMotion) {
      bar.style.transform = "scaleX(1)";
      return;
    }
    bar.style.transform = `scaleX(${elapsedRef.current / HOLD_MS})`;
    if (!inView) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsedRef.current += Math.min(now - last, MAX_FRAME_MS);
      last = now;
      const fraction = Math.min(elapsedRef.current / HOLD_MS, 1);
      bar.style.transform = `scaleX(${fraction})`;
      if (fraction >= 1) {
        elapsedRef.current = 0;
        setActive((i) => (i + 1) % count);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, inView, reduceMotion, count]);

  const select = (i: number) => {
    trackButtonClick(`Capability: ${capabilities[i].tag}`, LOCATION);
    // Re-picking the current one restarts its run; setting the same index is
    // a no-op for React, so the bar is zeroed here too.
    elapsedRef.current = 0;
    if (barRef.current) barRef.current.style.transform = "scaleX(0)";
    setActive(i);
  };

  return (
    <div className="lg:overflow-hidden lg:rounded-2xl lg:border lg:border-gray-200 lg:bg-white lg:shadow-sm [overflow-anchor:none]">
      {/* Every image is stacked here so a hand-over cross-fades between
          frames that are already loaded. */}
      {/* Capped by the viewport so the image and the row below it are on
          screen together, even on a short laptop. */}
      <div
        ref={rootRef}
        id="capability-showcase-media"
        className="relative hidden lg:block aspect-[21/9] max-h-[max(18rem,calc(100svh-27rem))] w-full bg-slate-100"
      >
        {capabilities.map((c, i) => (
          <Image
            key={c.tag}
            src={c.image.wide}
            alt={i === active ? c.image.alt : ""}
            aria-hidden={i !== active}
            fill
            sizes="(min-width: 1024px) 1280px, 100vw"
            className={`object-cover transition-opacity duration-500 ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3 lg:gap-0 lg:border-t lg:border-gray-200 lg:bg-slate-50">
        {capabilities.map((c, i) => {
          const isActive = i === active;
          return (
            <div
              key={c.tag}
              className={`relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:shadow-none lg:transition-colors lg:duration-300 ${
                isActive ? "lg:bg-white" : ""
              } ${i > 0 ? "lg:border-l lg:border-gray-200" : ""}`}
            >
              <div className="relative aspect-[3/2] w-full border-b border-gray-200 bg-slate-100 lg:hidden">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 lg:pb-5 lg:pt-4">
                {/* Timer along the active column's top edge. */}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 hidden h-[3px] overflow-hidden lg:block"
                  >
                    <span
                      ref={barRef}
                      className="block h-full w-full origin-left"
                      style={{
                        transform: "scaleX(0)",
                        backgroundColor: c.color,
                      }}
                    />
                  </span>
                )}
                <div className="relative flex flex-1 flex-col items-start justify-start text-left">
                  <button
                    type="button"
                    aria-label={`Preview ${c.tag}`}
                    aria-pressed={isActive}
                    aria-controls="capability-showcase-media"
                    onClick={() => select(i)}
                    className="absolute inset-0 hidden rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 lg:block"
                  />
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`hidden h-2 w-2 shrink-0 transition-colors lg:block ${
                        isActive ? "" : "bg-gray-300"
                      }`}
                      style={
                        isActive ? { backgroundColor: c.color } : undefined
                      }
                    />
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                      {c.tag}
                    </span>
                  </span>
                  <h3
                    className={`mt-1.5 block text-lg font-bold text-gray-900 leading-snug transition-colors ${
                      isActive ? "" : "lg:text-gray-500"
                    }`}
                  >
                    {c.title}
                  </h3>
                  <p
                    className={`mt-1.5 block text-sm text-gray-600 leading-relaxed transition-colors ${
                      isActive ? "" : "lg:text-gray-400"
                    }`}
                  >
                    {c.description}
                  </p>
                </div>
                <CapabilityLink cta={c.cta} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function CapabilitiesSection({
  capabilities = CAPABILITIES_AU,
  heading = "Keep rosters running smoothly with RosterLab",
}: {
  capabilities?: Capability[];
  heading?: string;
} = {}) {
  return (
    <section className="py-16 md:py-20">
      <Container className="lg:px-12 xl:px-20">
        {/* One line from lg up, sized so the heading, image and row of three
            fit on one laptop screen together. */}
        <h2 className="text-3xl md:text-4xl lg:text-[min(2.5rem,3vw)] font-bold text-gray-900 leading-tight tracking-tight">
          {heading}
        </h2>

        <div className="mt-10 lg:mt-8">
          <CapabilityShowcase capabilities={capabilities} />
        </div>
      </Container>
    </section>
  );
}
