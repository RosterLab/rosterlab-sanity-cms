import { getUSPath, withHreflang } from "@/components/seo/HreflangTags";

const TITLE = "General and internal medicine rostering software | RosterLab";
const DESCRIPTION =
  "Simplify rostering for general and internal medicine with RosterLab. Coordinate ward rotations, specialist clinics and on-call duties with fairer workloads.";
const PATH = "/industries/healthcare/general-and-internal-medicine-rostering";
const OG_IMAGE = "/images/og-images/IndustryHealthcare.png";

export function getMedicineMetadata(isUS = false) {
  const path = isUS ? getUSPath(PATH)! : PATH;
  const title = isUS
    ? "General & internal medicine scheduling software | RosterLab"
    : TITLE;
  const description = isUS
    ? "Simplify scheduling for general and internal medicine with RosterLab. Plan inpatient rotations, specialty clinics and on-call duties with fairer workloads."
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
