import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import InlineCtaLink from "@/components/ui/InlineCtaLink";
import SiteLayout from "@/components/layout/SiteLayout";
import ImplementationBenefits from "@/components/sections/ImplementationBenefits";
import {
  PiBuildings,
  PiCalendarBlank,
  PiFirstAidKit,
  PiHandshake,
  PiPlugsConnected,
  PiShieldCheck,
  PiSparkle,
} from "react-icons/pi";
import { getUSPath } from "@/components/seo/HreflangTags";
import { localizeUSText } from "@/lib/localization/us-text";
import { enterpriseText } from "@/app/enterprise/enterprise-copy";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import TrustedByDualRow from "@/components/sections/TrustedByDualRow";
import ClosingCta from "@/components/sections/ClosingCta";
import EnterpriseFeatures, { type Feature } from "@/app/enterprise/EnterpriseFeatures";
import EnterpriseFAQ from "@/app/enterprise/EnterpriseFAQ";
import EnterpriseCaseStudies from "@/app/enterprise/EnterpriseCaseStudies";
import { enterpriseStories } from "@/app/enterprise/enterprise-stories";
import RoiTestimonials from "./RoiTestimonials";

const sectionHeadingClass =
  "text-balance text-3xl font-semibold leading-tight tracking-tight md:text-[2.75rem]";
const primaryDemoButtonClass =
  "whitespace-nowrap rounded-full bg-[#3779DD] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2A3F8F] focus:ring-[#3779DD] sm:px-8 sm:py-3.5 sm:text-base";

const reasonsToChoose: Feature[] = [
  {
    title: "Solves the whole roster at once",
    highlight: "Built to solve",
    description: "Our purpose-built AI optimisation engine solves the entire roster at once, accounting for clinical coverage, skill mix, employment agreements and staff preferences. Days of manual planning, down to minutes.",
    link: { label: "Explore AI rostering", href: "/solutions/ai-roster-generator" },
  },
  {
    title: "Balances coverage, costs and staff wellbeing",
    highlight: "Get more value",
    description: "Make better use of the workforce you already have. Model different staffing arrangements, identify opportunities to reduce overtime and understand the impact of roster decisions on costs, coverage and staff wellbeing.",
    link: { label: "Explore customer results", href: "/case-studies" },
  },
  {
    title: "Fits the way each clinical team works",
    highlight: "Fits the way",
    description: "RosterLab accommodates the distinct staffing models and clinical requirements of each specialty, from ED senior cover to junior doctor rotations. Bring your departments together on one platform while giving each the flexibility it needs.",
    link: { label: "Explore RosterLab for enterprise", href: "/enterprise" },
  },
  {
    title: "An AI assistant that knows your roster",
    highlight: "An AI assistant",
    description: "Otto gives your team a more intelligent way to work with their rosters. Drawing on your staff data, rules and roster history, our AI assistant can answer questions, uncover insights, test scenarios and make changes under your direction.",
    link: { label: "Explore Otto", href: "/feature/ai-staff-rostering-assistant" },
  },
  {
    title: "Keeps your team in control",
    highlight: "Keeps your team",
    description: "Your team decides which rules are non-negotiable and where there's room for flexibility. Every generated roster can be reviewed and adjusted, with built-in rule checks to flag issues before publication.",
    link: { label: "Explore re-rostering", href: "/feature/re-rostering" },
  },
];

const alternativeComparisons = [
  {
    category: "Your HRIS or workforce platform",
    icon: PiBuildings,
    question: "We already have scheduling. Why add another platform?",
    rosterlab:
      "RosterLab is designed to complement your existing workforce systems, adding advanced rostering capabilities and the flexibility to accommodate the full range of your clinical staffing requirements.",
    alternativeLabel: "Your existing workforce management platform",
    alternative:
      "Scheduling is one of many functions within a workforce management system. Its breadth may leave gaps in the depth and flexibility individual clinical services need.",
  },
  {
    category: "General rostering tool",
    icon: PiCalendarBlank,
    question: "Why won't a simpler scheduling tool do?",
    rosterlab:
      "RosterLab goes beyond conventional shift scheduling, with the ability to model complex clinical requirements and account for how each staffing decision affects the rest of the roster.",
    alternativeLabel: "General rostering tool",
    alternative:
      "Healthcare rostering comes with requirements that general scheduling software isn't always equipped to handle, leaving some of the most demanding aspects of the job to your team.",
  },
  {
    category: "Other medical rostering software",
    icon: PiFirstAidKit,
    question: "What makes RosterLab different from other medical rostering platforms?",
    rosterlab:
      "Our technology is built to optimise, not just automate. We give teams the tools to assess roster quality, refine the underlying rules and explore better staffing arrangements.",
    alternativeLabel: "Other medical rostering software",
    alternative:
      "Medical rostering platforms differ in the quality of the rosters they produce, the manual effort involved and the depth of specialist support they provide.",
  },
  {
    category: "General-purpose AI tools",
    icon: PiSparkle,
    question: "Could we just use ChatGPT, Claude or Copilot to build our rosters?",
    rosterlab:
      "RosterLab turns your staffing requirements into a roster you can verify. A dedicated solver optimises allocations against your workforce data and rules, with built-in checks to identify gaps and breaches before publication.",
    alternativeLabel: "General-purpose AI tools",
    alternative:
      "General-purpose AI tools can produce a convincing roster without necessarily producing a valid one. Gaps in clinical cover, breaches of employment agreements and fatigue risks can go unnoticed.",
  },
];

const implementationBenefits = [
  {
    icon: PiHandshake,
    title: "Specialists in roster design",
    description:
      "Moving to RosterLab is an opportunity to improve the roster itself. Our implementation specialists work alongside your team to identify opportunities for better roster design, with hands-on support well beyond go-live.",
  },
  {
    icon: PiPlugsConnected,
    title: "Connects with your existing systems",
    description:
      "RosterLab offers enterprise integrations and API access to connect rostering with your existing HR, payroll and workforce management systems, reducing the need to maintain information across separate platforms.",
  },
  {
    icon: PiShieldCheck,
    title: "Security and privacy by design",
    description:
      "RosterLab protects your workforce data through encryption, secure authentication, role-based access and audit trails, supporting your organisation’s security, privacy and governance requirements.",
  },
];

const usTerminology = {
  "roster admin": "scheduling admin",
  "clinical cover": "clinical coverage",
};

export default function WhyRosterLabPage({ isUS = false }: { isUS?: boolean }) {
  const t = (text: string, usCopy?: string) =>
    isUS ? (usCopy ?? localizeUSText(text, [], usTerminology)) : text;
  const href = (path: string) => (isUS ? (getUSPath(path) ?? path) : path);
  const demoHref = `https://rosterlab.com${href("/book-a-demo")}`;
  const analyticsLocation = isUS ? "US Why RosterLab" : "Why RosterLab";
  const stories = isUS
    ? enterpriseStories.map((story) => ({
        ...story,
        title: t(story.title),
        href: href(story.href),
        attribution: story.attribution
          ? enterpriseText(story.attribution, true)
          : undefined,
        stats: story.stats.map((stat) => ({ ...stat, label: t(stat.label) })),
      }))
    : enterpriseStories;

  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="bg-white pt-10 sm:pt-16 lg:pt-24">
        <Container className="max-w-[85rem]">
          <div className="border-b border-slate-200 pb-8 text-center md:pb-12">
            <div>
              <h1 className="mx-auto max-w-[24ch] text-balance text-4xl font-semibold leading-[1.12] tracking-[-0.024em] text-[#1F2A5C] sm:text-5xl lg:text-6xl">
                {t("Why choose RosterLab for healthcare rostering?")}
              </h1>
              <p className="mx-auto mt-4 max-w-[36ch] text-balance text-base leading-relaxed text-gray-600 sm:mt-5 sm:max-w-2xl">
                {t(
                  "We bring together advanced AI and deep healthcare expertise to solve your most demanding rosters.",
                )}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-7">
                <Button href={demoHref} className={primaryDemoButtonClass}>
                  Book a demo
                </Button>
                <Button
                  href={href("/solutions/ai-roster-generator")}
                  variant="outline"
                  className="whitespace-nowrap rounded-full border border-[#3779DD] bg-white px-5 py-2.5 text-sm font-semibold text-[#1F2A5C] hover:bg-[#F4F6FB] focus:ring-[#3779DD] sm:px-8 sm:py-3.5 sm:text-base"
                >
                  {t("Explore AI rostering")}
                </Button>
              </div>
            </div>

          </div>
        </Container>
      </section>

      <TrustedByDualRow
        singleRow
        heading="Trusted by leading hospitals and health systems"
        headingAboveLogos
        headingClassName="text-center text-base font-medium text-[#1F2A5C] md:text-lg"
        headingContainerClassName="mx-auto max-w-xl px-6"
        sectionClassName="pt-4 md:pt-8"
        logoColor="#1F2A5C"
        containerClassName="max-w-none px-0 sm:px-0 lg:px-0"
      />

      <section
        aria-labelledby="why-rosterlab-features-heading"
        className="bg-[#F4F6FB] py-16 md:py-24"
      >
        <Container className="max-w-[85rem]">
          <p className="text-sm font-semibold text-[#2B68C4]">
            The RosterLab difference
          </p>
          <h2
            id="why-rosterlab-features-heading"
            className={`mt-3 text-[#1F2A5C] xl:whitespace-nowrap ${sectionHeadingClass}`}
          >
            {t("Built for complexity. Designed for people.")}
          </h2>
          <div className="mt-8 md:mt-9">
            <EnterpriseFeatures
              className="lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:gap-10"
              placeholderClassName="bg-[#F4F6FB]"
              headingClassName="text-xl font-medium md:text-2xl"
              analyticsLocation={analyticsLocation}
              features={reasonsToChoose.map((feature) => ({
                ...feature,
                title: t(feature.title),
                highlight: "",
                description: t(feature.description),
                link: feature.link ? {
                  label: t(feature.link.label),
                  href: href(feature.link.href),
                } : undefined,
              }))}
            />
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="rostering-comparison-heading"
        className="bg-white py-16 text-[#1F2A5C] md:py-24"
      >
        <Container className="max-w-[85rem]">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] lg:gap-12 xl:gap-16">
            <div className="lg:sticky lg:top-28">
              <h2
                id="rostering-comparison-heading"
                className={`max-w-sm text-balance ${sectionHeadingClass}`}
              >
                {t("Comparing your rostering options")}
              </h2>
            </div>
            <div className="min-w-0 space-y-12 md:space-y-16">
              {alternativeComparisons.map(({ icon: Icon, ...comparison }) => (
                <article key={comparison.category} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-7 lg:gap-8">
                  <div aria-hidden="true" className="flex flex-col items-center">
                    <Icon className="size-8 shrink-0 text-[#1F2A5C] sm:size-12" />
                    <span className="mt-5 w-px flex-1 bg-[#CCD5E4] sm:mt-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-relaxed text-[#2B68C4]">
                      {t(comparison.category)}
                    </p>
                    <h3 className="mt-2 max-w-3xl text-pretty text-xl font-normal italic leading-snug tracking-tight md:text-2xl">
                      “{t(comparison.question)}”
                    </h3>
                    <dl className="mt-6 space-y-6">
                      <div>
                        <dt className="text-base font-semibold md:text-lg">
                          RosterLab
                        </dt>
                        <dd className="mt-2 text-pretty text-base leading-relaxed">
                          {t(comparison.rosterlab)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-base font-semibold md:text-lg">
                          {t(comparison.alternativeLabel)}
                        </dt>
                        <dd className="mt-2 text-pretty text-base leading-relaxed text-gray-600">
                          {t(comparison.alternative)}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="rostering-roi-heading"
        className="relative isolate overflow-hidden bg-[#141B3F] py-16 text-white md:py-24"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 300 620"
          fill="none"
          stroke="currentColor"
          strokeWidth="22"
          className="pointer-events-none absolute -right-32 top-1/2 -z-10 h-[145%] min-h-[800px] w-auto -translate-y-1/2 -scale-x-100 text-[#355486]/45 md:-right-24"
        >
          <rect x="11" y="11" width="278" height="128" rx="64" />
          <rect x="11" y="231" width="178" height="128" rx="64" />
          <circle cx="60" cy="530" r="49" />
        </svg>
        <Container className="max-w-[85rem]">
          <div className="text-center lg:text-left">
            <h2
              id="rostering-roi-heading"
              className={`scroll-mt-24 ${sectionHeadingClass}`}
            >
              Real impact. Backed by results.
            </h2>
            <p className="mx-auto mt-5 max-w-4xl text-balance text-base leading-relaxed text-white/90 lg:mx-0">
              {t("The proof is in the results. Here's what organisations have achieved with RosterLab.")}
            </p>
          </div>
          <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16 xl:gap-20">
            <div className="min-w-0 text-center lg:text-left">
                <ul className="grid gap-6 sm:grid-cols-3 sm:gap-5">
                  {[
                    { value: "~90%", label: "less time spent on rostering" },
                    { value: "~5%", label: "improvement in staffing efficiency" },
                    { value: "~10%", label: "increase in employee satisfaction" },
                  ].map(({ value, label }) => (
                    <li
                      key={label}
                      className="py-2"
                    >
                      <span className="block text-[2.5rem] font-medium leading-none tracking-tight text-[#93C5FD] md:text-5xl lg:text-[2.5rem] xl:text-5xl">
                        {value}
                      </span>
                      <span className="mx-auto mt-3 block text-pretty text-base leading-relaxed text-white/90 sm:mt-2 sm:max-w-[12rem] sm:text-balance lg:mx-0">
                        {t(label)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 md:mt-6">
                  <InlineCtaLink
                    href={href("/tools/roi-calculator")}
                    label="Calculate your ROI"
                    onDark
                    className="text-[#93C5FD] hover:text-white focus-visible:text-white"
                    analyticsLocation={analyticsLocation}
                    analyticsProperties={{
                      cta_type: "roi_calculator",
                      page_name: analyticsLocation,
                      section: "roi",
                    }}
                  />
                </div>
            </div>
            <RoiTestimonials analyticsLocation={`${analyticsLocation} ROI`} />
          </div>
        </Container>
      </section>

      <section
        aria-label="Customer case studies"
        className="bg-white py-16 md:py-24"
      >
        <Container className="max-w-[85rem]">
          <EnterpriseCaseStudies stories={stories} isUS={isUS} />
        </Container>
      </section>

      <ImplementationBenefits
        heading={t("Specialist expertise, with the essentials covered")}
        headingId="implementation-benefits-heading"
        headingClassName={sectionHeadingClass}
        containerClassName="max-w-[85rem]"
        tone="light-blue"
        cardDescriptionClassName="text-base text-slate-600"
        cards={implementationBenefits.map((benefit) => ({
          ...benefit,
          title: t(benefit.title),
          description: t(benefit.description),
        }))}
      >
        <div className="flex md:justify-end">
          <InlineCtaLink
            href={href("/enterprise")}
            label="Explore RosterLab for Enterprise"
            className="text-[#2B68C4] hover:text-[#1F2A5C]"
            analyticsLocation={analyticsLocation}
            analyticsProperties={{
              cta_type: "learn_more",
              page_name: analyticsLocation,
              section: "implementation_benefits",
            }}
          />
        </div>
      </ImplementationBenefits>

      {/* FAQ Section */}
      <section
        aria-labelledby="why-rosterlab-faq-heading"
        className="bg-white py-16 md:py-24"
      >
        <Container className="max-w-[85rem]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
            <div>
              <h2
                id="why-rosterlab-faq-heading"
                className={`text-[#1F2A5C] ${sectionHeadingClass}`}
              >
                Frequently asked questions
              </h2>
              <p className="mt-4 max-w-sm text-base text-gray-600 leading-relaxed">
                {t("Common questions about AI-powered rostering with RosterLab")}
              </p>
            </div>
            <EnterpriseFAQ
              items={[
                {
                  question:
                    "How is RosterLab different from other rostering software?",
                  answer:
                    "The biggest difference is how much of the rostering process RosterLab can take on. While many platforms offer digital roster building, templates and automated rule checks, RosterLab can generate entire rosters around complex and often competing workforce requirements. Our specialisation in healthcare also means we're equipped to solve clinical rostering challenges that standard scheduling tools simply weren't designed for.",
                },
                {
                  question: "Why is RosterLab particularly suited to healthcare?",
                  answer:
                    "Healthcare rostering is where our technology began. Years of working alongside clinical teams have shaped both the sophistication of our technology and our understanding of what makes a good clinical roster. It's this combination of technical and healthcare expertise that underpins RosterLab today.",
                },
                {
                  question:
                    "Can RosterLab accommodate our existing rostering rules?",
                  answer:
                    "Absolutely. One of RosterLab's strengths is the depth of its configurable rules engine. Rules can be set at the team, skill or individual staff level, with different priorities assigned to each requirement. Your team can determine what's non-negotiable and where there's flexibility to accommodate preferences.",
                },
                {
                  question:
                    "Can RosterLab support multiple departments across a hospital?",
                  answer: `Yes, and those departments don't need to roster in the same way. A nursing ward, an emergency department and a radiology service can each have their own staffing models, rules and rostering workflows within RosterLab. <a class="font-medium text-blue-700 underline underline-offset-4" href="${href("/industries/healthcare")}">See all the healthcare specialities we support</a>.`,
                },
                {
                  question: "Can I review and adjust AI-generated rosters?",
                  answer:
                    "Absolutely. You can review and adjust every AI-generated roster in RosterLab before it's published. The AI does the heavy lifting, while your team stays in control of the final roster.",
                },
                {
                  question: "How quickly can we see results with RosterLab?",
                  answer: `<p>Teams can expect to see measurable results from their very first roster. At one tertiary hospital emergency department in Sydney, RosterLab <a class="font-medium text-blue-700 underline underline-offset-4" href="${href("/case-studies/sydney-tertiary-hospital-saves-300-hours-with-ai-rostering")}">reduced the time spent rostering by 70%</a> on the first roster alone.</p>
                    <p class="mt-4">The extent of the savings will depend on the complexity of your rosters and how much manual work goes into creating and maintaining them today.</p>`,
                },
                {
                  question:
                    "Can RosterLab work with our existing payroll and workforce systems?",
                  answer: `RosterLab offers enterprise integrations and API access. We review your payroll, HR and reporting workflows with you to confirm the supported connections, export options and setup your team needs. <a class="font-medium text-blue-700 underline underline-offset-4" href="${href("/book-a-demo")}">Discuss your systems with our team</a>.`,
                },
                {
                  question: "What does getting started with RosterLab involve?",
                  answer: `<p>We start by understanding how your team currently rosters, including the rules, working arrangements and unwritten considerations that experienced roster managers account for.</p>
                    <p class="mt-4">Our implementation specialists work with you to translate these into RosterLab, test the generated rosters and refine the setup until it reflects the needs of your team.</p>`,
                },
              ].map(({ question, answer }) => ({
                question: t(question),
                answer: t(answer),
              }))}
            />
          </div>
        </Container>
      </section>

      <ClosingCta
        containerClassName="max-w-[85rem]"
        heading={t("Your next roster could be a whole lot easier")}
        headingId="why-rosterlab-cta-heading"
        description={t(
          "Bring us your toughest rostering challenges, and we'll show you how RosterLab can help.",
        )}
      >
        <Button
          href={demoHref}
          className="rounded-md bg-white px-7 py-3.5 text-base font-semibold text-[#1F2A5C] hover:bg-[#F4F6FB]"
        >
          Book a demo
        </Button>
      </ClosingCta>

      {/* Hidden Breadcrumb Schema for SEO */}

      <BreadcrumbSchema
        items={[{ name: "Home", url: href("/") }, { name: "Why Choose Us" }]}
      />
    </SiteLayout>
  );
}
