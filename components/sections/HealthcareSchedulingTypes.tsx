import Link from "next/link";
import { PiArrowRightBold } from "react-icons/pi";
import Container from "@/components/ui/Container";

const options = {
  global: {
    heading: "More healthcare rostering solutions",
    links: [
      { label: "On-call rostering", href: "/type/on-call-roster" },
      {
        label: "Telehealth staff rostering",
        href: "/industries/healthcare/telehealth-rostering",
      },
      { label: "Long-term roster planning", href: "/type/long-roster" },
    ],
  },
  us: {
    heading: "More healthcare scheduling solutions",
    links: [
      { label: "On-call scheduling", href: "/us/type/on-call-scheduling" },
      {
        label: "Telehealth staff scheduling",
        href: "/us/industries/healthcare/telehealth-scheduling",
      },
      {
        label: "Long-term schedule planning",
        href: "/us/type/long-term-schedule-planning",
      },
    ],
  },
};

export default function HealthcareSchedulingTypes({
  market,
}: {
  market: keyof typeof options;
}) {
  const { heading, links } = options[market];

  return (
    <section
      aria-labelledby="healthcare-scheduling-types-heading"
      className="bg-[#F4F6FB] py-16 md:py-20"
    >
      <Container>
        <h2
          id="healthcare-scheduling-types-heading"
          className="text-center text-3xl font-bold text-gray-900 md:text-4xl"
        >
          {heading}
        </h2>
        <ul className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-3">
          {links.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex h-full items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-5 py-4 font-semibold text-blue-700 hover:border-blue-300 hover:text-blue-800"
              >
                {label}
                <PiArrowRightBold
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
