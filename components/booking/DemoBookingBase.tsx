"use client";

import { useEffect, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import SiteLayout from "@/components/layout/SiteLayout";
import { useCalendlyWidget } from "@/lib/hooks";
import { trackDemoBookingComplete } from "@/lib/analytics/events/conversion-events";
import { analytics } from "@/components/analytics/tracking";
import { useRouter } from "next/navigation";
import TrustedBy from "@/components/sections/TrustedBy";
import DemoRequestForm from "./DemoRequestForm";
import { useMarketAccess } from "@/components/market-access/MarketAccessProvider";
import { markDemoBooked } from "@/lib/analytics/user-behavior-tracker";
import { BRAND_GRADIENT_TEXT } from "@/lib/brand";
import { runBestEffort } from "@/lib/analytics/best-effort";

const INITIAL_EMBED_HEIGHT = "var(--calendly-embed-height, 700px)";
const MIN_EMBED_HEIGHT_PX = 480;

interface CalendlyMessage {
  event?: string;
  payload?: {
    height?: string;
    event?: { uri?: string };
    invitee?: { email?: string; name?: string };
  };
}

interface RegionalContent {
  title: string;
  description?: string;
  terminology: {
    expert: string; // "Scheduling Expert" or "Rostering Expert"
  };
  links: {
    meetingConfirmed: string;
  };
  calendlyUrls: {
    standard: string;
    usExtended: string;
  };
}

interface DemoBookingBaseProps {
  region: "us" | "global";
  regionalContent: RegionalContent;
  className?: string;
  showTrustedBy?: boolean;
}

export default function DemoBookingBase({
  region,
  regionalContent,
  className = "",
  showTrustedBy = false,
}: DemoBookingBaseProps) {
  const { status: marketAccessStatus, decision } = useMarketAccess();
  // Height reported by the Calendly iframe; null until the first event.
  const [reportedHeight, setReportedHeight] = useState<number | null>(null);
  const embedHeight = reportedHeight ?? INITIAL_EMBED_HEIGHT;
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const completed = useRef(false);
  const router = useRouter();
  // Restricted countries, and any visitor whose decision could not be
  // resolved, get the request form in place of the calendar.
  const showsRequestForm =
    marketAccessStatus !== "loading" &&
    (decision === null || decision.demo === "request_review");
  const canViewCalendar =
    marketAccessStatus === "ready" &&
    decision !== null &&
    decision.demo !== "request_review";
  const selectedCalendlyUrl =
    decision?.demo === "us_24_7"
      ? regionalContent.calendlyUrls.usExtended
      : regionalContent.calendlyUrls.standard;

  const { calendlyUrl, shouldLoadWidget, widgetContainerRef } =
    useCalendlyWidget(canViewCalendar ? selectedCalendlyUrl : "");

  // Track page load and UTM parameters
  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const utmSource = urlParams.get("utm_source");
      const utmMedium = urlParams.get("utm_medium");
      const utmCampaign = urlParams.get("utm_campaign");
      const utmContent = urlParams.get("utm_content");

      // Track demo page view with UTM parameters
      analytics.track("demo_page_viewed", {
        utm_source: utmSource || undefined,
        utm_medium: utmMedium || undefined,
        utm_campaign: utmCampaign || undefined,
        utm_content: utmContent || undefined,
        page_location: window.location.pathname,
        page_url: window.location.href,
      });
    }
  }, []);

  useEffect(() => {
    if (shouldLoadWidget && calendlyUrl) {
      window.rlTracker?.formStart("book-demo");
    }
  }, [shouldLoadWidget, calendlyUrl]);

  useEffect(() => {
    if (!calendlyUrl || !shouldLoadWidget) return;
    const calendlyOrigin = new URL(calendlyUrl).origin;

    function onCalendlyMessage(event: MessageEvent<CalendlyMessage>) {
      if (
        event.origin !== calendlyOrigin ||
        event.source !== iframeRef.current?.contentWindow
      )
        return;

      const { event: eventName, payload } = event.data ?? {};
      if (eventName === "calendly.page_height") {
        const height = Number.parseInt(payload?.height ?? "", 10);
        if (Number.isFinite(height)) {
          setReportedHeight(Math.max(height, MIN_EMBED_HEIGHT_PX));
        }
        return;
      }
      if (eventName !== "calendly.event_scheduled" || completed.current) return;
      completed.current = true;

      runBestEffort("Calendly booking completion", () => {
        markDemoBooked();
        window.rlTracker?.formSubmit("book-demo");
        const params = new URLSearchParams(window.location.search);
        const email = payload?.invitee?.email;
        const name = payload?.invitee?.name;
        if (email) {
          const [firstName, ...lastNames] = name?.split(" ") ?? [];
          analytics.identify(email, {
            email,
            firstName,
            lastName: lastNames.join(" ") || undefined,
          });
        }
        trackDemoBookingComplete(
          {
            form_guid: payload?.event?.uri || "calendly-demo",
            organizer_name: "RosterLab Team",
            is_meeting_paid: false,
            meeting_date: new Date().toISOString(),
            duration_minutes: 30,
            meeting_type: "demo",
            page_location: window.location.pathname,
            user_email: email,
            user_name: name,
            utm_source: params.get("utm_source") || "direct",
            utm_medium: params.get("utm_medium") || undefined,
            utm_campaign: params.get("utm_campaign") || undefined,
            utm_content: params.get("utm_content") || undefined,
          },
          { email, name },
        );
      });
      router.push(regionalContent.links.meetingConfirmed);
    }

    window.addEventListener("message", onCalendlyMessage);
    return () => window.removeEventListener("message", onCalendlyMessage);
  }, [
    calendlyUrl,
    shouldLoadWidget,
    regionalContent.links.meetingConfirmed,
    router,
  ]);

  return (
    <SiteLayout>
      {/* `min-h-screen` only where the calendar goes: it reserves room for the
          Calendly embed, and the much shorter request form would otherwise be
          followed by a screen's worth of dead space above the footer. */}
      <div
        className={`pt-16 bg-gradient-to-b from-blue-50 to-white ${
          showsRequestForm ? "" : "min-h-screen"
        } ${className}`}
      >
        <Container>
          {/* Header */}
          <div className="text-center">
            <h1 className="text-[40px] sm:text-5xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight">
              {showsRequestForm ? (
                <>
                  {region === "us" ? "Request a" : "Request for a"}{" "}
                  {/* Brand gradient clipped to the word. `pr-[0.08em]` keeps
                      the italic's overhang inside the clip box, which would
                      otherwise shave the d. */}
                  <span
                    className="bg-clip-text pr-[0.08em] italic text-transparent"
                    style={{ backgroundImage: BRAND_GRADIENT_TEXT }}
                  >
                    {region === "us" ? "personalized" : "personalised"}
                  </span>{" "}
                  demo
                </>
              ) : (
                regionalContent.title
              )}
            </h1>
            {regionalContent.description ? (
              <p className="mx-auto mb-4 max-w-2xl text-lg text-gray-600">
                {regionalContent.description}
              </p>
            ) : null}
          </div>

          {marketAccessStatus === "loading" ? (
            <div className="flex min-h-[420px] items-center justify-center rounded-lg bg-gray-50">
              <div role="status" className="text-center">
                <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600" />
                <p className="text-gray-600">Checking demo availability…</p>
              </div>
            </div>
          ) : decision?.demo === "request_review" || !decision ? (
            <div className="pb-12 pt-10 sm:pt-14">
              <DemoRequestForm
                interactiveDemoHref={
                  region === "us"
                    ? "/us/product-tour"
                    : "/staff-rostering-interactive-demo"
                }
                decision={
                  decision ?? {
                    policyVersion: "unavailable",
                    countryCode: null,
                    freeSignup: "hide",
                    demo: "request_review",
                    reasonCode: "unknown_country",
                  }
                }
              />
            </div>
          ) : (
            <div
              ref={widgetContainerRef}
              data-posthog-no-capture
              className="relative -mx-4 sm:mx-0"
            >
              {shouldLoadWidget && calendlyUrl ? (
                <iframe
                  ref={iframeRef}
                  title="RosterLab demo booking calendar"
                  src={calendlyUrl}
                  className="block w-full border-0"
                  style={{ height: embedHeight }}
                />
              ) : (
                <div
                  className="flex items-center justify-center bg-gray-50 rounded-lg"
                  style={{ height: INITIAL_EMBED_HEIGHT }}
                >
                  <div role="status" className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600">Loading calendar...</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </Container>

        {showTrustedBy && <TrustedBy />}
      </div>
    </SiteLayout>
  );
}
