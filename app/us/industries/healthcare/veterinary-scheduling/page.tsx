import Link from "next/link";
import DemoLinkStatus from "@/app/industries/healthcare/aged-care/DemoLinkStatus";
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

const TITLE = "Veterinary Scheduling Software | RosterLab";
const DESCRIPTION =
  "Build veterinary staff schedules around appointments, surgery and after-hours coverage. Match veterinarians and technicians to shifts and manage changes with RosterLab.";
const PATH = "/us/industries/healthcare/veterinary-scheduling";
const OG_IMAGE = "/images/us-images/iStock-1397394446.jpg";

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

const LOCATION = "US Industry Page Veterinary Scheduling";
const PAGE_NAME = "Veterinary Scheduling";

const PRACTICE_SETTINGS = [
  "General veterinary practices",
  "Emergency & referral hospitals",
  "Equine & farm animal practices",
  "Multi-site veterinary groups",
];

const BENEFITS = [
  {
    title: "Take the admin out of scheduling",
    description:
      "Spend less time creating schedules, checking availability and juggling staff requests, so you can focus on your team and the animals in your care.",
  },
  {
    title: "Manage on-call and after-hours fairly",
    description:
      "Spread on-call and overnight shifts across the team and find someone qualified to step in when a shift opens up.",
  },
  {
    title: "Make every staffing hour count",
    description:
      "Balance regular staff hours with your practice's staffing needs to help reduce unnecessary overtime and reliance on relief veterinarians.",
  },
  {
    title: "A better vet–life balance",
    description:
      "Accommodate your team's working arrangements, with built-in rules for maximum hours, breaks and rest between shifts to help manage fatigue and protect time outside work.",
  },
];

const CAPABILITIES = [
  {
    title: "Plan coverage by role and skill",
    description:
      "Set staffing requirements for appointments, surgery, inpatient care and the front desk, including staffing ratios and essential skills such as surgical experience or emergency training. RosterLab’s AI builds your schedule around these requirements, identifying gaps in coverage or skill mix before you publish.",
    link: {
      label: "Explore scheduling rules",
      href: "/us/feature/rules-engine",
    },
  },
  {
    title: "Give your team a say in their schedule",
    description:
      "Staff can submit their availability, shift preferences and time-off requests directly through the mobile app for RosterLab to consider when generating the schedule. Manage time-off approvals, shift swaps and open shifts in one place, without the back-and-forth over email.",
    link: {
      label: "Explore self-scheduling",
      href: "/us/feature/self-scheduling",
    },
  },
];

const COMPARISON: ComparisonRow[] = [
  {
    task: "Coordinating clinical teams",
    manual:
      "Gaps in skill mix can leave shifts without the right clinical expertise",
    rosterlab:
      "Allocations coordinated around staffing ratios, skill mix and supervision requirements",
  },
  {
    task: "Managing staffing levels",
    manual:
      "Some staff may work overtime while others are scheduled for fewer than their usual hours",
    rosterlab:
      "Regular staff hours and staffing needs balanced across the schedule",
  },
  {
    task: "Finding coverage",
    manual: "Hours spent chasing staff and manually reshuffling shifts",
    rosterlab: "Affected shifts rescheduled to maintain coverage",
  },
];

const FAQ_ITEMS = [
  {
    question:
      "Can we schedule veterinarians, veterinary technicians and support staff together?",
    answer:
      "Yes. You can define different staff roles, qualifications and coverage requirements within the same schedule. RosterLab allocates eligible staff to shifts based on the staffing levels and clinical skills required.",
  },
  {
    question:
      "Can RosterLab manage emergency, overnight and on-call schedules?",
    answer:
      "Yes. RosterLab supports both 24-hour veterinary hospitals and practices providing after-hours coverage. Schedule on-call duties alongside regular shifts and set rules for rest between shifts and how nights and weekends are shared.",
  },
  {
    question:
      "How does RosterLab account for labor rules and workplace policies?",
    answer:
      "Configure scheduling rules for working-hour limits, rest between shifts and breaks based on the requirements that apply to your practice. RosterLab uses the rules you set and flags conflicts for review before you publish.",
  },
  {
    question: "Can RosterLab schedule full-time, part-time and per diem staff?",
    answer:
      "Yes. Set regular hours and working days for full-time and part-time staff, and schedule per diem staff based on their availability. RosterLab considers these arrangements together when assigning shifts.",
  },
  {
    question: "What happens when a veterinarian or technician calls out sick?",
    answer:
      'RosterLab\'s <a class="underline" href="/us/feature/staff-rescheduling">rescheduling</a> feature helps you find a qualified replacement based on staff availability, skills and working-hour limits, while minimizing changes to the rest of the schedule. You can also offer vacant shifts to eligible staff through the mobile app.',
  },
  {
    question:
      "Can we manage staff schedules across multiple veterinary practices?",
    answer:
      "Yes. Managers can access the schedules for the practices they oversee, while staff working across multiple locations can view their published shifts in a single personal schedule.",
  },
  {
    question:
      "Can RosterLab work alongside our existing practice management and payroll systems?",
    answer:
      'RosterLab manages staff scheduling rather than patient appointments or clinical records. Our team can review your existing systems and confirm the supported integrations, export options and setup your practice needs. <a class="underline" href="/us/book-a-demo">Discuss your systems with our team</a>.',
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

export default function VeterinarySchedulingPage() {
  return (
    <SiteLayout>
      <IndustryHero
        imageBelowCtasOnMobile
        descriptionClassName="lg:max-w-[30rem]"
        title={
          <>
            Smarter staff scheduling <br className="hidden xl:block" />
            for veterinary teams
          </>
        }
        description="Schedule veterinarians, veterinary technicians and front desk staff together, balancing clinical coverage, skill mix and individual preferences."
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
          src: "/images/industries/veterinary.webp",
          alt: "Veterinary team treating an animal",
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
              Better working days in veterinary care
            </Reveal>
            <Reveal
              as="p"
              delay={0.12}
              className="mt-6 text-lg text-gray-600 leading-relaxed"
            >
              RosterLab helps you create schedules that support the well-being
              of your team and the needs of your veterinary practice.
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
              {PRACTICE_SETTINGS.map((setting) => (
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
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 lg:grid-cols-2">
            <div
              aria-hidden="true"
              className="rounded-[1.25rem] bg-[#F4F6FB] after:block after:aspect-video after:content-[''] md:rounded-[1.75rem] lg:after:aspect-[4/3]"
            />

            <div className="relative flex items-center overflow-hidden rounded-[1.25rem] bg-[#1F2A5C] p-6 text-white sm:p-9 md:rounded-[1.75rem] xl:p-12">
              <RosterPattern className="pointer-events-none absolute right-0 top-1/2 h-[115%] w-auto translate-x-[69%] -translate-y-1/2 text-[#2A3F8F]/70" />
              <div className="relative xl:pr-8">
                <h2 className="text-balance text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
                  See a veterinary schedule come together in minutes
                </h2>
                <p className="mt-5 max-w-2xl text-white/85 leading-relaxed md:text-lg">
                  See how RosterLab&apos;s AI brings your staffing requirements,
                  employment rules and staff requests together in a complete
                  schedule, ready for your review.
                </p>
                <Link
                  href="/us/product-tour"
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
            Built for the complexity of veterinary scheduling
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
                  className={`aspect-[4/3] rounded-2xl bg-[#F4F6FB] shadow-sm ring-1 ring-[#1F2A5C]/5 ${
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
              One shift change can affect someone’s rest, scheduled hours or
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
            <h2 className={H2}>Saving time from your very first roster</h2>
            <div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our specialists set up your veterinary practice’s rules, train
                your scheduling team and review your first schedule with you.
                We’ll also discuss how RosterLab fits with your existing
                systems. Your rules stay documented, so someone new to
                scheduling can pick up where the last person left off.
              </p>
              <Link
                href="/us/book-a-demo"
                prefetch
                className="group mt-6 inline-flex items-center gap-2 text-base font-semibold text-[#2563EB] transition hover:text-[#1F2A5C]"
              >
                Discuss your practice’s schedule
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
                Common questions about veterinary scheduling with RosterLab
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
                Show us a typical week or a shift you struggle to cover.
                We&apos;ll walk through how RosterLab would build a schedule
                around your practice’s needs.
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
                  href="/us/product-tour"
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
          { name: "Healthcare", url: "/us/industries/healthcare" },
          { name: "Veterinary Scheduling" },
        ]}
      />
    </SiteLayout>
  );
}
