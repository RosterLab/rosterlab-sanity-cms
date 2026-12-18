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

const TITLE = "Senior Medical Officer Rostering Software";
const DESCRIPTION =
  "AI rostering software for senior medical officers. Build rosters around local rules, on-call cover, post-call rest and skill mix.";
const PATH = "/industries/healthcare/senior-medical-officer-rostering";
const OG_IMAGE = "/images/us-images/smo-scheduling.jpg";

export const metadata = withHreflang(
  {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: `https://rosterlab.com${PATH}` },
    openGraph: {
      title: `${TITLE} | RosterLab`,
      description: DESCRIPTION,
      type: "website",
      url: `https://rosterlab.com${PATH}`,
      images: [{ url: OG_IMAGE, width: 724, height: 483 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${TITLE} | RosterLab`,
      description: DESCRIPTION,
      images: [OG_IMAGE],
    },
  },
  PATH,
);

const LOCATION = "Industry Page SMO Rostering";
const PAGE_NAME = "SMO Rostering";
const HOW_IT_WORKS = "how-it-works";
const INTERACTIVE_DEMO = "/staff-rostering-interactive-demo";
const CASE_STUDY =
  "/case-studies/sydney-tertiary-hospital-saves-300-hours-with-ai-rostering";

const ROSTER_ROLES = [
  "Senior medical officers (SMOs) & Consultants",
  "Staff specialists",
  "Visiting medical officers (VMOs)",
];

const BENEFITS = [
  {
    title: "Reclaim valuable clinical time",
    description:
      "Every hour spent rostering is time away from other clinical responsibilities. RosterLab automates roster preparation, giving senior doctors more time to focus on care.",
  },
  {
    title: "Plan around individual working arrangements",
    description:
      "Accommodate part-time contracts, fixed working days and commitments across multiple sites without having to reconcile each doctor’s schedule manually.",
  },
  {
    title: "A fairer share of on-call duties",
    description:
      "Share on-call, weekend and public holiday duties more equitably across your senior medical team. Review how those duties are distributed each roster period.",
  },
  {
    title: "Protect time for wider professional duties",
    description:
      "Build agreed time for teaching, research and clinical leadership into the roster alongside consultants’ patient-facing responsibilities.",
  },
];

const CAPABILITIES: {
  title: string;
  description: string;
  link: { label: string; href: string };
  image: { src: string; alt: string } | null;
}[] = [
  {
    title: "Coordinate consultants’ clinical responsibilities",
    description:
      "Plan ward cover and on-call duties around consultants’ regular clinics and procedure lists. RosterLab accounts for the specialist expertise needed for each assignment, as well as recovery requirements following overnight call.",
    link: {
      label: "Explore AI rostering",
      href: "/solutions/ai-roster-generator",
    },
    image: {
      src: "/images/industries/senior-doctor-clinical-responsibilities.webp",
      alt: "Gastroenterology roster showing specialist assignments and a flagged weekly working hours limit",
    },
  },
  {
    title: "Respect how your doctors prefer to work",
    description:
      "Senior doctors can submit their availability, preferred working days and leave requests directly through the RosterLab app. Our AI works within their recorded availability, accommodating as many preferences as staffing and fairness rules allow. Your roster lead always retains final approval.",
    link: {
      label: "Explore the staff mobile app",
      href: "/solutions/staff-roster-mobile-app",
    },
    image: {
      src: "/images/industries/senior-doctor-work-preferences.webp",
      alt: "Gastroenterology roster beside the mobile app showing a doctor’s shift preferences",
    },
  },
];

const COMPARISON: ComparisonRow[] = [
  {
    task: "Creating allocations",
    manual: "Assignments made one by one, with each rule checked manually.",
    rosterlab:
      "AI generates the entire roster around individual working arrangements, staffing needs and preferences.",
  },
  {
    task: "Managing on-call",
    manual: "Repeated adjustments to balance on-call with daytime duties.",
    rosterlab: "On-call duties allocated fairly, with recovery time built in.",
  },
  {
    task: "Resolving conflicts",
    manual: "Fixing one rostering conflict can create several others.",
    rosterlab:
      "The optimiser considers competing requirements across the roster.",
  },
];

const FAQ_ITEMS = [
  {
    question:
      "How does RosterLab handle SMOs working across public and private sectors?",
    answer:
      "A consultant might work three days at a public hospital and run a private clinic on another. RosterLab can accommodate these recurring working patterns, with the AI allocating duties according to each doctor's contracted hours, availability and shift preferences.",
  },
  {
    question:
      "How can we ensure duties are distributed fairly across our senior doctors?",
    answer: `<p>Fairness doesn't necessarily mean everyone works the same number of on-call shifts, weekends or public holidays. RosterLab lets you distribute duties in proportion to each doctor's FTE and review individual shift counts, making it easier to assess how the workload has been shared.</p>
      <p class="mt-3"><a class="font-medium text-blue-700 underline underline-offset-4" href="/case-studies/auckland-tertiary-hospital-improves-fairness-for-on-call-roster">See how an Auckland tertiary hospital improved fairness across its on-call roster →</a></p>`,
  },
  {
    question: "Can we roster on-call duties alongside clinics and ward work?",
    answer: `<p>Yes. On-call duties can be rostered alongside regular clinical shifts or scheduled separately on weekends and days off. You can create different on-call duties with specific skill requirements and set rules for on-call frequency, spacing between duties and required rest periods afterwards.</p>
      <p class="mt-3">Learn more about <a class="font-medium text-blue-700 underline underline-offset-4" href="/type/on-call-roster">on-call rostering with RosterLab</a>.</p>`,
  },
  {
    question:
      "Can RosterLab account for subspecialty skills and consultant supervision requirements?",
    answer:
      "Yes. Whether a procedure list requires a consultant with paediatric anaesthesia experience or a clinical team needs senior medical cover for its trainees, these requirements can be built into the roster. Allocations take into account each doctor's configured skills and the supervision required.",
  },
  {
    question: "Can RosterLab accommodate our employment agreement rules?",
    answer:
      "Yes. RosterLab allows you to configure rules around contracted hours, rest periods and limits on consecutive duties to reflect your department's employment agreements. Potential breaches are flagged in the draft roster for your roster lead to review before publishing.",
  },
  {
    question: "Can we view consultant and junior doctor rosters together?",
    answer:
      "Yes. Consultants and junior doctors can have their own rosters, each with its own staffing requirements and rules. RosterLab's Department View brings these rosters together, making it easier to see who is working across the department and where senior cover is in place.",
  },
  {
    question:
      "How does RosterLab handle leave requests and changes to a consultant’s roster?",
    answer: `Senior doctors can request leave and shift swaps through the RosterLab app, with roster leads able to track requests and manage leave approvals in one place. If a consultant calls in sick or becomes unavailable, RosterLab’s <a class="font-medium text-blue-700 underline underline-offset-4" href="/feature/re-rostering">re-rostering</a> functionality helps find suitable cover while minimising disruption to other doctors’ schedules.`,
  },
  {
    question:
      "What happens if we don't have enough doctors to meet our coverage requirements?",
    answer: `RosterLab highlights gaps in clinical cover, helping you identify where additional staffing or adjustments to your roster may be needed. You can also use <a class="font-medium text-blue-700 underline underline-offset-4" href="/feature/ai-staff-rostering-assistant">Otto, our AI rostering assistant</a>, to explore different staffing scenarios before finalising your roster.`,
  },
];

const H2 =
  "text-balance text-3xl md:text-[2.75rem] font-semibold text-[#1F2A5C] leading-tight tracking-tight";

/** Proof points in the case study headline. */
function Mint({ children }: { children: React.ReactNode }) {
  return <span className="text-[#03F9BE]">{children}</span>;
}

export default function SeniorMedicalOfficerRosteringPage() {
  return (
    <SiteLayout>
      <IndustryHero
        imageBelowCtasOnMobile
        descriptionClassName="lg:max-w-[30rem]"
        title={
          <span className="block text-balance">
            Flexible rostering for <br className="hidden 2xl:block" />
            senior medical officers
          </span>
        }
        description="Automatically generate rosters that balance senior doctors’ work commitments and preferences with the cover your department needs."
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
          alt: "Senior medical officers in consultation",
        }}
      />

      <TrustedByDualRow
        singleRow
        healthcareOnly
        centerHeadingOnMobile
        headingClassName="text-xl md:text-2xl text-[#1F2A5C]"
        logoColor="#1F2A5C"
        heading="Trusted by healthcare teams"
      />

      <section className="bg-[#F4F6FB] py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <Reveal as="h2" className={H2}>
              Build rosters your senior doctors can get behind
            </Reveal>
            <Reveal
              as="p"
              delay={0.12}
              className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-gray-600"
            >
              RosterLab plans around your doctors’ clinical, professional and
              personal commitments, while giving your department control over
              staffing requirements, on-call allocation and final roster
              approval.
            </Reveal>
          </div>

          <Reveal
            delay={0.24}
            className="mx-auto mt-10 max-w-4xl rounded-2xl bg-white px-5 py-6 text-center sm:px-8"
          >
            <p className="font-medium text-[#1F2A5C]">
              Designed for rostering:
            </p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {ROSTER_ROLES.map((role) => (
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
              Whatever your specialty, we’ve got your senior doctors covered.
            </p>
            <Link
              href="/industries/healthcare"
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
                    Senior medical officers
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
                  <Mint>80 hours saved</Mint> on the first term roster
                </h3>
                <p className="mt-5 max-w-2xl text-white/85 leading-relaxed md:text-lg">
                  A Sydney emergency department used RosterLab to plan 24/7
                  cover for more than 60 senior medical officers, saving an
                  estimated 320 hours a year across four roster cycles.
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
                      senior clinicians time back for patient care - not
                      spreadsheets.”
                    </blockquote>
                    <figcaption className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/60 md:text-xs">
                      — Emergency physician, Sydney, Australia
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
                    href="/tools/roi-calculator"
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
            Built for the complexity of SMO rostering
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
              The whole roster, considered together
            </Reveal>
            <Reveal
              as="p"
              delay={0.12}
              className="mt-6 text-lg text-gray-600 leading-relaxed"
            >
              One shift change can affect someone’s rest, contracted hours or
              availability tomorrow. RosterLab’s optimisation works through
              these connected requirements across the roster, helping you find a
              workable balance without checking every combination by hand.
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
            <h2 className={H2}>Saving time from your first roster</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our implementation specialists help turn your existing rules and
              working arrangements into a roster setup for your team. We train
              your roster writers, review the first generated roster with you
              and discuss how RosterLab fits your current systems.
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
                Common questions about senior doctor rostering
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
          { name: "Home", url: "/" },
          { name: "Industries", url: "/industries" },
          { name: "Healthcare", url: "/industries/healthcare" },
          { name: "Senior Medical Officer Rostering" },
        ]}
      />
    </SiteLayout>
  );
}
