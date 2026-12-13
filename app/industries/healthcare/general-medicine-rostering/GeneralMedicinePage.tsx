import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import IndustryHero from "@/components/sections/IndustryHero";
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

const HOW_IT_WORKS = "how-it-works";
const CASE_STUDY =
  "/us/newsroom/hospital-in-perth-partners-with-rosterlab-for-smarter-schedules";

/* ---------------------------------------------------------------- content */

const SERVICES = [
  "General Medical Wards",
  "Acute Medical and Assessment Units",
  "General Medicine Outpatient Clinics",
];

const getBenefits = (isUS: boolean) => [
  {
    title: "Give clinicians time back",
    description: isUS
      ? "Preparing the schedule shouldn’t take hours away from clinical work. RosterLab automates schedule generation, reducing the administrative burden on your team."
      : "Preparing the roster shouldn’t take hours away from clinical work. RosterLab automates roster generation, reducing the administrative burden on your team.",
  },
  {
    title: "Support continuity of care",
    description:
      "Keep doctors working in familiar medical teams so they can follow their patients’ progress and maintain continuity between handovers.",
  },
  {
    title: isUS
      ? "The right clinical coverage, day and night"
      : "The right clinical cover, day and night",
    description: isUS
      ? "Plan for the right skill mix and level of senior supervision across inpatient rounds, admitting shifts and overnight coverage."
      : "Plan for the right skill mix and level of senior supervision across ward rounds, admitting shifts and overnight cover.",
  },
  {
    title: "Fairer workloads across the team",
    description:
      "Distribute long days, nights, weekends and on-call shifts fairly, with adequate rest built into doctors’ working patterns.",
  },
];

const getCapabilities = (isUS: boolean) => [
  {
    title: "Generate rosters around your team structure",
    description: isUS
      ? "Whether your doctors work in dedicated inpatient teams or rotate through admitting duties, RosterLab’s AI accounts for team allocations, physician roles, shift patterns and individual work arrangements when generating the schedule."
      : "Whether your doctors work in dedicated ward teams or rotate through admitting duties, RosterLab’s AI accounts for team allocations, medical grades, shift patterns and individual working arrangements when generating the roster.",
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
      ? "When a doctor calls in sick or takes unexpected time off, RosterLab can reoptimize the affected part of the schedule, accounting for clinical coverage and rest requirements while keeping other assignments in place."
      : "When a doctor calls in sick or takes unexpected leave, RosterLab can re-optimise the affected part of the roster, accounting for clinical cover and rest requirements while keeping other assignments in place.",
    link: {
      label: isUS ? "Explore rescheduling" : "Explore re-rostering",
      href: "/feature/re-rostering",
    },
  },
];

const getComparison = (isUS: boolean): ComparisonRow[] => [
  {
    task: "Creating allocations",
    manual: isUS
      ? "Schedulers fill shifts one by one and check each rule by hand."
      : "Roster writers fill shifts one by one and check each rule by hand.",
    rosterlab:
      "AI allocates shifts around staffing needs, rules and staff requests.",
  },
  {
    task: "Balancing competing requirements",
    manual: isUS
      ? "Schedulers weigh competing requirements one decision at a time."
      : "Roster writers weigh competing requirements one decision at a time.",
    rosterlab: isUS
      ? "Team continuity, clinical coverage and staff preferences are balanced across the entire schedule."
      : "Team continuity, clinical cover and staff preferences are balanced across the entire roster.",
  },
  {
    task: isUS ? "Schedule compliance" : "Roster compliance",
    manual: isUS
      ? "Rest requirements and work rules can be overlooked."
      : "Rest requirements and employment agreement rules can be overlooked.",
    rosterlab: isUS
      ? "RosterLab applies configured rules automatically during schedule generation."
      : "RosterLab applies configured rules automatically during roster generation.",
  },
];

const getFaqItems = (demoPath: string, isUS: boolean) => [
  {
    question: isUS
      ? "Can RosterLab accommodate attending physicians who work across General Medicine and other specialties?"
      : "Can RosterLab accommodate consultants who work across General Medicine and other specialties?",
    answer: isUS
      ? "RosterLab takes attending physicians’ availability, regular clinics and other fixed clinical commitments into account when generating the schedule. It can then allocate inpatient coverage and on-call duties around these commitments, helping prevent scheduling conflicts."
      : "RosterLab takes consultants’ availability, regular clinics and other fixed clinical commitments into account when generating the roster. It can then allocate ward cover and on-call duties around these commitments, helping prevent scheduling conflicts.",
  },
  {
    question: isUS
      ? "How does RosterLab handle scheduling for interns and residents?"
      : "How does RosterLab handle rostering for interns, RMOs and registrars?",
    answer: isUS
      ? "Scheduling requirements can vary by role and level of training. RosterLab accounts for shift eligibility, senior supervision and duty-hour limits when generating the schedule and flags any requirements it can’t meet."
      : "Rostering requirements can vary by role and level of training. RosterLab accounts for shift eligibility, senior supervision and working-hour limits when generating the roster and flags any requirements it can’t meet.",
  },
  {
    question: isUS
      ? "Can RosterLab schedule physicians in consistent medical teams?"
      : "Can RosterLab roster doctors in consistent medical teams?",
    answer: isUS
      ? "Yes. You can schedule physicians in dedicated inpatient teams or across defined blocks of consecutive days. This helps maintain continuity of care while accommodating time off and other clinical commitments."
      : "Yes. You can roster doctors in dedicated ward teams or across defined blocks of consecutive days. This helps maintain continuity of care while accommodating days off, leave and other clinical commitments.",
  },
  {
    question: isUS
      ? "Can RosterLab account for time off and training requirements?"
      : "Can RosterLab account for leave and training requirements?",
    answer: isUS
      ? "Yes. You can set approved time off and scheduled training or teaching sessions separately from staff preferences. RosterLab then accounts for these commitments when it generates the schedule."
      : "Yes. You can set approved leave and scheduled training or teaching sessions separately from staff preferences. RosterLab then accounts for these commitments when it generates the roster.",
  },
  {
    question: "What if we don’t have enough staff to cover a shift?",
    answer: isUS
      ? "RosterLab highlights shifts where it can’t meet staffing or skill requirements, so you can see where you need additional coverage."
      : "RosterLab highlights shifts where it can’t meet staffing or skill requirements, so you can see where you need additional cover.",
  },
  {
    question: isUS
      ? "Can we make manual changes to an AI-generated schedule?"
      : "Can we make manual changes to an AI-generated roster?",
    answer:
      "Yes. Your team has the final say over every allocation. You can make manual adjustments and see where those changes conflict with your configured rules.",
  },
  {
    question: "Can we keep our existing payroll and workforce systems?",
    answer: `RosterLab offers enterprise integrations and API access. We’ll review your payroll, HR and reporting workflows with you to confirm the supported connections, export options and setup your team needs. <a href="${demoPath}" class="font-medium text-blue-700 underline">Discuss your systems with our team</a>.`,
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
  const location = isUS
    ? "US Industry Page General Medicine Scheduling"
    : "Industry Page General Medicine Rostering";
  const pageName = isUS
    ? "General Medicine Scheduling"
    : "General Medicine Rostering";

  return (
    <SiteLayout>
      <IndustryHero
        imageBelowCtasOnMobile
        descriptionClassName="text-pretty lg:max-w-[34rem]"
        title={
          <span className="block text-balance">
            {isUS ? "Build schedules that keep" : "Build rosters that keep"}{" "}
            <br className="hidden xl:block" />
            your department covered
          </span>
        }
        description={
          isUS
            ? "AI scheduling software for General Medicine departments. Coordinate inpatient and acute medical teams, distribute shifts fairly and spend less time building schedules."
            : "AI rostering software for General Medicine departments. Coordinate inpatient and acute medical teams, distribute shifts fairly and reduce roster admin."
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
          href: marketPath("/staff-rostering-interactive-demo"),
          label: "Take a tour",
          analyticsProperties: {
            cta_type: "product_tour",
            page_name: pageName,
            section: "hero",
          },
        }}
        image={{
          src: "/images/industries/general-medicine-hero.webp",
          alt: "A doctor speaking with a patient in a hospital bed",
          extendLeft: true,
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
              Caring for today&apos;s patients.
              <br />
              Planning for tomorrow&apos;s admissions.
            </Reveal>
            <Reveal
              as="p"
              delay={0.12}
              className="mt-6 text-lg text-gray-600 leading-relaxed"
            >
              {isUS
                ? "RosterLab helps you build General Medicine schedules that support continuity on inpatient units while maintaining coverage for acute admissions and after-hours care."
                : "RosterLab helps you build general medicine rosters that support continuity on the wards while maintaining coverage for acute admissions and after-hours care."}
            </Reveal>
          </div>

          <Reveal
            delay={0.24}
            className="mx-auto mt-10 max-w-4xl rounded-2xl bg-white px-5 py-6 text-center sm:px-8"
          >
            <p className="font-medium text-[#1F2A5C]">
              {isUS
                ? "Designed for scheduling across:"
                : "Designed for rostering across:"}
            </p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {SERVICES.map((s) => (
                <li
                  key={s}
                  className="rounded-lg bg-[#F4F6FB] px-3.5 py-2 text-[15px] text-[#1F2A5C]"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <article className="mx-auto grid max-w-6xl grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,5fr)]">
            <div className="relative hidden overflow-hidden rounded-[1.25rem] bg-[#F4F6FB] md:rounded-[1.75rem] lg:block">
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
                  <span className="block sm:inline sm:whitespace-nowrap">
                    Acute Medical Unit
                  </span>
                  <span
                    aria-hidden="true"
                    className="mx-3 hidden text-white/50 sm:inline"
                  >
                    |
                  </span>
                  <span className="sr-only"> | </span>
                  <span className="mt-1 block sm:mt-0 sm:inline sm:whitespace-nowrap">
                    Western Australian Tertiary Hospital
                  </span>
                </p>
                <h3 className="mt-4 text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
                  {isUS
                    ? "A 13-week medical schedule"
                    : "A 13-week medical roster"}{" "}
                  <Mint>in under 30 minutes</Mint>
                </h3>
                <p className="mt-5 text-pretty text-white/85 leading-relaxed md:text-lg lg:-mr-12">
                  {isUS
                    ? "Western Australia's oldest tertiary hospital introduced RosterLab to automate scheduling for its Acute Medical Unit, replacing hours of manual planning with AI that accommodates complex shift patterns and team hierarchies."
                    : "Western Australia's oldest tertiary hospital introduced RosterLab to automate its Acute Medical Unit rosters, replacing hours of manual planning with AI that accommodates complex shift patterns and team hierarchies."}
                </p>
                <Link
                  href={CASE_STUDY}
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1F2A5C] transition hover:bg-[#03F9BE] md:text-base"
                >
                  Read the story
                  <PiArrowRightBold
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </article>
        </Container>
      </section>

      <section className="bg-[#F4F6FB] py-16 md:py-24">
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

      <section className="bg-white py-16 md:py-28">
        <Container>
          <Reveal as="h2" className={`mx-auto max-w-4xl text-center ${H2}`}>
            {isUS
              ? "Built for the complexity of General Medicine scheduling"
              : "Built for the complexity of General Medicine rostering"}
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
                  aria-hidden="true"
                  className={`aspect-[4/3] rounded-2xl bg-[#F4F6FB] ring-1 ring-[#1F2A5C]/5 ${
                    i % 2 === 1 ? "md:order-first" : ""
                  }`}
                />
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
                ? "Assigning a doctor to one shift can affect their contracted hours, rest requirements and other clinical commitments. RosterLab works through those dependencies across the entire schedule, making it easier to resolve competing requirements."
                : "Assigning a doctor to one shift can affect their contracted hours, rest requirements and other clinical commitments. RosterLab works through those dependencies across the entire roster, making it easier to resolve competing requirements."}
            </Reveal>
          </div>

          <div className="mx-auto mt-14 max-w-6xl">
            <h3 className="mb-6 text-center text-xl md:text-2xl font-semibold text-[#1F2A5C] leading-tight tracking-tight">
              {isUS
                ? "Manual scheduling and RosterLab compared"
                : "Manual rostering and RosterLab compared"}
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
                  ? "Common questions about scheduling for General Medicine departments"
                  : "Common questions about rostering for General Medicine departments"}
              </p>
            </div>
            <EnterpriseFAQ items={getFaqItems(demoPath, isUS)} />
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
                  ? "Bring your existing schedule and the requirements that make it difficult to build. We'll show you how RosterLab can help you plan it."
                  : "Bring your existing roster and the requirements that make it difficult to build. We'll show you how RosterLab can help you plan it."}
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
