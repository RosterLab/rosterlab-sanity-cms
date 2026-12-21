"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { PiCheckBold } from "react-icons/pi";

const globalGroups = [
  {
    label: "Interns & residents",
    title: "Intern and resident rostering",
    description:
      "Plan ward cover for each new cohort. Check who can work nights, where supervision is needed and which shifts need leave relief.",
    details: [
      "Term changeovers",
      "Leave and vacancy cover",
      "Grade-specific shift rules",
      "Clinical supervision",
    ],
  },
  {
    label: "Registrars",
    title: "Registrar rostering",
    description:
      "Balance clinical responsibilities, after-hours cover and specialty training. Account for each registrar’s experience and supervision requirements while sharing demanding shifts fairly.",
    details: [
      "Specialty-specific skills",
      "Night, weekend and on-call duties",
      "Protected training time",
      "Team continuity",
    ],
  },
];

const usGroups = [
  {
    label: "Interns & Residents",
    title: "Intern and resident scheduling",
    description:
      "Plan inpatient coverage for each incoming cohort. Check who can work nights, where supervision is needed, and which shifts need coverage when someone takes leave.",
    details: [
      "Rotation changes",
      "Leave and vacancy coverage",
      "Shift eligibility by training year",
      "Clinical supervision",
    ],
  },
  {
    label: "Fellows",
    title: "Fellow scheduling",
    description:
      "Balance call and weekend shifts around clinic schedules, operating room time, and study leave. Give fellows fair access to training opportunities while maintaining team continuity.",
    details: [
      "Subspecialty skills",
      "Call and weekend duties",
      "Protected training time",
      "Team continuity",
    ],
  },
];

export default function DoctorGroupSelector({
  isUS = false,
}: {
  isUS?: boolean;
}) {
  const groups = isUS ? usGroups : globalGroups;
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const destinations: Partial<Record<string, number>> = {
      ArrowRight: (index + 1) % groups.length,
      ArrowLeft: (index + groups.length - 1) % groups.length,
      Home: 0,
      End: groups.length - 1,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus({ preventScroll: true });
  }

  return (
    <div className="mx-auto mt-8 max-w-5xl md:mt-10">
      <div
        role="tablist"
        aria-label={isUS ? "Physicians in training" : "Junior doctor groups"}
        className="flex flex-wrap justify-center gap-2"
      >
        {groups.map(({ label }, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            onClick={() => setActive(i)}
            onKeyDown={(event) => navigate(event, i)}
            className={`rounded-full border px-4 py-2.5 text-sm font-medium leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B7FE8] sm:px-5 sm:text-base ${active === i ? "border-[#2563EB] bg-[#2563EB] text-white" : "border-[#1F2A5C]/10 bg-white text-[#1F2A5C] hover:border-[#2563EB]/40 hover:bg-blue-50"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-6 grid md:mt-8">
        {groups.map(({ title, description, details }, i) => (
          <div
            key={title}
            role="tabpanel"
            id={`${id}-panel-${i}`}
            aria-labelledby={`${id}-tab-${i}`}
            aria-hidden={i !== active}
            tabIndex={active === i ? 0 : -1}
            className={`grid min-w-0 items-center gap-6 rounded-2xl border border-[#1F2A5C]/10 bg-white p-6 text-[#1F2A5C] [grid-area:1/1] focus-visible:outline-[#2563EB] sm:p-8 md:grid-cols-2 md:rounded-3xl lg:gap-10 lg:p-10 ${i === active ? "" : "invisible"}`}
          >
            <div>
              <h3 className="text-balance text-[22px] font-semibold leading-snug tracking-tight sm:text-2xl lg:text-3xl">
                {title}
              </h3>
              <p className="mt-4 text-pretty text-base leading-relaxed text-gray-600 lg:text-lg">
                {description}
              </p>
            </div>
            <ul className="grid gap-4 border-t border-[#1F2A5C]/10 pt-5 text-sm font-medium leading-relaxed md:border-l md:border-t-0 md:pl-6 md:pt-0 lg:pl-10 lg:text-base">
              {details.map((detail) => (
                <li key={detail} className="flex items-start gap-3">
                  <PiCheckBold
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]"
                  />
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
