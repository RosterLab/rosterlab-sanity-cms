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
import { PiArrowRightBold } from "react-icons/pi";

// Keep this expression self-contained for the US SEO metadata tests.
export const metadata = withHreflang(
  {
    title: "Senior Care Scheduling Software | RosterLab",
    description:
      "Simplify senior care scheduling with RosterLab’s AI-powered software. Optimize staffing, manage workforce costs and support continuity of care.",
    alternates: {
      canonical:
        "https://rosterlab.com/us/industries/healthcare/senior-care-scheduling",
    },
    openGraph: {
      title: "Senior Care Scheduling Software | RosterLab",
      description:
        "Simplify senior care scheduling with RosterLab’s AI-powered software. Optimize staffing, manage workforce costs and support continuity of care.",
      type: "website",
      url: "https://rosterlab.com/us/industries/healthcare/senior-care-scheduling",
      images: [
        {
          url: "/images/og-images/IndustryAgedCare.png",
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Senior Care Scheduling Software | RosterLab",
      description:
        "Simplify senior care scheduling with RosterLab’s AI-powered software. Optimize staffing, manage workforce costs and support continuity of care.",
      images: ["/images/og-images/IndustryAgedCare.png"],
    },
  },
  "/us/industries/healthcare/senior-care-scheduling",
);

const LOCATION = "US Industry Page Senior Care Scheduling";
const PAGE_NAME = "Senior Care Scheduling";

const CARE_SETTINGS = [
  "Skilled nursing",
  "Memory care",
  "Long-term care",
  "Residential respite care",
];

const BENEFITS = [
  {
    title: "The right mix of staff, around the clock",
    description:
      "Maintain the right balance of nurses, nursing assistants and support staff across shifts, with any gaps in coverage or skill mix highlighted before publishing.",
  },
  {
    title: "Make better use of your staffing hours",
    description:
      "Build schedules around contracted hours and staff availability to help reduce avoidable overtime and reliance on agency coverage.",
  },
  {
    title: "Give staff more say in when they work",
    description:
      "Accommodate different working arrangements and staff preferences while distributing nights, weekends and holidays fairly across the team.",
  },
  {
    title: "Support continuity of care",
    description:
      "Build schedules that support consistent care teams, so residents can receive care from familiar staff who know their routines and needs.",
  },
];

const CAPABILITIES = [
  {
    title: "Coordinate staffing across different care needs",
    description:
      "RosterLab lets you define the staffing levels, nursing coverage and competencies needed across different shifts and care areas, while accounting for a mix of full-time, part-time and per diem staff.",
    link: {
      label: "Explore scheduling rules",
      href: "/us/feature/rules-engine",
    },
  },
  {
    title: "Make it easier to manage shift changes",
    description:
      "Publish the schedule to the RosterLab app so staff can see their shifts and request swaps. When someone calls out, offer the open shift to eligible staff and see who picks it up or where coverage is still needed.",
    link: {
      label: "Explore open shifts",
      href: "/us/feature/open-shifts",
    },
  },
];

const COMPARISON: ComparisonRow[] = [
  {
    task: "Assigning staff to shifts",
    manual:
      "Shifts filled individually, with nursing coverage and skill requirements checked by hand.",
    rosterlab:
      "AI assigns staff based on each shift’s care and staffing requirements.",
  },
  {
    task: "Balancing connected needs",
    manual:
      "Contracted hours, staff availability and rest periods reviewed one shift at a time.",
    rosterlab:
      "Employment rules and staff preferences balanced across the entire schedule.",
  },
  {
    task: "Finding coverage",
    manual:
      "Staff contacted individually to find someone available and suitably qualified.",
    rosterlab:
      "Suitable coverage identified automatically, taking availability, skills and rest into account.",
  },
];

const FAQ_ITEMS = [
  {
    question:
      "Can we schedule registered nurses and nursing assistants together?",
    answer:
      "Yes. You can define different staff roles, qualifications and staffing requirements within the same schedule. RosterLab uses these requirements to assign eligible staff to shifts.",
  },
  {
    question:
      "Can RosterLab accommodate full-time, part-time, per diem, and agency staff?",
    answer:
      "RosterLab can account for different employment arrangements, contracted hours and staff availability within the same schedule, giving you greater flexibility in how you assign shifts across your team.",
  },
  {
    question: "Can RosterLab help us plan staffing around resident care needs?",
    answer:
      "Staffing levels, shift lengths and skill requirements can be configured around the needs of residents in different care areas. Our team can discuss your requirements and the available reporting options during setup.",
  },
  {
    question:
      "How does RosterLab account for labor rules and employment agreements?",
    answer:
      "Working-hour limits, minimum rest periods, contracted hours and relevant employment rules can be configured in RosterLab. Unmet schedule requirements are highlighted for review, helping managers identify potential issues before publishing.",
  },
  {
    question: "What happens when a staff member calls out?",
    answer:
      'RosterLab\'s rescheduling feature helps you find suitable coverage while minimizing changes to the rest of the schedule. You can also offer vacant shifts to eligible staff through the <a class="underline" href="/us/solutions/staff-scheduling-mobile-app">RosterLab mobile app</a>.',
  },
  {
    question: "Can staff request leave and submit shift preferences?",
    answer:
      'Yes. Staff can submit leave requests, update their availability and indicate their preferred shifts through the <a class="underline" href="/us/solutions/staff-scheduling-mobile-app">RosterLab mobile app</a>. Approved leave and staff preferences are taken into account when generating the schedule.',
  },
  {
    question: "Can we track hours worked and approve timesheets in RosterLab?",
    answer:
      'Yes. Use your published schedule to track time and attendance. Record the hours staff actually worked, including changes to start times, end times, and breaks. Managers can review and approve <a class="underline" href="https://help.rosterlab.com/en/articles/11925748-timesheets">timesheets</a> and export approved entries as a CSV file for payroll.',
  },
  {
    question:
      "Can RosterLab work with our existing payroll and workforce systems?",
    answer:
      "RosterLab offers enterprise integrations and API access. We'll review your existing systems and confirm the supported connections, export options and setup your organization needs.",
  },
];

const H2 =
  "text-balance text-3xl md:text-[2.75rem] font-semibold text-[#1F2A5C] leading-tight tracking-tight";

function RosterPattern({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 420"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="22"
    >
      <rect x="11" y="11" width="278" height="98" rx="49" />
      <rect x="11" y="161" width="178" height="98" rx="49" />
      <circle cx="60" cy="360" r="49" />
    </svg>
  );
}

export default function SeniorCarePage() {
  return (
    <SiteLayout>
      <IndustryHero
        imageBelowCtasOnMobile
        descriptionClassName="lg:max-w-[30rem]"
        title={
          <span className="block text-balance">
            <span className="whitespace-nowrap">Senior Care</span> Scheduling
            Software
          </span>
        }
        description="Build staff schedules for nursing homes, skilled nursing facilities, and memory care communities. Plan shift coverage, balance the mix of nurses and nursing assistants, and fill open shifts when someone calls out."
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
          src: "/images/industries/aged-care.webp",
          alt: "Care worker with a senior care resident",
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
              More time for the residents in your care
            </Reveal>
            <Reveal
              as="p"
              delay={0.12}
              className="mt-6 text-lg text-gray-600 leading-relaxed"
            >
              Your time is better spent caring for residents and supporting your
              team, not wrestling with next week’s schedule. Let RosterLab
              handle the scheduling, so you can focus on what matters most.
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
              {CARE_SETTINGS.map((setting) => (
                <li
                  key={setting}
                  className="rounded-lg bg-[#F4F6FB] px-3.5 py-2 text-[15px] text-[#1F2A5C]"
                >
                  {setting}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,5fr)]">
            <div
              aria-hidden="true"
              className="hidden rounded-[1.25rem] bg-[#F4F6FB] ring-1 ring-inset ring-[#1F2A5C]/10 md:rounded-[1.75rem] lg:block"
            />

            <div className="relative overflow-hidden rounded-[1.25rem] bg-[#1F2A5C] p-6 text-white sm:p-9 md:rounded-[1.75rem] md:p-12 lg:p-8 xl:p-12">
              <RosterPattern className="pointer-events-none absolute right-0 top-1/2 h-[115%] w-auto translate-x-[69%] -translate-y-1/2 text-[#2A3F8F]/70" />
              <div className="relative xl:pr-8">
                <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                  See a <span className="whitespace-nowrap">senior care</span>{" "}
                  schedule come together{" "}
                  <span className="whitespace-nowrap">in minutes</span>
                </h2>
                <p className="mt-5 max-w-2xl text-white/85 leading-relaxed md:text-lg">
                  See how RosterLab&apos;s AI brings your staffing requirements,
                  employment rules and staff requests together in a complete
                  schedule, ready for your review.
                </p>
                <Link
                  href="/us/solutions/ai-staff-schedule-maker"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1F2A5C] transition hover:bg-[#03F9BE] md:text-base"
                >
                  See how it works
                  <PiArrowRightBold
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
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
            Built around the daily demands of senior care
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
                  className={`aspect-[4/3] rounded-2xl bg-[#3B7FE8] shadow-sm ring-1 ring-[#1F2A5C]/5 ${
                    i % 2 === 1 ? "md:order-first" : ""
                  }`}
                ></Reveal>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-[#F4F6FB] pt-16 pb-20 md:pt-24 md:pb-28">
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
              One shift change can affect someone’s rest, contracted hours or
              availability later in the week. RosterLab works through these
              connected requirements across the entire schedule, helping you
              find a workable balance without checking every combination by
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
            <h2 className={H2}>Saving time from your very first schedule</h2>
            <div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our specialists set up your unit’s rules, train your staff
                schedulers, and review your first schedule with you. We discuss
                how RosterLab fits your existing systems. Your rules stay
                documented so the next person who builds the schedule can pick
                up where you left off.
              </p>
              <Link
                href="/us/book-a-demo"
                className="group mt-6 inline-flex items-center gap-2 text-base font-semibold text-[#2563EB] transition hover:text-[#1F2A5C]"
              >
                Discuss your senior care setup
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
                Common questions about senior care scheduling with RosterLab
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
                  href="/us/solutions/ai-staff-schedule-maker"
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
          { name: "Senior Care" },
        ]}
      />
    </SiteLayout>
  );
}
