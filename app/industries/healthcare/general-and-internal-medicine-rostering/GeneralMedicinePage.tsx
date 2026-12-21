import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import IndustryHero from "@/components/sections/IndustryHero";
import { HIGH_CONTRAST_HERO_BACKGROUND } from "@/components/sections/industry-hero-theme";
import Button from "@/components/ui/Button";
import SiteLayout from "@/components/layout/SiteLayout";
import TrustedByDualRow from "@/components/sections/TrustedByDualRow";
import { getUSPath } from "@/components/seo/HreflangTags";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import EnterpriseFAQ from "@/app/enterprise/EnterpriseFAQ";
import Reveal from "@/app/enterprise/Reveal";
import RosterComparison, {
  type ComparisonRow,
} from "@/app/industries/healthcare/nurse-rostering/RosterComparison";
import { PiArrowRightBold } from "react-icons/pi";
import MedicineSpecialties from "./MedicineSpecialties";

const HOW_IT_WORKS = "how-it-works";
const ORIGINAL_ROLLOUT =
  "/us/newsroom/hospital-in-perth-partners-with-rosterlab-for-smarter-schedules";
const EXPANSION_STORY =
  "/us/newsroom/westernaustralia-oldest-tertiary-hospital-expands-partnership-with-rosterlab";

/* ---------------------------------------------------------------- content */

const getBenefits = (isUS: boolean) => [
  {
    title: isUS
      ? "Less to juggle when building schedules"
      : "Less to juggle when building rosters",
    description: isUS
      ? "Generate complete medical schedules in minutes, with your department’s clinical requirements and scheduling rules applied automatically."
      : "Generate complete medical rosters in minutes, with your department’s clinical requirements and rostering rules applied automatically.",
  },
  {
    title: "Balance workloads across the team",
    description: isUS
      ? "Share inpatient rotations and after-hours responsibilities fairly across physicians, with adequate recovery time between shifts to help manage fatigue."
      : "Share ward rotations and after-hours responsibilities fairly across doctors, with adequate recovery time between shifts to help manage fatigue.",
  },
  {
    title: isUS
      ? "Fewer conflicts, more reliable coverage"
      : "Fewer conflicts, more reliable cover",
    description: isUS
      ? "Coordinate inpatient duties, outpatient clinics, and procedure sessions within the same schedule, minimizing scheduling conflicts and helping maintain coverage across your department."
      : "Coordinate ward duties, outpatient clinics and procedure lists within the same roster, minimising scheduling conflicts and helping maintain cover across your department.",
  },
  {
    title: "Support continuity of care",
    description: isUS
      ? "Keep physicians assigned to consistent teams over consecutive days, giving them more opportunity to follow their patients’ progress from admission to discharge."
      : "Keep doctors assigned to consistent teams over consecutive days, giving them more opportunity to follow their patients’ progress from admission to discharge.",
  },
];

const getCapabilities = (isUS: boolean) => [
  {
    title: "Match clinical duties to the right expertise",
    description: isUS
      ? "Build schedules that reflect the different clinical responsibilities within your department. Specify where subspecialty expertise or procedural competencies are needed and which shifts require senior coverage or supervision."
      : "Build rosters that reflect the different clinical responsibilities within your department. Specify where subspecialty expertise or procedural competencies are needed and which shifts require senior cover or supervision.",
    secondParagraph: isUS
      ? "RosterLab’s AI generates the schedule around these requirements and each physician’s established work arrangements."
      : "RosterLab’s AI generates the roster around these requirements and each doctor’s established working arrangements.",
    image: {
      src: "/images/industries/medicine/cardiology-skills-and-demands.webp",
      alt: "RosterLab cardiology roster with skill requirements for cath lab, electrophysiology and coronary care shifts",
    },
    link: {
      label: isUS ? "Explore AI scheduling" : "Explore AI rostering",
      href: "/solutions/ai-roster-generator",
    },
  },
  {
    title: isUS
      ? "Maintain coverage when plans change"
      : "Maintain cover when plans change",
    description: isUS
      ? "When a physician calls in sick or takes unexpected time off, RosterLab helps you find someone who’s available and qualified to cover. Reoptimize the affected shifts while respecting your staffing and rest rules and keeping changes elsewhere in the schedule to a minimum."
      : "When a doctor calls in sick or takes unexpected leave, RosterLab helps you find someone who’s available and qualified to cover. Re-optimise the affected shifts while respecting your staffing and rest rules and keeping changes elsewhere in the roster to a minimum.",
    image: {
      src: "/images/industries/medicine/roster-regeneration.webp",
      alt: "RosterLab regeneration controls for selecting dates, shifts, skills and staff to reschedule",
    },
    link: {
      label: isUS ? "Explore rescheduling" : "Explore re-rostering",
      href: "/feature/re-rostering",
    },
  },
];

const getComparison = (isUS: boolean): ComparisonRow[] => [
  {
    task: isUS ? "Creating assignments" : "Creating allocations",
    manual: "Assignments made one by one, with each rule checked by hand.",
    rosterlab: isUS
      ? "AI generates the entire schedule around clinical requirements and individual work arrangements."
      : "AI generates the entire roster around clinical requirements and individual working arrangements.",
  },
  {
    task: isUS
      ? "Scheduling inpatient units and clinics"
      : "Scheduling wards and clinics",
    manual: isUS
      ? "Conflicts between inpatient duties, clinics, and procedure sessions need to be resolved manually."
      : "Clashes between ward duties, clinics and procedure lists need to be resolved manually.",
    rosterlab: isUS
      ? "Clinical assignments optimized together to minimize scheduling conflicts."
      : "Clinical allocations optimised together to minimise scheduling conflicts.",
  },
  {
    task: isUS ? "Schedule compliance" : "Roster compliance",
    manual: isUS
      ? "Rest requirements and work rules can be overlooked."
      : "Rest requirements and employment agreement rules can be overlooked.",
    rosterlab: isUS
      ? "Scheduling rules applied automatically during schedule generation."
      : "Rostering rules applied automatically during roster generation.",
  },
];

const getFaqItems = (
  demoPath: string,
  mobileAppPath: string,
  isUS: boolean,
) => [
  {
    question: isUS
      ? "Can RosterLab schedule physicians who work across multiple specialties or hospital sites?"
      : "Can RosterLab roster doctors who work across multiple specialties or hospital sites?",
    answer: isUS
      ? "Yes. RosterLab can generate a shared schedule for physicians who work across services or sites, helping prevent scheduling conflicts and meet work-hour and rest requirements. Departments can also maintain separate schedules, with physicians able to view their published shifts across locations in one schedule."
      : "Yes. RosterLab can generate a shared roster for doctors who work across services or sites, helping prevent scheduling clashes and meet working-hour and rest requirements. Departments can also maintain separate rosters, with doctors able to view their published shifts across locations in one schedule.",
  },
  {
    question: isUS
      ? "Can we set different staffing requirements for each inpatient unit or service?"
      : "Can we set different staffing requirements for each ward or service?",
    answer: isUS
      ? "An inpatient unit may need attending and resident coverage, while an endoscopy session requires specific procedural expertise. You can define the staffing, skills, and supervision needed for each activity within the same schedule."
      : "An inpatient ward may need consultant and registrar cover, while an endoscopy list requires specific procedural expertise. You can define the staffing, skills and supervision needed for each activity within the same roster.",
  },
  {
    question: isUS
      ? "Can physicians submit time-off requests and work preferences?"
      : "Can doctors submit leave requests and working preferences?",
    answer: isUS
      ? `Yes. Staff submit shift preferences, time-off requests, and availability through the <a href="${mobileAppPath}" class="font-medium text-blue-700 underline">RosterLab app</a>. RosterLab balances requests across the team against coverage and work rules. Managers can review unmet requests before publishing.`
      : `Yes. Staff submit shift preferences, time-off requests and availability through the <a href="${mobileAppPath}" class="font-medium text-blue-700 underline">RosterLab app</a>. RosterLab balances requests across the team against coverage and employment agreement rules. Managers can review unmet requests before publishing.`,
  },
  {
    question: isUS
      ? "How does RosterLab distribute inpatient rotations and on-call duties fairly?"
      : "How does RosterLab distribute ward rotations and on-call duties fairly?",
    answer: isUS
      ? "You can set assignment targets that reflect each physician’s contracted hours and clinical responsibilities. RosterLab tracks how duties are distributed, making it easier to identify workload imbalances before publishing."
      : "You can set allocation targets that reflect each doctor’s contracted hours and clinical responsibilities. RosterLab tracks how duties are distributed, making it easier to identify workload imbalances before publishing.",
  },
  {
    question: isUS
      ? "Does RosterLab support our work-hour and rest rules?"
      : "Does RosterLab support our employment agreement rules?",
    answer: isUS
      ? "Yes. RosterLab allows you to configure rules around contracted hours, rest periods, and limits on consecutive duties to reflect your department’s work requirements. Potential breaches are flagged in the draft schedule for your scheduler to review before publishing."
      : "Yes. RosterLab allows you to configure rules around contracted hours, rest periods and limits on consecutive duties to reflect your department’s employment agreements. Potential breaches are flagged in the draft roster for your roster lead to review before publishing.",
  },
  {
    question: isUS
      ? "Can we make manual changes to an AI-generated schedule?"
      : "Can we make manual changes to an AI-generated roster?",
    answer: isUS
      ? "Absolutely. You retain control over the final schedule and can adjust individual assignments as needed. RosterLab flags any resulting rule violations, such as insufficient rest between shifts, for your review."
      : "Absolutely. You retain control over the final roster and can adjust individual assignments as needed. RosterLab flags any resulting rule violations, such as insufficient rest between shifts, for your review.",
  },
  {
    question: isUS
      ? "What happens if there aren’t enough physicians to cover a shift?"
      : "What happens if there aren’t enough doctors to cover a shift?",
    answer: isUS
      ? "RosterLab highlights unmet staffing or skill requirements for review. Your team can identify gaps in coverage and arrange additional coverage before publishing the schedule."
      : "RosterLab highlights unmet staffing or skill requirements for review. Your team can identify gaps in cover and arrange additional cover before publishing the roster.",
  },
  {
    question: "Does RosterLab integrate with our existing systems?",
    answer: `RosterLab offers enterprise integrations and API access. We’ll review your existing HR, payroll and reporting workflows to confirm the supported connections, export options and setup your team needs. <a href="${demoPath}" class="font-medium text-blue-700 underline">Discuss your systems with our team →</a>`,
  },
];

/* ------------------------------------------------------------- building blocks */

const H2 =
  "text-balance text-3xl md:text-[2.75rem] font-semibold text-[#1F2A5C] leading-tight tracking-tight";

/** Proof points in the case study headline. */
function Mint({ children }: { children: React.ReactNode }) {
  return <span className="text-[#03F9BE]">{children}</span>;
}

/* ------------------------------------------------------------------ page */

export default function GeneralMedicinePage({
  isUS = false,
}: {
  isUS?: boolean;
}) {
  const marketPath = (path: string) =>
    isUS ? (getUSPath(path) ?? path) : path;
  const demoPath = marketPath("/book-a-demo");
  const tourPath = marketPath("/staff-rostering-interactive-demo");
  const mobileAppPath = marketPath("/solutions/staff-roster-mobile-app");
  const location = isUS
    ? "US Industry Page Medicine Scheduling"
    : "Industry Page Medicine Rostering";
  const pageName = isUS ? "Medicine Scheduling" : "Medicine Rostering";

  return (
    <SiteLayout>
      <IndustryHero
        panelBackgroundClassName={HIGH_CONTRAST_HERO_BACKGROUND}
        imageBelowCtasOnMobile
        descriptionClassName="text-pretty lg:max-w-[34rem]"
        title={
          <span
            className={
              isUS
                ? "block text-balance xl:max-w-[32rem] xl:pr-4"
                : "block text-balance"
            }
          >
            {isUS
              ? "Staff scheduling for hospital medical departments"
              : "Rostering for hospital medical departments"}
          </span>
        }
        description={
          isUS
            ? "Build AI-powered medical schedules in minutes that balance inpatient coverage, clinical sessions, and on-call duties."
            : "Build AI-powered medical rosters in minutes that balance ward cover, clinical sessions and on-call duties."
        }
        analyticsLocation={location}
        primaryCta={{
          href: demoPath,
          label: "Book a demo",
          analyticsProperties: {
            cta_type: "demo",
            page_name: pageName,
            section: "hero",
          },
        }}
        secondaryCta={{
          href: tourPath,
          label: "See how it works",
          analyticsProperties: {
            cta_type: "product_tour",
            page_name: pageName,
            section: "hero",
          },
        }}
        image={{
          src: "/images/industries/medicine-hospital-consultation-hero.webp",
          alt: "A doctor speaking with a patient in a hospital bed",
          objectPosition: "84% center",
          priority: true,
        }}
      />

      <TrustedByDualRow
        singleRow
        centerHeadingOnMobile
        headingClassName="text-xl md:text-2xl text-[#1F2A5C]"
        logoColor="#1F2A5C"
        heading="Trusted by healthcare teams"
      />

      <section className="bg-[#F4F6FB] py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <Reveal as="h2" className={H2}>
              {isUS
                ? "Keep inpatient units covered and clinics running smoothly"
                : "Keep wards covered and clinics running smoothly"}
            </Reveal>
          </div>

          <MedicineSpecialties isUS={isUS} />
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-2 md:gap-y-14">
            {getBenefits(isUS).map(({ title, description }, i) => (
              <Reveal key={title} delay={(i % 2) * 0.12}>
                <h3 className="text-xl md:text-2xl font-semibold text-[#1F2A5C] leading-snug tracking-tight">
                  {title}
                </h3>
                <p className="mt-3 text-base text-gray-600 leading-relaxed">
                  {description}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#F4F6FB] py-16 md:py-24">
        <Container>
          <article className="mx-auto grid max-w-6xl grid-cols-1 gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,2fr)]">
            <div className="relative hidden overflow-hidden rounded-[1.25rem] bg-[#F4F6FB] md:rounded-[1.75rem] lg:order-last lg:block">
              <Image
                src="/images/industries/general-medicine-case-study-clinician.webp"
                alt="Clinician in navy scrubs walking along a hospital corridor"
                fill
                sizes="(min-width: 1024px) 340px, 0px"
                className="object-cover object-[55%_28%]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-[#1F2A5C]/10"
              />
            </div>

            <div className="relative overflow-hidden rounded-[1.25rem] bg-[#1F2A5C] p-6 text-white sm:p-9 md:rounded-[1.75rem] md:p-12">
              <svg
                aria-hidden="true"
                viewBox="0 0 300 420"
                className="pointer-events-none absolute -right-[17rem] top-1/2 hidden h-[115%] -translate-y-1/2 text-[#2A3F8F]/70 lg:block"
                fill="none"
                stroke="currentColor"
                strokeWidth="22"
              >
                <rect x="11" y="11" width="278" height="98" rx="49" />
                <rect x="11" y="161" width="178" height="98" rx="49" />
                <circle cx="60" cy="360" r="49" />
              </svg>
              <div className="relative lg:pr-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80 md:text-xs">
                  Western Australian Tertiary Hospital
                </p>
                <h3 className="mt-4 text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
                  {isUS
                    ? "A 13-week medical schedule"
                    : "A 13-week medical roster"}{" "}
                  <Mint>in under 30 minutes</Mint>
                </h3>
                <p className="mt-5 text-pretty text-white/85 leading-relaxed md:text-lg lg:-mr-12">
                  {isUS
                    ? "With RosterLab, the hospital’s Acute Medical Unit can build 13-week schedules in under 30 minutes, saving hours of manual planning."
                    : "With RosterLab, the hospital’s Acute Medical Unit can build 13-week rosters in under 30 minutes, saving hours of manual planning."}{" "}
                  {isUS
                    ? "The platform now supports scheduling across 10 departments, including Cardiology and Gastroenterology."
                    : "The platform now supports rostering across 10 departments, including Cardiology and Gastroenterology."}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Link
                    href={ORIGINAL_ROLLOUT}
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1F2A5C] transition hover:bg-[#03F9BE] md:text-base"
                  >
                    Read the case study
                    <PiArrowRightBold
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link
                    href={EXPANSION_STORY}
                    className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:text-[#03F9BE] hover:underline md:text-base"
                  >
                    Read the expansion story
                    <PiArrowRightBold
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-28">
        <Container>
          <Reveal as="h2" className={`mx-auto max-w-4xl text-center ${H2}`}>
            {isUS
              ? "Built for the complexity of medical scheduling"
              : "Built for the complexity of medical rostering"}
          </Reveal>

          <div className="mx-auto mt-12 max-w-6xl space-y-16 md:mt-20 md:space-y-28">
            {getCapabilities(isUS).map((c, i) => (
              <div
                key={c.title}
                className={`grid grid-cols-1 items-center gap-8 md:gap-12 lg:gap-16 ${
                  i % 2 === 0
                    ? "md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
                    : "md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
                }`}
              >
                <Reveal>
                  <h3 className="text-2xl md:text-3xl font-semibold text-[#1F2A5C] leading-tight tracking-tight">
                    {c.title}
                  </h3>
                  <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                    {c.description}
                  </p>
                  {c.secondParagraph && (
                    <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                      {c.secondParagraph}
                    </p>
                  )}
                  <Button
                    href={marketPath(c.link.href)}
                    className="group mt-6 gap-2 bg-transparent px-0 py-0 text-base font-semibold text-[#1F2A5C] hover:bg-transparent hover:text-[#3B7FE8]"
                    analyticsLabel={c.link.label}
                    analyticsLocation={location}
                    analyticsProperties={{
                      cta_type: "learn_more",
                      page_name: pageName,
                      section: "capabilities",
                    }}
                  >
                    {c.link.label}
                    <PiArrowRightBold
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </Button>
                </Reveal>
                <div
                  aria-hidden={c.image ? undefined : true}
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#3B7FE8] ${
                    i % 2 === 1 ? "md:order-first" : ""
                  }`}
                >
                  {c.image && (
                    <Image
                      src={c.image.src}
                      alt={c.image.alt}
                      fill
                      sizes="(min-width: 1280px) 653px, (min-width: 1024px) 538px, (min-width: 768px) 404px, calc(100vw - 32px)"
                      quality={90}
                      className="object-contain"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section
        id={HOW_IT_WORKS}
        className="relative scroll-mt-24 overflow-hidden bg-[#F4F6FB] pt-16 pb-20 md:pt-24 md:pb-28"
      >
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <Reveal as="h2" className={H2}>
              {isUS
                ? "The whole schedule, considered together"
                : "The whole roster, considered together"}
            </Reveal>
            <Reveal
              as="p"
              delay={0.12}
              className="mt-6 text-lg text-gray-600 leading-relaxed"
            >
              {isUS
                ? "One shift change can affect someone’s rest, contracted hours, or availability the next day. RosterLab’s optimization works through these connected requirements across the schedule, helping you find a workable balance without checking every combination by hand."
                : "One shift change can affect someone’s rest, contracted hours or availability tomorrow. RosterLab’s optimisation works through these connected requirements across the roster, helping you find a workable balance without checking every combination by hand."}
            </Reveal>
          </div>

          <div className="mx-auto mt-14 max-w-6xl">
            <h3 className="mb-6 text-center text-xl md:text-2xl font-semibold text-[#1F2A5C] leading-tight tracking-tight">
              Manual planning and RosterLab compared
            </h3>
            <RosterComparison
              rows={getComparison(isUS)}
              labels={{
                task: isUS ? "Scheduling task" : "Rostering task",
                manualHeading: isUS ? "Manual scheduling" : "Manual rostering",
                manualNote: "in Excel or traditional software",
              }}
            />
          </div>
        </Container>
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-12 w-full text-white md:h-20"
          fill="currentColor"
        >
          <path d="M0 32C360 96 960-32 1440 32V80H0Z" />
        </svg>
      </section>

      <section className="relative overflow-hidden bg-white pt-16 pb-32 md:pt-24 md:pb-40">
        <Container>
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
            <h2 className={H2}>
              {isUS
                ? "Saving time from your first schedule"
                : "Saving time from your first roster"}
            </h2>
            <div>
              <p className="text-lg text-gray-600 leading-relaxed">
                {isUS
                  ? "Our specialists set up your department’s rules, train your schedulers and review your first schedule with you. We discuss how RosterLab fits your existing systems. Your rules stay documented, so a change of scheduler doesn’t mean starting again."
                  : "Our specialists set up your department’s rules, train your roster writers and review your first roster with you. We discuss how RosterLab fits your existing systems. Your rules stay documented, so a change of roster writer doesn’t mean starting again."}
              </p>
              <Link
                href={demoPath}
                className="group mt-6 inline-flex items-center gap-2 text-base font-semibold text-[#2563EB] transition hover:text-[#1F2A5C]"
              >
                {isUS
                  ? "Discuss your scheduling setup"
                  : "Discuss your rostering setup"}
                <PiArrowRightBold
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </Container>
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-12 w-full text-[#F4F6FB] md:h-20"
          fill="currentColor"
        >
          <path d="M0 32C480-32 1080 96 1440 32V80H0Z" />
        </svg>
      </section>

      <section className="bg-[#F4F6FB] pt-28 pb-16 md:pt-36 md:pb-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
            <div>
              <h2 className={H2}>Frequently Asked Questions</h2>
              <p className="mt-4 max-w-sm text-lg text-gray-600 leading-relaxed">
                {isUS
                  ? "Common questions about general and internal medicine scheduling"
                  : "Common questions about general and internal medicine rostering"}
              </p>
            </div>
            <EnterpriseFAQ items={getFaqItems(demoPath, mobileAppPath, isUS)} />
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="relative overflow-hidden rounded-2xl bg-[#7ADFE1] px-6 py-16 text-center text-[#053B3D] sm:px-12 md:py-24">
            <svg
              aria-hidden="true"
              viewBox="0 0 300 420"
              className="pointer-events-none absolute -left-24 top-1/2 h-[130%] -translate-y-1/2 text-[#5CD2D5]/70 md:-left-16"
              fill="none"
              stroke="currentColor"
              strokeWidth="22"
            >
              <rect x="11" y="11" width="278" height="98" rx="49" />
              <rect x="11" y="161" width="178" height="98" rx="49" />
              <circle cx="60" cy="360" r="49" />
            </svg>
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-balance text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight">
                See how RosterLab could work for your team
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg md:text-xl text-[#053B3D]/90">
                {isUS
                  ? "Bring your existing medical schedule and the requirements that make it difficult to build. We’ll show you how RosterLab can help."
                  : "Bring your existing medical roster and the requirements that make it difficult to build. We’ll show you how RosterLab can help."}
              </p>
              <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  href={demoPath}
                  className="rounded-md bg-[#053B3D] px-7 py-3.5 text-base font-semibold text-white hover:bg-[#032A2C]"
                  analyticsLabel="Book a demo"
                  analyticsLocation={location}
                  analyticsProperties={{
                    cta_type: "demo",
                    page_name: pageName,
                    section: "final_cta",
                  }}
                >
                  Book a demo
                </Button>
                <Button
                  href={tourPath}
                  variant="outline"
                  className="rounded-md border-[#053B3D] px-7 py-3.5 text-base font-semibold text-[#053B3D] hover:bg-white/30"
                  analyticsLabel="See how it works"
                  analyticsLocation={location}
                  analyticsProperties={{
                    cta_type: "product_tour",
                    page_name: pageName,
                    section: "final_cta",
                  }}
                >
                  See how it works
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", url: marketPath("/") },
          { name: "Industries", url: marketPath("/industries") },
          { name: "Healthcare", url: marketPath("/industries/healthcare") },
          { name: "Medicine" },
        ]}
      />
    </SiteLayout>
  );
}
