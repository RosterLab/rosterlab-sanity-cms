import { Metadata } from "next";
import StaffRosteringInteractiveDemoClient from "./client";
import PageWrapper from "./PageWrapper";
import { withHreflang } from "@/components/seo/HreflangTags";

export const metadata: Metadata = withHreflang(
  {
    title: "Interactive Demo - Try AI Rostering Free",
    description:
      "Explore RosterLab’s interactive demo. See how AI builds fair staff rosters in minutes and highlights unmet staffing or skill requirements for review.",
    alternates: {
      canonical: "https://rosterlab.com/staff-rostering-interactive-demo",
    },
    openGraph: {
      title: "Interactive Demo - RosterLab",
      description:
        "Explore RosterLab’s interactive demo. See how AI builds fair staff rosters in minutes and highlights unmet staffing or skill requirements for review.",
      type: "website",
      url: "https://rosterlab.com/staff-rostering-interactive-demo",
      images: [
        {
          url: "/images/og-images/InteractiveDemo.png",
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Interactive Demo - RosterLab",
      description:
        "Explore RosterLab’s interactive demo. See how AI builds fair staff rosters in minutes and highlights unmet staffing or skill requirements for review.",
      images: ["/images/og-images/InteractiveDemo.png"],
    },
  },
  "/staff-rostering-interactive-demo",
);

export default function StaffRosteringInteractiveDemo() {
  return (
    <PageWrapper>
      <StaffRosteringInteractiveDemoClient />
    </PageWrapper>
  );
}
