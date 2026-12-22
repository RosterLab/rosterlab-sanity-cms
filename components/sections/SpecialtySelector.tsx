"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { PiArrowRightBold } from "react-icons/pi";
import {
  trackButtonClick,
  trackSmartButtonClick,
} from "@/components/analytics/tracking";

export interface Discipline {
  label?: string;
  name: string;
  description: string;
  practitioners?: string;
  details: string[];
  link?: { label: string; href: string };
  image?: { src: string; alt: string; controlsBackground?: string };
}

export default function SpecialtySelector({
  disciplines,
  heading,
  tabLabel,
  location,
  enterpriseHref,
  imageSizes,
}: {
  disciplines: Discipline[];
  heading: string;
  tabLabel: string;
  location: string;
  enterpriseHref: string;
  imageSizes?: string;
}) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeImage = disciplines[active].image;

  function select(index: number) {
    setActive(index);
    trackButtonClick(`Discipline: ${disciplines[index].name}`, location);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % disciplines.length;
        break;
      case "ArrowLeft":
        next = (index + disciplines.length - 1) % disciplines.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = disciplines.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus({ preventScroll: true });
  }

  return (
    <div className="mx-auto mt-12 max-w-6xl md:mt-16">
      <h2 className="mx-auto max-w-3xl text-balance text-center text-lg font-medium leading-snug tracking-tight text-[#1F2A5C] md:text-xl">
        {heading}
      </h2>

      <div
        role="tablist"
        aria-label={tabLabel}
        className="mt-8 flex flex-wrap justify-center gap-x-1 gap-y-2 border-b border-[#1F2A5C]/15 pb-5 md:mt-10 md:gap-x-2 md:gap-y-3 md:pb-8"
      >
        {disciplines.map((discipline, index) => (
          <button
            key={discipline.name}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`max-w-full rounded-full border px-3 py-2.5 text-left text-sm font-medium leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B7FE8] sm:px-4 sm:text-base ${
              active === index
                ? "border-[#2563EB] bg-[#2563EB] text-white"
                : "border-[#1F2A5C]/10 bg-white text-[#1F2A5C] hover:border-[#2563EB]/40 hover:bg-blue-50"
            }`}
          >
            {discipline.label ?? discipline.name}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-[#1F2A5C]/10 bg-white p-3 md:mt-8 md:rounded-3xl md:p-4 lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-4">
        {/* Preserve the full artwork; the controls have their own blue strip. */}
        <div className="self-center overflow-hidden rounded-xl bg-[#3779DD] lg:rounded-2xl">
          <div className="relative aspect-[4/3]">
            {activeImage && (
              <Image
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                unoptimized={!imageSizes}
                sizes={imageSizes}
                quality={imageSizes ? 90 : undefined}
                className="object-contain"
              />
            )}
          </div>
          <div
            className="flex items-center justify-center gap-0.5 px-3 pb-2 pt-1"
            aria-label="Discipline selection controls"
            style={{ background: activeImage?.controlsBackground }}
          >
            {disciplines.map((discipline, index) => (
              <button
                key={discipline.name}
                type="button"
                aria-label={`Show ${discipline.name}`}
                aria-current={active === index ? "true" : undefined}
                onClick={() => select(index)}
                className="flex h-8 min-w-6 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2563EB]"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 rounded-full bg-white ring-1 ring-[#1F2A5C]/10 ${active === index ? "w-10" : "w-2"}`}
                />
              </button>
            ))}
          </div>
        </div>
        {/* Desktop panels share a height; mobile content uses only the space it needs. */}
        <div className="lg:grid">
          {disciplines.map((discipline, index) => (
            <div
              key={discipline.name}
              role="tabpanel"
              id={`${id}-panel-${index}`}
              aria-labelledby={`${id}-tab-${index}`}
              aria-hidden={active !== index}
              inert={active !== index}
              tabIndex={active === index ? 0 : -1}
              className={`min-w-0 px-3 py-6 text-[#1F2A5C] lg:[grid-area:1/1] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#03F9BE] sm:p-8 lg:p-10 ${
                active === index
                  ? "block"
                  : "hidden lg:invisible lg:pointer-events-none lg:block"
              }`}
            >
              <h3 className="text-balance text-[22px] font-semibold leading-snug tracking-tight sm:text-2xl lg:text-3xl">
                {discipline.name}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-gray-600 lg:text-lg">
                {discipline.description}
              </p>
              {discipline.practitioners && (
                <ul className="mt-6 grid gap-x-6 gap-y-3 border-t border-[#1F2A5C]/10 pt-5 text-sm font-medium leading-relaxed text-[#1F2A5C] sm:grid-cols-2 lg:text-base">
                  {discipline.practitioners.split(" · ").map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              )}
              {discipline.details.length > 0 && (
                <ul className="mt-5 grid gap-y-2.5 text-sm leading-relaxed text-gray-600 sm:flex sm:flex-wrap sm:gap-x-5 lg:mt-6 lg:text-base">
                  {discipline.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                      />
                      {detail}
                    </li>
                  ))}
                </ul>
              )}
              {discipline.link && (
                <Link
                  href={discipline.link.href}
                  onClick={() =>
                    trackSmartButtonClick(
                      discipline.link!.label,
                      discipline.link!.href,
                      location,
                      { discipline: discipline.name },
                    )
                  }
                  className="group mt-5 inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm py-2 text-sm font-medium leading-relaxed text-[#2563EB] sm:text-base lg:mt-6 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03F9BE]"
                >
                  {discipline.link.label}
                  <PiArrowRightBold
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 text-center">
        <Link
          href={enterpriseHref}
          onClick={() =>
            trackSmartButtonClick(
              "See RosterLab for Enterprise",
              enterpriseHref,
              location,
            )
          }
          className="group inline-flex min-h-11 items-center gap-2 rounded-sm py-2 text-sm font-semibold text-[#2563EB] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] md:text-base"
        >
          See RosterLab for Enterprise
          <PiArrowRightBold
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  );
}
