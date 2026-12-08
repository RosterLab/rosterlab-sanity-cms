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
    title: "Radiology Staff Scheduling Software | RosterLab",
    description:
      "Simplify complex radiology scheduling with RosterLab. Balance clinical sessions, subspecialty coverage and fair on-call duties around your department’s needs.",
    alternates: {
      canonical:
        "https://rosterlab.com/us/industries/healthcare/radiology-scheduling",
    },
    openGraph: {
      title: "Radiology Staff Scheduling Software | RosterLab",
      description:
        "Simplify complex radiology scheduling with RosterLab. Balance clinical sessions, subspecialty coverage and fair on-call duties around your department’s needs.",
      type: "website",
      url: "https://rosterlab.com/us/industries/healthcare/radiology-scheduling",
      images: [
        {
          url: "/images/og-images/IndustryRadiology.png",
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Radiology Staff Scheduling Software | RosterLab",
      description:
        "Simplify complex radiology scheduling with RosterLab. Balance clinical sessions, subspecialty coverage and fair on-call duties around your department’s needs.",
      images: ["/images/og-images/IndustryRadiology.png"],
    },
  },
  "/us/industries/healthcare/radiology-scheduling",
);

const LOCATION = "US Industry Page Radiology Scheduling";
const PAGE_NAME = "Radiology Scheduling";
const HOW_IT_WORKS = "how-it-works";
const CASE_STUDY =
  "/case-studies/auckland-tertiary-hospital-improves-fairness-for-on-call-roster";

/* ---------------------------------------------------------------- content */

const SPECIALTIES = [
  "Diagnostic Radiology",
  "Interventional Radiology",
  "Pediatric Radiology",
  "Breast Imaging",
];

// Benefits share the intro’s grey background.
const BENEFITS = [
  {
    title: "Automate from your first draft",
    description:
      "Generate a draft schedule using your department's staffing needs, subspecialty requirements and on-call rules.",
  },
  {
    title: "The right expertise for each assignment",
    description:
      "Assign radiologists to reading and procedure assignments based on their subspecialties. See where additional coverage is needed before publishing.",
  },
  {
    title: "Fair allocation, with time to recover",
    description:
      "Share on-call, weekend and holiday duties fairly, accounting for contracted hours, rest requirements and recovery after overnight work.",
  },
  {
    title: "More control over your schedule",
    description:
      "Radiologists can enter their availability and preferences in the staff app. Schedule writers can use that input when generating the draft.",
  },
];

const CAPABILITIES = [
  {
    title: "Coordinate clinical sessions and specialist coverage",
    description:
      "RosterLab can allocate multiple sessions within a shift, matching radiologists to subspecialty reading assignments and interventional procedures while accounting for teaching, multidisciplinary meetings and on-call commitments.",
    link: {
      label: "Explore AI scheduling",
      href: "/us/solutions/ai-staff-schedule-maker",
    },
    image: {
      src: "/images/new-product-images/skill-based-rules.webp",
      alt: "RosterLab skill-based scheduling rules for assigning staff with the required expertise",
      className: "object-contain p-4 md:p-6",
    },
    frame: "bg-[#3B7FE8]",
  },
  {
    title: "Maintain coverage when plans change",
    description:
      "If someone is away, use rescheduling to find eligible coverage for the affected sessions. Review the changes against your department's subspecialty, supervision and rest requirements before publishing.",
    link: {
      label: "Explore rescheduling",
      href: "/us/feature/staff-rescheduling",
    },
    image: {
      src: "/images/industries/nursing/re-rostering-absences.webp",
      alt: "RosterLab rescheduling controls for updating affected allocations when staff are absent",
      className: "object-contain",
    },
    frame: "bg-[#3B7FE8]",
  },
];

const COMPARISON: ComparisonRow[] = [
  {
    task: "Planning clinical sessions",
    manual:
      "Sessions allocated individually, with subspecialty requirements checked by hand.",
    rosterlab: "Sessions automatically allocated around clinical requirements.",
  },
  {
    task: "Balancing competing commitments",
    manual: "Clinical duties, teaching and staff requests reconciled manually.",
    rosterlab:
      "Clinical and staff requirements balanced across the whole schedule.",
  },
  {
    task: "Identifying gaps in clinical coverage",
    manual:
      "Coverage gaps may only become apparent once the schedule is built.",
    rosterlab: "Unmet staffing and skill requirements flagged for review.",
  },
];

const FAQ_ITEMS = [
  {
    question:
      "Can RosterLab generate schedules for individual clinical sessions?",
    answer:
      "Yes. RosterLab supports multiple sessions within a shift, with individual staffing and skill requirements for each. Plan reading assignments, interventional procedures, resident conferences, and multidisciplinary meetings alongside overnight call with attending backup.",
  },
  {
    question: "What is a radiology schedule?",
    answer:
      "A radiology staff schedule coordinates which attending radiologists and residents cover reading assignments, procedures, teaching, and on-call shifts.",
  },
  {
    question: "How does RosterLab account for radiology subspecialties?",
    answer:
      "You can specify the expertise needed for each session, such as neuroradiology, musculoskeletal imaging, cardiac imaging or interventional radiology. RosterLab matches these requirements against each radiologist's recorded skills and highlights any gaps in specialist coverage.",
  },
  {
    question:
      "How does RosterLab help us meet employment agreements and fatigue requirements?",
    answer:
      "Your department's working-hour limits, minimum rest periods and relevant employment agreement rules can be configured in RosterLab. The system applies these rules when generating the schedule and flags any unmet requirements for review before publishing.",
  },
  {
    question: "Can we use RosterLab just for our on-call schedule?",
    answer:
      "Yes. You can automate your on-call schedule while keeping your existing daytime scheduling process. Your department's eligibility, fairness and rest rules guide how duties are distributed.",
  },
  {
    question:
      "Can RosterLab accommodate part-time radiologists and non-clinical commitments?",
    answer:
      "Yes. Contracted hours, recurring working arrangements, teaching sessions and approved leave can all be included when generating the schedule. Fixed commitments are treated separately from staff preferences.",
  },
  {
    question: "Can we edit a radiology schedule after it is generated?",
    answer:
      "Yes. RosterLab’s automated schedule maker creates a draft radiology schedule you can review and edit before publishing. Once it’s ready, publish it so radiologists can see their assignments in the staff app. If plans change later, you can make manual adjustments or use rescheduling to update the affected sessions.",
  },
  {
    question: "Can RosterLab work with our existing systems?",
    answer:
      "RosterLab offers enterprise integrations and API access. We'll review your payroll, HR and reporting workflows to confirm the supported connections, export options and setup your department needs.",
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

export default function RadiologyPage() {
  return (
    <SiteLayout>
      <IndustryHero
        imageBelowCtasOnMobile
        descriptionClassName="lg:max-w-[30rem]"
        title="Complex radiology scheduling, made simple"
        description="AI radiology scheduling software that simplifies the planning of clinical sessions, subspecialty coverage and on-call duties."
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
        image={{
          src: "/images/industries/radiology.webp",
          alt: "Radiologist reviewing medical images",
          objectPosition: "center top",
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
              Schedule for subspecialty coverage
            </Reveal>
            <Reveal
              as="p"
              delay={0.12}
              className="mt-6 text-lg text-gray-600 leading-relaxed"
            >
              Schedule attending radiologists and residents together. Match
              subspecialty expertise to reading assignments and procedures, and
              plan on-call shifts around resident supervision and protected
              teaching time.
            </Reveal>
          </div>

          <Reveal
            delay={0.24}
            className="mx-auto mt-10 max-w-4xl rounded-2xl bg-white px-5 py-6 text-center sm:px-8"
          >
            <p className="font-medium text-[#1F2A5C]">
              Designed for scheduling across:
            </p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {SPECIALTIES.map((s) => (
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
                src="/images/radiology/doctor-holding-chest-x-ray.webp"
                alt="Doctor holding a chest X-ray while speaking on the phone in a hospital corridor"
                fill
                sizes="340px"
                className="object-cover object-[50%_25%]"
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
                    Radiology
                  </span>
                  <span
                    aria-hidden="true"
                    className="mx-3 hidden text-white/50 sm:inline"
                  >
                    |
                  </span>
                  <span className="sr-only"> | </span>
                  <span className="mt-1 block sm:mt-0 sm:inline sm:whitespace-nowrap">
                    Auckland Tertiary Hospital
                  </span>
                </p>
                <h3 className="mt-4 text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
                  A fairer share of on-call duties, <Mint>all year round</Mint>
                </h3>
                <p className="mt-5 max-w-2xl text-white/85 leading-relaxed md:text-lg">
                  Auckland Tertiary Hospital used RosterLab to balance overnight
                  call across 10 radiologists, avoid back-to-back calls and
                  accommodate more leave. The team planned on-call duties across
                  the year and adjusted individual schedule periods as plans
                  changed.
                </p>
                <figure className="mt-7 flex gap-4">
                  <PiQuotesFill
                    aria-hidden="true"
                    className="mt-0.5 h-9 w-9 shrink-0 rotate-180 text-[#03F9BE]"
                  />
                  <div className="border-l border-white/25 pl-5">
                    <blockquote className="text-lg italic text-white/90 leading-relaxed">
                      “I used to spend hours trying to make everything fit… now
                      I actually enjoy doing it.”
                    </blockquote>
                    <figcaption className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/60 md:text-xs">
                      Dr. Fernando, Consultant, Auckland Tertiary Hospital
                    </figcaption>
                  </div>
                </figure>
                <Link
                  href={CASE_STUDY}
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1F2A5C] transition hover:bg-[#03F9BE] md:text-base"
                >
                  Read the case study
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
            Built for the complexity of radiology scheduling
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
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm ring-1 ring-[#1F2A5C]/5 ${c.frame} ${
                    i % 2 === 1 ? "md:order-first" : ""
                  }`}
                >
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    sizes="(min-width: 1152px) 690px, (min-width: 768px) 60vw, 100vw"
                    className={c.image.className}
                  />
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
              Moving a radiologist from one reading assignment to another can
              leave a different service without specialist coverage. RosterLab
              works through these competing needs across the entire schedule,
              rather than resolving them one allocation at a time.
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
            <div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our specialists set up your department’s rules, train your
                schedule writers and review your first schedule with you. We
                discuss how RosterLab fits your existing systems. Your rules
                stay documented, so a change of schedule writer doesn’t mean
                starting again.
              </p>
              <Link
                href="/us/book-a-demo"
                className="group mt-6 inline-flex items-center gap-2 text-base font-semibold text-[#2563EB] transition hover:text-[#1F2A5C]"
              >
                Discuss your radiology setup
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
                Common questions about radiology scheduling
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
                  Book a demo
                </Button>
                <Button
                  href={CASE_STUDY}
                  variant="outline"
                  className="rounded-md border-2 border-[#053B3D] px-7 py-3.5 text-base font-semibold text-[#053B3D] hover:bg-[#053B3D] hover:text-white"
                  analyticsLabel="See case study"
                  analyticsLocation={LOCATION}
                  analyticsProperties={{
                    cta_type: "case_study",
                    page_name: PAGE_NAME,
                    section: "final_cta",
                  }}
                >
                  See case study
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
          { name: "Radiology" },
        ]}
      />
    </SiteLayout>
  );
}
