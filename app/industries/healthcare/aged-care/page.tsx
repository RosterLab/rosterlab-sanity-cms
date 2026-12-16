import Image from "next/image";
import Link from "next/link";
import DemoLinkStatus from "./DemoLinkStatus";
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

const TITLE = "Aged Care Rostering Software | RosterLab";
const DESCRIPTION =
  "Simplify aged care rostering with RosterLab’s AI-powered software. Optimise staffing, manage workforce costs and support continuity of care.";
const PATH = "/industries/healthcare/aged-care";
const OG_IMAGE = "/images/og-images/IndustryAgedCare.png";

export const metadata = withHreflang(
  {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: `https://rosterlab.com${PATH}` },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      type: "website",
      url: `https://rosterlab.com${PATH}`,
      images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: [OG_IMAGE],
    },
  },
  PATH,
);

const LOCATION = "Industry Page Aged Care Rostering";
const PAGE_NAME = "Aged Care Rostering";

const CARE_SETTINGS = [
  "Residential aged care",
  "Dementia care",
  "High-dependency care",
  "Residential respite care",
];

const BENEFITS = [
  {
    title: "The right mix of staff, around the clock",
    description:
      "Maintain the right balance of nurses, care workers and support staff across shifts, with any gaps in coverage or skill mix highlighted before publishing.",
  },
  {
    title: "Make better use of your staffing hours",
    description:
      "Optimise staff allocations around contracted hours and availability to help reduce avoidable overtime and reliance on agency cover.",
  },
  {
    title: "Give staff more say in when they work",
    description:
      "Accommodate different working arrangements and staff preferences while distributing nights, weekends and public holidays fairly across the team.",
  },
  {
    title: "Support continuity of care",
    description:
      "Build rosters that support consistent care teams, so residents can receive care from familiar staff who know their routines and needs.",
  },
];

const CAPABILITIES = [
  {
    title: "Coordinate staffing across different care needs",
    image: {
      src: "/images/industries/aged-care-staffing-rules-v2.webp",
      alt: "Aged care roster alongside dementia wing staffing requirements and a weekly shift limit for casual staff",
    },
    description:
      "RosterLab lets you define the staffing levels, nursing cover and competencies needed across different shifts and care areas, while accounting for a mix of permanent, part-time and casual staff.",
    link: {
      label: "Explore rostering rules",
      href: "/feature/rules-engine",
    },
  },
  {
    title: "Make it easier to manage shift changes",
    image: {
      src: "/images/industries/aged-care-shift-changes.webp",
      alt: "Aged care shift view alongside an accepted open shift in the mobile app",
    },
    description:
      "Publish the roster to the RosterLab app so staff can see their shifts and request swaps. When someone calls in sick, offer the vacant shift to eligible staff and see who picks it up or where cover is still needed.",
    link: {
      label: "Explore open shifts",
      href: "/feature/open-shifts",
    },
  },
];

const COMPARISON: ComparisonRow[] = [
  {
    task: "Creating allocations",
    manual:
      "Shifts filled individually, with nursing cover and skill requirements checked by hand.",
    rosterlab:
      "AI allocates staff around the care and staffing requirements of each shift.",
  },
  {
    task: "Balancing connected needs",
    manual:
      "Contracted hours, staff availability and rest periods weighed up one shift at a time.",
    rosterlab:
      "Employment rules and staff preferences balanced across the entire roster.",
  },
  {
    task: "Finding cover",
    manual:
      "Staff contacted individually to find someone available and suitably qualified.",
    rosterlab:
      "Suitable cover identified automatically, taking availability, skills and rest into account.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Can we roster registered nurses and care workers together?",
    answer:
      "Yes. You can define different staff roles, qualifications and staffing requirements within the same roster. RosterLab uses these requirements to allocate eligible staff to shifts.",
  },
  {
    question: "Can RosterLab accommodate permanent, casual and agency staff?",
    answer:
      "RosterLab can account for different employment arrangements, contracted hours and staff availability within the same roster, giving you greater flexibility in how you allocate shifts across your workforce.",
  },
  {
    question:
      "Can RosterLab help us plan staffing around care minutes targets?",
    answer:
      "Australian residential aged care providers can configure staffing levels, shift lengths and skill requirements to help plan around their facility’s care-minutes target. During setup, we’ll confirm which roster data you can export for reporting.",
  },
  {
    question:
      "How does RosterLab account for awards and employment agreements?",
    answer:
      "Working-hour limits, minimum rest periods, contracted hours and relevant employment rules can be configured in RosterLab. Unmet roster requirements are highlighted for review, helping managers identify potential issues before publishing.",
  },
  {
    question: "What happens when a staff member calls in sick?",
    answer:
      'RosterLab\'s re-rostering feature helps you find suitable cover while minimising changes to the rest of the roster. You can also offer vacant shifts to eligible staff through the <a class="underline" href="/solutions/staff-roster-mobile-app">RosterLab mobile app</a>.',
  },
  {
    question: "Can staff request leave and submit shift preferences?",
    answer:
      'Yes. Staff can submit leave requests, update their availability and indicate their preferred shifts through the <a class="underline" href="/solutions/staff-roster-mobile-app">RosterLab mobile app</a>. Approved leave and staff preferences are taken into account when generating the roster.',
  },
  {
    question: "Can we use RosterLab for time and attendance and timesheets?",
    answer:
      'Yes. Start with your published roster and record the hours staff actually worked, including changes to start times, finish times and breaks. Managers can review and approve <a class="underline" href="https://help.rosterlab.com/en/articles/11925748-timesheets">timesheets</a> and export them as a CSV for payroll.',
  },
  {
    question:
      "Can RosterLab work with our existing payroll and workforce systems?",
    answer:
      "RosterLab offers enterprise integrations and API access. We'll review your existing systems and confirm the supported connections, export options and setup your organisation needs.",
  },
  {
    question: "Does RosterLab schedule in-home care visits?",
    answer:
      "RosterLab schedules staff shifts at residential care facilities. Providers that assign carers or nurses to individual homes and plan travel routes need a separate home care scheduling tool.",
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

export default function AgedCarePage() {
  return (
    <SiteLayout>
      <IndustryHero
        imageBelowCtasOnMobile
        descriptionClassName="lg:max-w-[30rem]"
        title={
          <span className="block text-balance">
            Simplify rostering for{" "}
            <span className="whitespace-nowrap">aged care</span> providers
          </span>
        }
        description="Rostering software for residential aged care that helps you balance residents' care needs, staff wellbeing and employment requirements."
        analyticsLocation={LOCATION}
        primaryCta={{
          href: "/book-a-demo",
          label: "Book a demo",
          analyticsProperties: {
            cta_type: "demo",
            page_name: PAGE_NAME,
            section: "hero",
          },
        }}
        image={{
          src: "/images/industries/aged-care.webp",
          alt: "Care worker with an aged care resident",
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
              Set overnight registered nurse coverage and skill requirements for
              your dementia care wing. RosterLab drafts the roster around those
              needs and flags gaps before you publish.
            </Reveal>
          </div>

          <Reveal
            delay={0.24}
            className="mx-auto mt-10 max-w-4xl rounded-2xl bg-white px-5 py-6 text-center sm:px-8"
          >
            <p className="font-medium text-[#1F2A5C]">
              Designed for rostering across:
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
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-4 lg:grid-cols-2">
            <Image
              src="/images/industries/aged-care-roster-generation.webp"
              alt="RosterLab generating an aged care roster for Rosewood Lodge"
              width={1600}
              height={1200}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full rounded-[1.25rem] md:rounded-[1.75rem]"
            />

            <div className="relative overflow-hidden rounded-[1.25rem] bg-[#1F2A5C] p-6 text-white sm:p-9 md:rounded-[1.75rem] md:p-12 lg:p-8 xl:p-12">
              <RosterPattern className="pointer-events-none absolute right-0 top-1/2 h-[115%] w-auto translate-x-[69%] -translate-y-1/2 text-[#2A3F8F]/70" />
              <div className="relative xl:pr-8">
                <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                  See an <span className="whitespace-nowrap">aged care</span>{" "}
                  roster come together{" "}
                  <span className="whitespace-nowrap">in minutes</span>
                </h2>
                <p className="mt-5 max-w-2xl text-white/85 leading-relaxed md:text-lg">
                  See how RosterLab&apos;s AI brings your staffing requirements,
                  employment rules and staff requests together in a complete
                  roster, ready for your review.
                </p>
                <Link
                  href="/solutions/ai-roster-generator"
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
            Built around the daily demands of aged care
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
                >
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    width={1600}
                    height={1200}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full rounded-2xl"
                  />
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-[#F4F6FB] pt-16 pb-20 md:pt-24 md:pb-28">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <Reveal as="h2" className={H2}>
              The whole roster, considered together
            </Reveal>
            <Reveal
              as="p"
              delay={0.12}
              className="mt-6 text-lg text-gray-600 leading-relaxed"
            >
              One shift change can affect someone’s rest, contracted hours or
              availability later in the week. RosterLab works through these
              connected requirements across the entire roster, helping you find
              a workable balance without checking every combination by hand.
            </Reveal>
          </div>

          <div className="mx-auto mt-14 max-w-6xl">
            <h3 className="mb-6 text-center text-xl md:text-2xl font-semibold text-[#1F2A5C] leading-tight tracking-tight">
              Manual rostering and RosterLab compared
            </h3>
            <RosterComparison
              rows={COMPARISON}
              labels={{
                task: "Rostering task",
                manualHeading: "Manual rostering",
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
            <h2 className={H2}>Saving time from your very first roster</h2>
            <div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our specialists set up your unit’s rules, train your roster
                writers and review your first roster with you. We discuss how
                RosterLab fits your existing systems. Your rules stay
                documented, so a change of roster writer doesn’t mean starting
                again.
              </p>
              <Link
                href="/book-a-demo"
                prefetch
                className="group mt-6 inline-flex items-center gap-2 text-base font-semibold text-[#2563EB] transition hover:text-[#1F2A5C]"
              >
                Discuss your aged care setup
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
              <h2 className={H2}>Frequently Asked Questions</h2>
              <p className="mt-4 max-w-sm text-lg text-gray-600 leading-relaxed">
                Common questions about aged care rostering with RosterLab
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
                rostering challenges. We&apos;ll show you how RosterLab can
                help.
              </p>
              <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  href="/book-a-demo"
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
                  href="/solutions/ai-roster-generator"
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
          { name: "Home", url: "/" },
          { name: "Industries", url: "/industries" },
          { name: "Healthcare", url: "/industries/healthcare" },
          { name: "Aged Care" },
        ]}
      />
    </SiteLayout>
  );
}
