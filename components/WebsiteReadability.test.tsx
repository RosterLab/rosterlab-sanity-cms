/** @jest-environment-options {"customExportConditions":["node","node-addons"]} */
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Pricing from "@/app/pricing/page";
import USPricing from "@/app/us/pricing/page";
import ProductTour from "@/app/staff-rostering-interactive-demo/client";
import USProductTour from "@/app/us/product-tour/client";
import BenefitsNew, { BENEFIT_TABS_AU } from "./sections/BenefitsNew";
import CapabilitiesSection, {
  CAPABILITIES_AU,
} from "./sections/CapabilitiesSection";
import OttoSection, { OTTO_COPY_AU } from "./sections/OttoSection";

jest.mock("@/components/layout/SiteLayout", () => ({
  __esModule: true,
  default: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));

jest.mock("next/navigation", () => ({
  ...jest.requireActual("next/navigation"),
  useRouter: () => ({}),
}));

function initialDocument(page: ReactNode) {
  return new DOMParser().parseFromString(
    renderToStaticMarkup(page),
    "text/html",
  );
}

test.each([Pricing, USPricing])(
  "pricing exposes feature availability in initial HTML",
  (Page) => {
    const document = initialDocument(<Page />);
    const rows = Array.from(document.querySelectorAll("tr"));
    const openShiftRows = rows.filter(
      (row) =>
        row.querySelector('th[scope="row"]')?.textContent === "Open shifts",
    );

    expect(openShiftRows.length).toBeGreaterThan(0);
    for (const row of openShiftRows) {
      expect(
        Array.from(row.querySelectorAll("td"), (cell) => cell.textContent),
      ).toEqual(["Not included", "Included", "Included"]);
    }
    const integrations = rows.find(
      (row) =>
        row.querySelector('th[scope="row"]')?.textContent === "Integrations",
    );
    expect(integrations?.lastElementChild?.textContent).toBe(
      "Available on request",
    );
    expect(document.body.textContent).toContain("$20/user");
  },
);

test.each([ProductTour, USProductTour])(
  "the tour includes a native HTML walkthrough",
  (Page) => {
    const document = initialDocument(<Page />);
    expect(document.querySelectorAll("section ol > li")).toHaveLength(5);
    expect(document.querySelector("iframe")?.title).toBe(
      "Interactive RosterLab product walkthrough",
    );
  },
);

test("responsive homepage sections render just one copy of each description", () => {
  const document = initialDocument(
    <>
      <BenefitsNew />
      <CapabilitiesSection />
      <OttoSection />
    </>,
  );
  const paragraphs = Array.from(
    document.querySelectorAll("p, button > span"),
    (element) => element.textContent,
  );
  for (const { description } of [
    ...BENEFIT_TABS_AU,
    ...CAPABILITIES_AU,
    ...OTTO_COPY_AU.features,
  ]) {
    expect(paragraphs.filter((text) => text === description)).toHaveLength(1);
  }
});
