import { getUSPath, withHreflang } from "@/components/seo/HreflangTags";

const TITLE = "General Medicine Rostering Software | RosterLab";
const DESCRIPTION =
  "AI-powered General Medicine rostering software. Coordinate medical teams, maintain clinical cover and generate fair, compliant rosters with less admin.";
const PATH = "/industries/healthcare/general-medicine-rostering";
const OG_IMAGE = "/images/og-images/IndustryHealthcare.png";

export function getMedicineMetadata(isUS = false) {
  const path = isUS ? getUSPath(PATH)! : PATH;
  const title = isUS
    ? "General Medicine Scheduling Software | RosterLab"
    : TITLE;
  const description = isUS
    ? "AI-powered General Medicine scheduling software. Coordinate medical teams, maintain clinical coverage and generate fair, compliant schedules with less admin."
    : DESCRIPTION;

  return withHreflang(
    {
      title,
      description,
      alternates: { canonical: `https://rosterlab.com${path}` },
      openGraph: {
        title,
        description,
        type: "website",
        url: `https://rosterlab.com${path}`,
        images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [OG_IMAGE],
      },
    },
    path,
  );
}
