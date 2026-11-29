import { getUSPath, withHreflang } from "@/components/seo/HreflangTags";
import { ottoText } from "./otto-copy";

const globalPath = "/feature/ai-staff-rostering-assistant";

export function ottoMetadata(isUS = false) {
  const pathname = isUS ? (getUSPath(globalPath) ?? globalPath) : globalPath;
  const canonical = `https://rosterlab.com${pathname}`;
  const socialImage = isUS ? "/images/og-images/otto-social-us.jpg" : "/images/og-images/otto-social-global.jpg";
  const imageAlt = ottoText("Meet Otto, RosterLab’s AI rostering assistant. Otto answers who can cover Friday night.", isUS);
  const title = ottoText("Otto, Your AI Staff Rostering Assistant", isUS);
  const description = ottoText(
    "Roster smarter with Otto, RosterLab’s AI rostering assistant. Get instant answers, find solutions to staffing challenges and tackle complex tasks simply by asking.",
    isUS,
  );

  return withHreflang(
    {
      title,
      description,
      alternates: { canonical },
      openGraph: {
        type: "website",
        url: canonical,
        title: `${title} - RosterLab`,
        description,
        images: [{ url: socialImage, type: "image/jpeg", width: 1200, height: 630, alt: imageAlt }],
      },
      twitter: {
        card: "summary_large_image",
        title: `${title} - RosterLab`,
        description,
        images: [{ url: socialImage, alt: imageAlt }],
      },
    },
    pathname,
  );
}
