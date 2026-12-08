import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Start using RosterLab",
  robots: { index: false, follow: true },
};

export default function StartFreeLayout({ children }: { children: ReactNode }) {
  return children;
}
