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
      "Build resident and fellow schedules around clinical coverage, supervision, teaching, and duty-hour requirements.",
    alternates: {
      canonical:
        "https://rosterlab.com/us/industries/healthcare/physician-scheduling",
    },
    openGraph: {
      title: "Resident Physician Scheduling Software | RosterLab",
      description:
        "Build resident and fellow schedules around clinical coverage, supervision, teaching, and duty-hour requirements.",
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
        "Build resident and fellow schedules around clinical coverage, supervision, teaching, and duty-hour requirements.",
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

const ROLES = ["Interns", "Residents", "Chief residents", "Fellows"];
const BENEFITS = [
  {
    title: "Draft the entire schedule in minutes",
    description:
      "Spend less time building schedules for each rotation. RosterLab generates a complete draft in minutes, ready for your team to review.",
  },
  {
    title: "Support safer working patterns",
    description:
      "Automatically apply duty-hour limits and rest requirements, including recovery after night shifts, to help manage fatigue and meet program requirements.",
  },
  {
    title: "Make room for life outside work",
    description:
      "Distribute nights, weekends, and holidays fairly across the team, accounting for each physician’s contracted hours and approved leave.",
  },
  {
    title: "Protect time for training and exams",
    description:
      "Schedule teaching sessions, study time, and exam dates for residents and fellows while maintaining clinical coverage across shifts.",
  },
];
const CAPABILITIES = [
  {
    title: "Balance skill mix and supervision across shifts",
    description:
      "RosterLab generates schedules around your staffing requirements, ensuring residents and fellows have appropriate supervision and each shift has the right mix of skills and experience.",
    detail:
      "Your scheduling rules carry forward from one rotation to the next, making it easier to plan for each new cohort.",
    link: {
      label: "Explore AI scheduling",
      href: "/us/solutions/ai-staff-schedule-maker",
    },
  },
  {
    title: "Manage staff requests in one place",
    description:
      "Residents and fellows can submit shift preferences and leave requests directly through the mobile app. RosterLab weighs these requests against coverage needs and program requirements.",
    detail:
      "Manage leave approvals, shift swaps, and open shifts in one place—without the email back-and-forth.",
    link: {
      label: "Explore the staff mobile app",
      href: "/us/solutions/staff-scheduling-mobile-app",
    },
  },
];
const COMPARISON: ComparisonRow[] = [
  {
    task: "Duty-hour and rest checks",
    manual: "Time-consuming checks with the risk of missed violations",
    rosterlab: "Duty-hour limits and rest rules applied automatically",
  },
  {
    task: "Balancing training and clinical duties",
    manual: "Making time for training can leave gaps in clinical coverage",
    rosterlab:
      "Training and coverage requirements built into the schedule from the outset",
  },
  {
    task: "Handling absences",
    manual: "Covering one absence can disrupt several other assignments",
    rosterlab: "Affected shifts reoptimized with minimal disruption",
  },
];

const FAQ_ITEMS = [
  {
    question: "How do we set up schedules for each new rotation?",
    answer:
      "You can set scheduling periods to match your department’s rotation dates. RosterLab automatically applies the relevant rules to incoming residents and fellows based on their role and contracted hours, so you don’t have to configure them individually each rotation.",
  },
  {
    question:
      "Can we schedule residents and fellows across multiple departments?",
    answer:
      'Yes. RosterLab accounts for each specialty’s shift patterns and staffing requirements. Workforce managers can view schedules across the hospital while each department manages its own schedule.<p class="mt-3"><a class="font-medium text-blue-700 underline underline-offset-4" href="/us/enterprise">Explore enterprise scheduling →</a></p>',
  },
  {
    question: "How can we plan around training and exams?",
    answer:
      "Residents and fellows can request time off for training sessions and exams through the mobile app. RosterLab can accommodate consecutive days off around exam dates and balances the rest of the schedule to ensure educational requirements are met while maintaining departmental coverage.",
  },
  {
    question: "Can we apply ACGME duty-hour requirements?",
    answer:
      "Yes. Our implementation team helps you set up scheduling rules for your program’s duty-hour limits, required rest periods, and supervision needs, including applicable ACGME requirements.",
  },
  {
    question: "What happens when a resident or fellow calls in sick?",
    answer:
      'If a physician calls in sick or their availability changes, RosterLab can <a class="font-medium text-blue-700 underline underline-offset-4" href="/us/feature/staff-rescheduling">reschedule</a> the affected part of the schedule while keeping other assignments in place. Your team can review the proposed changes, make any necessary adjustments and republish the schedule.',
  },
  {
    question: "Can RosterLab integrate with our payroll and HR systems?",
    answer:
      "RosterLab offers enterprise integrations and API access. Our team reviews your existing payroll, HR, and workforce management systems to determine the appropriate integration and export options for your organization.",
  },
  {
    question: "How can scheduling help us retain residents and fellows?",
    answer:
      "Fair and predictable schedules can make a meaningful difference to physicians’ well-being and job satisfaction. With RosterLab, hospitals can better accommodate part-time work and personal commitments while planning for clinical coverage. This helps create a working environment where residents and fellows want to stay.",
  },
];
const H2 =
  "text-balance text-3xl md:text-[2.75rem] font-semibold text-[#1F2A5C] leading-tight tracking-tight";

export default function PhysicianSchedulingPage() {
  return (
    <SiteLayout>
      <IndustryHero
        imageBelowCtasOnMobile
        descriptionClassName="w-full text-pretty lg:max-w-full lg:text-balance"
        title={
          <span className="block text-balance lg:max-xl:text-4xl">
            Stress-free scheduling for residents and fellows
          </span>
        }
        description="Simplify physician scheduling with AI that handles complex shift patterns, clinical coverage, and duty-hour limits."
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
              Build schedules that help physicians thrive
            </Reveal>
            <Reveal
              as="p"
              delay={0.12}
              className="mx-auto mt-6 max-w-[33rem] text-pretty text-lg leading-relaxed text-gray-600 sm:text-balance"
            >
              RosterLab creates fairer, safer schedules that support the
              well-being and training needs of your physicians.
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
              {ROLES.map((role) => (
                <li
                  key={role}
                  className="rounded-lg bg-[#F4F6FB] px-3.5 py-2 text-[15px] text-[#1F2A5C]"
                >
                  {role}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-2 text-center">
            <p className="text-lg leading-relaxed text-gray-600">
              Whatever your specialty, we’ve got your team covered.
            </p>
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
                <h3 className="mt-4 text-balance text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
                  Supporting junior doctor well-being and training
                </h3>
                <p className="mt-5 text-white/85 leading-relaxed md:text-lg">
                  Western Australia&apos;s oldest tertiary hospital introduced
                  RosterLab to automate scheduling for physicians in training in
                  its Acute Medical Unit, later expanding its use to eight more
                  departments.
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
                      supporting both junior doctor wellbeing and a more
                      positive training experience.”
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
                <p className="mt-3 max-w-[31rem] text-base text-gray-600 leading-relaxed">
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
                  <div aria-hidden="true" />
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
              One shift change can affect another physician’s rest, contracted
              hours or availability tomorrow. RosterLab’s optimization works
              through these connected requirements across the schedule, helping
              you find a workable balance without checking every combination by
              hand.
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
              working arrangements into a scheduling setup for your team. We
              train your schedulers, review the first generated schedule with
              you and discuss how RosterLab fits your current systems.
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
          { name: "Resident and Fellow Scheduling" },
        ]}
      />
    </SiteLayout>
  );
}
