import DemoLinkStatus from "@/app/industries/healthcare/aged-care/DemoLinkStatus";
import DoctorGroupSelector from "@/app/industries/healthcare/junior-medical-officer-rostering/DoctorGroupSelector";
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
    title: "Resident Physician Scheduling Software",
    description:
      "Build fair schedules for residents and fellows around rotation changes, time off, overnight coverage, supervision, and protected teaching time.",
    alternates: {
      canonical:
        "https://rosterlab.com/us/industries/healthcare/physician-scheduling",
    },
    openGraph: {
      title: "Resident Physician Scheduling Software | RosterLab",
      description:
        "Build fair schedules for residents and fellows around rotation changes, time off, overnight coverage, supervision, and protected teaching time.",
      type: "website",
      url: "https://rosterlab.com/us/industries/healthcare/physician-scheduling",
      images: [
        {
          url: "/images/us-images/iStock-1172429075.jpg",
          width: 724,
          height: 483,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Resident Physician Scheduling Software | RosterLab",
      description:
        "Build fair schedules for residents and fellows around rotation changes, time off, overnight coverage, supervision, and protected teaching time.",
      images: ["/images/us-images/iStock-1172429075.jpg"],
    },
  },
  "/us/industries/healthcare/physician-scheduling",
);

const LOCATION = "US Industry Page Physician Scheduling";
const PAGE_NAME = "Physician Scheduling";
const HOW_IT_WORKS = "how-it-works";
const INTERACTIVE_DEMO = "/us/product-tour";
const CASE_STUDY =
  "/us/newsroom/westernaustralia-oldest-tertiary-hospital-expands-partnership-with-rosterlab";

const BENEFITS = [
  {
    title: "Simplify rotation changes",
    description:
      "Build schedules for each rotation using your program’s existing staffing rules. Adjust duty hours, clinical assignments, and supervision requirements for each resident or fellow as they move between services.",
  },
  {
    title: "Plan backup coverage and identify staffing gaps",
    description:
      "See where approved time off and vacant positions leave services short-staffed. Check which backup residents and fellows are available and qualified to cover those shifts before publishing.",
  },
  {
    title: "Balance workloads and manage fatigue",
    description:
      "Distribute nights, weekends, and call fairly among eligible residents and fellows while accounting for your program’s duty-hour limits, consecutive shifts, and required rest periods.",
  },
  {
    title: "Protect time for training",
    description:
      "Build teaching sessions, orientation, study leave, and exams into each schedule while maintaining the clinical coverage your program needs.",
  },
];

const CAPABILITIES = [
  {
    title: "Match clinical duties to the right physicians",
    image: {
      src: "/images/industries/junior-doctor/resident-scheduling.webp",
      alt: "RosterLab generating a resident schedule with rules for senior resident coverage, admissions, and intern supervision",
    },
    description:
      "RosterLab’s AI builds schedules around the experience, skills, and supervision requirements of interns, residents, and fellows.",
    detail:
      "Set minimum staffing levels by training year, pair interns with senior residents or attending physicians, and plan coverage for admissions and overnight call.",
    link: {
      label: "Explore AI scheduling",
      href: "/us/solutions/ai-staff-schedule-maker",
    },
  },
  {
    title: "Give physicians more say in their schedules",
    image: {
      src: "/images/industries/nursing/staff-preferences-v2.webp",
      alt: "Staff preferences in RosterLab on desktop and a resident requesting a shift and accepting an open shift in the mobile app",
    },
    description:
      "Residents and fellows can submit shift preferences and time-off requests through the mobile app, giving them more flexibility around study time, exams, and personal commitments.",
    detail:
      "As they rotate between services, residents and fellows can view their assigned shifts in one place, request swaps, pick up eligible open shifts, and receive schedule updates.",
    link: {
      label: "Explore the staff mobile app",
      href: "/us/solutions/staff-scheduling-mobile-app",
    },
  },
];

const COMPARISON: ComparisonRow[] = [
  {
    task: "Building a new rotation schedule",
    manual:
      "Assign shifts one physician at a time and repeatedly check coverage",
    rosterlab:
      "Generates the entire schedule based on staffing requirements, individual rules, and preferences",
  },
  {
    task: "Working with limited staff",
    manual:
      "Try different combinations to see where residents and fellows are needed most",
    rosterlab:
      "Optimizes staffing across competing duties and highlights remaining coverage gaps",
  },
  {
    task: "Managing unexpected absences",
    manual:
      "Contact potential replacements and manually rearrange affected shifts",
    rosterlab:
      "Identifies eligible replacements and proposes changes that minimize disruption",
  },
  {
    task: "Checking schedule quality",
    manual:
      "Manually review duty hours, workloads, and staffing requirements before publishing",
    rosterlab:
      "Highlights unmet staffing requirements and rule violations for review",
  },
];

const FAQ_ITEMS = [
  {
    question: "How does RosterLab handle rotation changes?",
    answer:
      "Once rotations are confirmed, set the schedule dates to match the new block and reuse your program’s scheduling rules. When previous shifts are available in the schedule history, RosterLab counts them toward limits on consecutive workdays.",
  },
  {
    question:
      "Can programs manage separate schedules for interns, residents, and fellows?",
    answer:
      'Yes. Each program can set shift patterns, staffing requirements, and scheduling rules for each group. Graduate medical education (GME) teams can review coverage across departments before publication. Residents and fellows rotating between teams can see all their assigned shifts in one place.<p class="mt-3"><a class="font-medium text-blue-700 underline underline-offset-4" href="/us/enterprise">Explore enterprise scheduling →</a></p>',
  },
  {
    question: "Can RosterLab help maintain continuity of care?",
    answer:
      "Yes. RosterLab can keep residents and fellows with the same clinical teams throughout a rotation. You can also group related duties, such as admitting patients and joining follow-up rounds, into blocks.",
  },
  {
    question: "How does RosterLab manage night shift coverage?",
    answer:
      "Set which residents and fellows can work nights and when they need supervision. For example, you can require a senior resident to work alongside interns overnight.",
  },
  {
    question: "How does RosterLab handle planned absences and open shifts?",
    answer:
      "If gaps remain after backup coverage is assigned, program coordinators can offer open shifts to eligible residents and fellows.",
  },
  {
    question:
      "How can I find coverage when a resident or fellow calls in sick?",
    answer:
      'RosterLab identifies who can cover the shift based on training level, skills, and duty-hour limits. You can review the proposed changes before republishing the schedule to minimize disruption to other physicians’ shifts.<p class="mt-3"><a class="font-medium text-blue-700 underline underline-offset-4" href="/us/feature/staff-rescheduling">See how rescheduling works →</a></p>',
  },
  {
    question: "Can we apply ACGME duty-hour requirements?",
    answer:
      "Yes. Our implementation team helps you set up scheduling rules for your program’s duty-hour limits, required rest periods, and supervision needs, including applicable ACGME requirements.",
  },
  {
    question: "How does RosterLab account for training requirements?",
    answer:
      "Programs can reserve time for specialty training, such as operating room sessions and continuity clinics, while planning inpatient coverage and call.",
  },
];

const H2 =
  "text-balance text-3xl md:text-[2.75rem] font-semibold text-[#1F2A5C] leading-tight tracking-tight";

export default function PhysicianSchedulingPage() {
  return (
    <SiteLayout>
      <IndustryHero
        imageBelowCtasOnMobile
        descriptionClassName="text-balance lg:max-w-[30.5rem] xl:text-pretty"
        title={
          <span className="block text-balance lg:max-xl:text-4xl xl:max-w-[34rem]">
            Simplify resident and fellow scheduling every rotation
          </span>
        }
        description="Generate fair schedules for residents and fellows each rotation, taking approved time off, clinical supervision, training, and duty-hour limits into account."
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
          src: "/images/industries/junior-doctor.webp",
          alt: "Physicians in training",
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
          <div className="mx-auto max-w-2xl text-center">
            <Reveal as="h2" className={H2}>
              Build schedules around each team’s needs
            </Reveal>
            <Reveal
              as="p"
              delay={0.12}
              className="mt-6 text-balance text-lg leading-relaxed text-gray-600"
            >
              Graduate medical education teams can review coverage across
              departments while each program manages its own schedule.
            </Reveal>
          </div>

          <DoctorGroupSelector isUS />
          <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-2 text-center">
            <Link
              href="/us/industries/healthcare-scheduling"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 focus-visible:text-blue-800"
            >
              Explore all healthcare specialties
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
                src="/images/industries/junior-doctor-case-study.webp"
                alt="Doctors in blue scrubs walking together in a hospital corridor"
                fill
                unoptimized
                loading="eager"
                className="object-cover object-[87%_center] xl:object-[92%_center]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#3B7FE8] opacity-10 mix-blend-multiply"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1F2A5C]/45 via-[#1F2A5C]/10 to-transparent"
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
              <div className="relative">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80 md:text-xs">
                  Rollout across 10 departments
                </p>
                <h3 className="mt-4 text-balance text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
                  More autonomy for a workforce of 300+ physicians in training
                </h3>
                <p className="mt-5 text-white/85 leading-relaxed md:text-lg">
                  Following a successful first year in intensive care and acute
                  medicine, RosterLab expanded across eight additional
                  departments in Western Australia to improve physician
                  well-being and reduce the time clinicians spend building
                  schedules.
                </p>
                <figure className="mt-7 flex gap-2 sm:gap-4">
                  <PiQuotesFill
                    aria-hidden="true"
                    className="mt-0.5 h-6 w-6 shrink-0 rotate-180 text-[#03F9BE] sm:h-9 sm:w-9"
                  />
                  <div className="border-l border-white/25 pl-3 sm:pl-5">
                    <blockquote className="text-lg italic text-white/90 leading-relaxed">
                      “By improving transparency, enabling preferences, and
                      simplifying processes such as shift swaps, we are
                      supporting both wellbeing and a more positive training
                      experience.”
                    </blockquote>
                    <figcaption className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/60 md:text-xs">
                      Natalie, Deputy Director of Medical Services, Western
                      Australia Health
                    </figcaption>
                  </div>
                </figure>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Link
                    href={CASE_STUDY}
                    className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1F2A5C] transition hover:bg-[#03F9BE] md:text-base"
                  >
                    Read the story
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
            Built for the complexity of physician scheduling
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
                  <p className="mt-4 text-lg leading-relaxed text-gray-600">
                    {c.detail}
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
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm ring-1 ring-[#1F2A5C]/5 bg-[#F4F6FB] ${
                    i % 2 === 1 ? "md:order-first" : ""
                  }`}
                >
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    sizes="(min-width: 1152px) 690px, (min-width: 768px) 60vw, 100vw"
                    className="object-cover"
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
              Filling one shift can create a shortage elsewhere. RosterLab’s AI
              evaluates competing staffing needs across the entire schedule,
              helping you make better use of available residents and fellows
              while minimizing disruption.
            </Reveal>
          </div>

          <div className="mx-auto mt-14 max-w-6xl">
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
                Our implementation specialists help turn your existing rules and
                working arrangements into a scheduling setup for your team. We
                train your schedulers, review the first generated schedule with
                you and discuss how RosterLab fits your current systems.
              </p>
              <Link
                href="/us/book-a-demo"
                prefetch
                className="group mt-6 inline-flex items-center gap-2 text-base font-semibold text-[#2563EB] transition hover:text-[#1F2A5C]"
              >
                Discuss your scheduling setup
                <PiArrowRightBold
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
                <DemoLinkStatus />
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
              <h2 className={H2}>Frequently asked questions</h2>
              <p className="mt-4 max-w-sm text-lg text-gray-600 leading-relaxed">
                Common questions about scheduling residents and fellows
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
                Bring your shift patterns, staffing requirements, and biggest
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
                    cta_type: "learn_more",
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
          { name: "Resident and Fellow Scheduling" },
        ]}
      />
    </SiteLayout>
  );
}
