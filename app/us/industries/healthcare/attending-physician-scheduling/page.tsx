import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import IndustryHero from "@/components/sections/IndustryHero";
import Button from "@/components/ui/Button";
import SiteLayout from "@/components/layout/SiteLayout";
import TrustedByDualRow from "@/components/sections/TrustedByDualRow";
import { withHreflang } from "@/components/seo/HreflangTags";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import EnterpriseFAQ from "@/app/enterprise/EnterpriseFAQ";
import Reveal from "@/app/enterprise/Reveal";
import RosterComparison, {
  type ComparisonRow,
} from "@/app/industries/healthcare/nurse-rostering/RosterComparison";
import { PiArrowRightBold, PiQuotesFill } from "react-icons/pi";

export const metadata = withHreflang(
  {
    title: "Attending Physician Scheduling Software",
    description:
      "Attending physician scheduling software for hospital teams. Plan clinic sessions, inpatient coverage, and on-call duties around physician availability.",
    alternates: {
      canonical:
        "https://rosterlab.com/us/industries/healthcare/attending-physician-scheduling",
    },
    openGraph: {
      title: "Attending Physician Scheduling Software | RosterLab",
      description:
        "Attending physician scheduling software for hospital teams. Plan clinic sessions, inpatient coverage, and on-call duties around physician availability.",
      type: "website",
      url: "https://rosterlab.com/us/industries/healthcare/attending-physician-scheduling",
      images: [
        {
          url: "/images/us-images/smo-scheduling.jpg",
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Attending Physician Scheduling Software | RosterLab",
      description:
        "Attending physician scheduling software for hospital teams. Plan clinic sessions, inpatient coverage, and on-call duties around physician availability.",
      images: ["/images/us-images/smo-scheduling.jpg"],
    },
  },
  "/us/industries/healthcare/attending-physician-scheduling",
);

const LOCATION = "US Industry Page Attending Physician Scheduling";
const PAGE_NAME = "Attending Physician Scheduling";
const HOW_IT_WORKS = "how-it-works";
const INTERACTIVE_DEMO = "/us/product-tour";
const CASE_STUDY =
  "/us/case-studies/sydney-tertiary-hospital-saves-300-hours-with-ai-scheduling";

const PHYSICIAN_ROLES = [
  "Attending physicians",
  "Hospitalists",
  "Specialists and subspecialists",
];

const BENEFITS = [
  {
    title: "Reclaim valuable clinical time",
    description:
      "Every hour spent scheduling is time away from other clinical responsibilities. RosterLab automates schedule preparation, giving attending physicians more time to focus on care.",
  },
  {
    title: "Plan around individual working arrangements",
    description:
      "Accommodate part-time appointments, fixed workdays, and commitments across multiple sites without having to reconcile each physician’s schedule manually.",
  },
  {
    title: "A fairer share of on-call duties",
    description:
      "Share on-call, weekend, and holiday duties more equitably across your senior medical team. Review how those duties are distributed each schedule cycle.",
  },
  {
    title: "Protect time for wider professional duties",
    description:
      "Build agreed time for teaching, research, and clinical leadership into the schedule alongside physicians’ patient-facing responsibilities.",
  },
];

const CAPABILITIES: {
  title: string;
  description: string;
  draftReview?: string;
  link: { label: string; href: string };
  image: { src: string; alt: string } | null;
}[] = [
  {
    title: "Coordinate attending physicians’ clinical responsibilities",
    description:
      "Plan inpatient coverage and on-call duties around attending physicians’ clinics and OR schedules. RosterLab assigns physicians based on the expertise and attending coverage each shift needs.",
    draftReview:
      "Any breaches of your working hours or rest rules are automatically flagged in the draft schedule, ready for your scheduling lead to review before publishing.",
    link: {
      label: "Explore AI scheduling",
      href: "/us/solutions/ai-staff-schedule-maker",
    },
    image: {
      src: "/images/industries/senior-doctor-clinical-responsibilities.webp",
      alt: "Gastroenterology schedule showing specialist assignments and a flagged weekly work hours limit",
    },
  },
  {
    title: "Respect how your doctors prefer to work",
    description:
      "Attending physicians have a say in how their workweek is structured. Using RosterLab’s mobile app, they can easily share their availability, indicate preferred shifts, and request time off, with as many requests accommodated wherever coverage and fairness rules allow.",
    link: {
      label: "Explore the staff mobile app",
      href: "/us/solutions/staff-scheduling-mobile-app",
    },
    image: {
      src: "/images/industries/senior-doctor-work-preferences.webp",
      alt: "Gastroenterology schedule beside the mobile app showing a doctor’s shift preferences",
    },
  },
];

const COMPARISON: ComparisonRow[] = [
  {
    task: "Creating assignments",
    manual: "Assignments made one by one, with each rule checked manually.",
    rosterlab:
      "AI builds the schedule around work patterns, staffing needs, and shift preferences.",
  },
  {
    task: "Managing on-call",
    manual: "Repeated adjustments to balance on-call with daytime duties.",
    rosterlab:
      "On-call duties distributed fairly, with recovery time built in.",
  },
  {
    task: "Resolving conflicts",
    manual: "Fixing one scheduling conflict can create several others.",
    rosterlab:
      "The optimizer considers competing requirements across the schedule.",
  },
];

const FAQ_ITEMS = [
  {
    question:
      "How does RosterLab handle physicians working across multiple facilities?",
    answer:
      "An attending physician might work three days a week at a hospital and see patients in private practice on another day. Save their regular working days and recurring unavailability once, and those patterns carry over to the next schedule cycle. RosterLab uses them alongside the physician’s contracted hours and shift preferences when assigning shifts and call. You only need to update the pattern when their regular commitments change.",
  },
  {
    question:
      "How can we ensure duties are distributed fairly across our attending physicians?",
    answer:
      "Fairness can mean different numbers of evenings, weekends or on-call shifts for doctors with different contracted hours. RosterLab lets you distribute duties in proportion to each physician’s full-time equivalent (FTE) and review individual allocations to see how the workload has been shared.",
  },
  {
    question:
      "Can RosterLab account for subspecialty skills and attending supervision requirements?",
    answer:
      "Different clinical sessions may require particular areas of expertise, while some services need an attending available to supervise residents. You can define these requirements so the AI considers both specialist expertise and attending coverage when generating the schedule.",
  },
  {
    question:
      "Can we schedule on-call duties alongside clinics and inpatient work?",
    answer: `<p>Yes. On-call duties can be paired with regular clinical shifts or rostered separately on weekends and days off. You can set rules for how frequently physicians are on call, the spacing between on-call duties and how much time they have to rest afterward.</p>
      <p class="mt-3">Learn more about <a class="font-medium text-blue-700 underline underline-offset-4" href="/us/type/on-call-scheduling">on-call scheduling with RosterLab</a>.</p>`,
  },
  {
    question: "Can we view attending and resident schedules together?",
    answer:
      "Yes. Attending physicians and residents can have their own schedules, each with its own staffing requirements and rules. RosterLab’s Department View brings these schedules together, making it easier to see who is working across the department and where attending coverage is in place.",
  },
  {
    question:
      "What happens if we don’t have enough doctors to meet our coverage requirements?",
    answer: `RosterLab highlights gaps in clinical coverage, helping you identify where additional staffing or adjustments to your schedule may be needed. You can also use <a class="font-medium text-blue-700 underline underline-offset-4" href="/us/feature/ai-staff-scheduling-assistant">Otto, our AI scheduling assistant</a>, to explore different staffing scenarios before finalizing your schedule.`,
  },
  {
    question:
      "How does RosterLab handle changes to an attending physician’s schedule?",
    answer: `If an attending physician calls in sick or their time-off plans change, RosterLab’s <a class="font-medium text-blue-700 underline underline-offset-4" href="/us/feature/staff-rescheduling">rescheduling</a> feature helps you find suitable coverage while minimizing changes to other physicians’ schedules. You can review and adjust the proposed assignments before publishing.`,
  },
];

const H2 =
  "text-balance text-3xl md:text-[2.75rem] font-semibold text-[#1F2A5C] leading-tight tracking-tight";

/** Proof points in the case study headline. */
function Mint({ children }: { children: React.ReactNode }) {
  return <span className="text-[#03F9BE]">{children}</span>;
}

export default function AttendingPhysicianSchedulingPage() {
  return (
    <SiteLayout>
      <IndustryHero
        imageBelowCtasOnMobile
        descriptionClassName="lg:max-w-[30rem]"
        title="Flexible scheduling for attending physicians"
        description="Automatically generate schedules that balance attending physicians’ work commitments and preferences with the coverage your department needs."
        analyticsLocation={LOCATION}
        primaryCta={{
          href: "/us/book-a-demo",
          label: "Book a demo",
          analyticsProperties: {
            cta_type: "demo",
            page_name: PAGE_NAME,
            section: "hero",
          },
        }}
        secondaryCta={{
          href: INTERACTIVE_DEMO,
          label: "See how it works",
          analyticsProperties: {
            cta_type: "how_it_works",
            page_name: PAGE_NAME,
            section: "hero",
          },
        }}
        image={{
          src: "/images/industries/senior-doctor.webp",
          alt: "Attending physicians in consultation",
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
              Build schedules your attending physicians can get behind
            </Reveal>
            <Reveal
              as="p"
              delay={0.12}
              className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-gray-600"
            >
              RosterLab helps hospital departments and physician groups build
              flexible schedules that support work-life balance for attending
              physicians.
            </Reveal>
          </div>

          <Reveal
            delay={0.24}
            className="mx-auto mt-10 max-w-4xl rounded-2xl bg-white px-5 py-6 text-center sm:px-8"
          >
            <p className="font-medium text-[#1F2A5C]">
              Designed for scheduling:
            </p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {PHYSICIAN_ROLES.map((role) => (
                <li
                  key={role}
                  className="rounded-lg bg-[#F4F6FB] px-3.5 py-2 text-[15px] text-[#1F2A5C]"
                >
                  {role}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="mx-auto mt-6 flex max-w-3xl flex-col items-center gap-2 text-center">
            <p className="text-lg leading-relaxed text-gray-600">
              Whatever your specialty, we’ve got your attending physicians
              covered.
            </p>
            <Link
              href="/us/industries/healthcare-scheduling"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 focus-visible:text-blue-800"
            >
              Explore healthcare specialties
              <PiArrowRightBold
                aria-hidden="true"
                className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5"
              />
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <article
            aria-label="Case study"
            className="mx-auto grid max-w-6xl grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,5fr)]"
          >
            <div className="relative hidden overflow-hidden rounded-[1.25rem] bg-[#F4F6FB] md:rounded-[1.75rem] lg:block">
              <Image
                src="/images/industries/senior-doctor-case-study.webp"
                alt="Doctor using a tablet beside hospital windows"
                fill
                sizes="340px"
                className="object-cover object-[48%_center]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#3B7FE8] opacity-20 mix-blend-multiply"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1F2A5C]/80 via-[#1F2A5C]/15 to-transparent"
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
                  <span className="block sm:inline sm:whitespace-nowrap">
                    Attending physicians
                  </span>
                  <span
                    aria-hidden="true"
                    className="mx-3 hidden text-white/50 sm:inline"
                  >
                    |
                  </span>
                  <span className="sr-only"> | </span>
                  <span className="mt-1 block sm:mt-0 sm:inline sm:whitespace-nowrap">
                    Sydney tertiary hospital ED
                  </span>
                </p>
                <h3 className="mt-4 text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
                  <Mint>80 hours saved</Mint> on the first 13-week schedule
                </h3>
                <p className="mt-5 max-w-2xl text-white/85 leading-relaxed md:text-lg">
                  A Sydney emergency department used RosterLab to plan 24/7
                  coverage for more than 60 attending physicians, saving an
                  estimated 320 hours a year across four schedule cycles.
                </p>
                <figure className="mt-7 flex gap-4">
                  <PiQuotesFill
                    aria-hidden="true"
                    className="mt-0.5 h-9 w-9 shrink-0 rotate-180 text-[#03F9BE]"
                  />
                  <div className="border-l border-white/25 pl-5">
                    <blockquote className="text-lg italic text-white/90 leading-relaxed">
                      “It’s not just about saving hours. It&apos;s about
                      confidence in the roster, about fairness, and about giving
                      senior clinicians time back for patient care.”
                    </blockquote>
                    <figcaption className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/60 md:text-xs">
                      — Emergency physician
                    </figcaption>
                  </div>
                </figure>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Link
                    href={CASE_STUDY}
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1F2A5C] transition hover:bg-[#03F9BE] md:text-base"
                  >
                    Read the case study
                    <PiArrowRightBold
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link
                    href="/us/tools/savings-calculator"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#03F9BE] focus-visible:text-[#03F9BE] md:text-base"
                  >
                    Estimate your savings
                    <PiArrowRightBold
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </Container>
      </section>

      <section className="bg-[#F4F6FB] py-16 md:py-24">
        <Container>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-2 md:gap-y-14">
            {BENEFITS.map(({ title, description }, i) => (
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

      <section className="bg-white py-16 md:py-28">
        <Container>
          <Reveal as="h2" className={`mx-auto max-w-4xl text-center ${H2}`}>
            Built for the complexity of attending physician scheduling
          </Reveal>

          <div className="mx-auto mt-12 max-w-6xl space-y-16 md:mt-20 md:space-y-28">
            {CAPABILITIES.map((c, i) => (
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
                  {c.draftReview && (
                    <p className="mt-4 text-lg leading-relaxed text-gray-600">
                      {c.draftReview}
                    </p>
                  )}
                  <Button
                    href={c.link.href}
                    className="group mt-6 gap-2 bg-transparent px-0 py-0 text-base font-semibold text-[#1F2A5C] hover:bg-transparent hover:text-[#3B7FE8]"
                    analyticsLabel={c.link.label}
                    analyticsLocation={LOCATION}
                    analyticsProperties={{
                      cta_type: "learn_more",
                      page_name: PAGE_NAME,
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
                <Reveal
                  delay={0.12}
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm ring-1 ring-[#1F2A5C]/5 bg-[#F4F6FB] ${
                    i % 2 === 1 ? "md:order-first" : ""
                  }`}
                >
                  {c.image && (
                    <Image
                      src={c.image.src}
                      alt={c.image.alt}
                      fill
                      sizes="(min-width: 1152px) 690px, (min-width: 768px) 60vw, 100vw"
                      className="object-cover"
                    />
                  )}
                </Reveal>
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
              The whole schedule, considered together
            </Reveal>
            <Reveal
              as="p"
              delay={0.12}
              className="mt-6 text-lg text-gray-600 leading-relaxed"
            >
              One shift change can affect someone’s rest, contracted hours, or
              availability tomorrow. RosterLab’s optimization works through
              these connected requirements across the schedule, helping you find
              a workable balance without checking every combination by hand.
            </Reveal>
          </div>

          <div className="mx-auto mt-14 max-w-6xl">
            <h3 className="mb-6 text-center text-xl md:text-2xl font-semibold text-[#1F2A5C] leading-tight tracking-tight">
              Manual scheduling and RosterLab compared
            </h3>
            <RosterComparison
              rows={COMPARISON}
              labels={{
                task: "Scheduling task",
                manualHeading: "Manual scheduling",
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
            <h2 className={H2}>Saving time from your first schedule</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our implementation specialists help turn your existing rules and
              working arrangements into a schedule setup for your team. We train
              your scheduling leads, review the first generated schedule with
              you, and discuss how RosterLab fits your current systems.
            </p>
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
                Common questions about attending physician scheduling
              </p>
            </div>
            <EnterpriseFAQ items={FAQ_ITEMS} />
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
                Bring your shift patterns, staffing requirements and biggest
                scheduling challenges. We&apos;ll show you how RosterLab can
                help.
              </p>
              <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  href="/us/book-a-demo"
                  className="rounded-md bg-[#053B3D] px-7 py-3.5 text-base font-semibold text-white hover:bg-[#032A2C]"
                  analyticsLabel="Book a demo"
                  analyticsLocation={LOCATION}
                  analyticsProperties={{
                    cta_type: "demo",
                    page_name: PAGE_NAME,
                    section: "final_cta",
                  }}
                >
                  Request a demo
                </Button>
                <Button
                  href={INTERACTIVE_DEMO}
                  variant="outline"
                  className="rounded-md border-2 border-[#053B3D] px-7 py-3.5 text-base font-semibold text-[#053B3D] hover:bg-[#053B3D] hover:text-white"
                  analyticsLabel="See how it works"
                  analyticsLocation={LOCATION}
                  analyticsProperties={{
                    cta_type: "how_it_works",
                    page_name: PAGE_NAME,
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
          { name: "Home", url: "/us" },
          { name: "Industries", url: "/us/industries" },
          { name: "Healthcare", url: "/us/industries/healthcare-scheduling" },
          { name: "Attending Physician Scheduling" },
        ]}
      />
    </SiteLayout>
  );
}
