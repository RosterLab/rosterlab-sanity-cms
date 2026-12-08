import type { ReactNode } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import BookDemo from "@/app/book-a-demo/client";
import USBookDemo from "@/app/us/book-a-demo/client";
import { useMarketAccess } from "@/components/market-access/MarketAccessProvider";
import { analytics } from "@/components/analytics/tracking";
import { trackDemoBookingComplete } from "@/lib/analytics/events/conversion-events";

const push = jest.fn();
jest.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
jest.mock("@/components/layout/SiteLayout", () => ({
  __esModule: true,
  default: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));
jest.mock("@/components/analytics/tracking", () => ({
  analytics: {
    track: jest.fn(),
    identify: jest.fn(),
    getDeviceId: () => "test",
  },
}));
jest.mock("@/lib/analytics/events/conversion-events", () => ({
  trackDemoBookingComplete: jest.fn(),
}));
jest.mock("@/lib/analytics/user-behavior-tracker", () => ({
  markDemoBooked: jest.fn(),
}));
jest.mock("@/components/market-access/MarketAccessProvider", () => ({
  useMarketAccess: jest.fn(),
}));

beforeEach(() => {
  jest.clearAllMocks();
  jest.replaceProperty(window, "innerWidth", 390);
  jest.mocked(useMarketAccess).mockReturnValue({
    status: "ready",
    canSignUpFree: true,
    decision: {
      policyVersion: "test",
      countryCode: "US",
      freeSignup: "show",
      demo: "us_24_7",
      reasonCode: "us",
    },
  });
});

afterEach(() => jest.restoreAllMocks());

test.each([
  [BookDemo, "/meeting-confirmed"],
  [USBookDemo, "/us/meeting-confirmed"],
])(
  "sends a confirmed mobile booking to its regional receipt",
  async (Page, receipt) => {
    render(<Page />);
    const frame = (await screen.findByTitle(
      "RosterLab demo booking calendar",
    )) as HTMLIFrameElement;
    const calendar = new URL(frame.src);
    expect(calendar.searchParams.get("embed_type")).toBe("Inline");

    const data = {
      event: "calendly.event_scheduled",
      payload: { event: { uri: "test-booking" } },
    };
    const message = (origin: string, source: MessageEventSource | null) =>
      window.dispatchEvent(
        new MessageEvent("message", { origin, source, data }),
      );

    act(() => {
      message("https://example.test", frame.contentWindow);
      message(calendar.origin, window);
    });
    expect(push).not.toHaveBeenCalled();

    jest.mocked(trackDemoBookingComplete).mockImplementationOnce(() => {
      throw new Error("analytics unavailable");
    });
    jest.spyOn(console, "warn").mockImplementation(() => undefined);
    act(() => {
      message(calendar.origin, frame.contentWindow);
      message(calendar.origin, frame.contentWindow);
    });
    expect(trackDemoBookingComplete).toHaveBeenCalledTimes(1);
    expect(push).toHaveBeenCalledTimes(1);
    expect(push).toHaveBeenCalledWith(receipt);
  },
);

test("keeps the request form available when market access is unavailable", () => {
  jest.mocked(useMarketAccess).mockReturnValue({
    status: "error",
    canSignUpFree: false,
    decision: null,
  });
  render(<USBookDemo />);
  expect(screen.getByRole("textbox", { name: /work email/i })).toBeTruthy();
  expect(screen.queryByTitle("RosterLab demo booking calendar")).toBeNull();
});

test("submits a local demo request even if analytics fails after acceptance", async () => {
  jest.mocked(useMarketAccess).mockReturnValue({
    status: "error",
    canSignUpFree: false,
    decision: null,
  });
  const originalFetch = global.fetch;
  const submit = jest.fn().mockResolvedValue({ ok: true });
  global.fetch = submit;
  try {
    render(<USBookDemo />);
    for (const [label, value] of [
      [/^name/i, "Mobile Test"],
      [/work email/i, "qa@example.test"],
      [/company name/i, "Test Hospital"],
      [/scheduling challenges/i, "Testing the local request path"],
    ] as const) {
      fireEvent.change(screen.getByRole("textbox", { name: label }), {
        target: { value },
      });
    }
    for (const [label, option] of [
      [/which industry/i, "Nursing & Midwifery"],
      [/size of your roster/i, "51 - 100 staff"],
      [/role in this decision/i, "I make the decision"],
    ] as const) {
      fireEvent.click(screen.getByRole("combobox", { name: label }));
      fireEvent.click(screen.getByRole("option", { name: option }));
    }
    jest.mocked(analytics.identify).mockImplementationOnce(() => {
      throw new Error("blocked");
    });
    jest.spyOn(console, "warn").mockImplementation(() => undefined);
    const form = screen
      .getByRole("textbox", { name: /work email/i })
      .closest("form");
    if (!form) throw new Error("Missing demo request form");
    fireEvent.submit(form);
    expect(
      await screen.findByRole("heading", { name: "Request received" }),
    ).toBeTruthy();
    expect(submit).toHaveBeenCalledWith(
      "/api/demo-request",
      expect.objectContaining({
        method: "POST",
        body: expect.stringContaining("qa@example.test"),
      }),
    );
  } finally {
    global.fetch = originalFetch;
  }
});
