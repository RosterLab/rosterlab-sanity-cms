import { useState, useEffect, useRef } from "react";
import {
  getCurrentTouchData,
  getFirstTouchData,
} from "@/lib/analytics/utm-tracker";
import { analytics } from "@/components/analytics/tracking";
import {
  buildCalendlyUrl,
  redactRoutingPrefillUrl,
  getRoutingAnswers,
} from "@/lib/calendly/routing-prefill";

export function useCalendlyWidget(baseUrl: string) {
  const [calendlyUrl, setCalendlyUrl] = useState("");
  const [isNear, setIsNear] = useState(false);
  const widgetContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!baseUrl) return;
    // Get UTM parameters - prioritize first-touch (original source) over current-touch
    // This ensures bookings are attributed to the marketing channel that brought the user
    const firstTouch = getFirstTouchData();
    const currentTouch = getCurrentTouchData();

    // Use first-touch attribution if available (where user originally came from)
    // Otherwise fall back to current-touch (current page attribution)
    const attribution = firstTouch || currentTouch;

    // Get previous page from sessionStorage (page user was on before current page)
    let previousPage: string | null = null;
    try {
      previousPage = sessionStorage.getItem("rl_previous_page");
    } catch {
      // SessionStorage not available
    }

    // Build params with UTM tracking for proper channel attribution in GA4
    const params = new URLSearchParams({
      // UTM params - automatically passed to GA4 by Calendly
      ...(attribution.utm_source && {
        utm_source: attribution.utm_source,
      }),
      ...(attribution.utm_medium && {
        utm_medium: attribution.utm_medium,
      }),
      ...(attribution.utm_campaign && {
        utm_campaign: attribution.utm_campaign,
      }),
      ...(attribution.utm_term && { utm_term: attribution.utm_term }),
      ...(attribution.utm_content && {
        utm_content: attribution.utm_content,
      }),
      // Custom params - available in Calendly data but not automatically sent to GA4
      ...(currentTouch.session_id && { session_id: currentTouch.session_id }),
      ...(previousPage && { last_page: previousPage }),
      ...(currentTouch.referrer && {
        referrer: redactRoutingPrefillUrl(currentTouch.referrer),
      }),
      utm_content: analytics.getDeviceId() || "no_anon_id",
      hide_gdpr_banner: "1",
      embed_type: "Inline",
      embed_domain: window.location.hostname,
    });

    setCalendlyUrl(
      buildCalendlyUrl(
        baseUrl,
        Object.fromEntries(params),
        getRoutingAnswers(),
      ),
    );
  }, [baseUrl]);

  useEffect(() => {
    if (!baseUrl) return;
    const node = widgetContainerRef.current;
    if (
      window.innerWidth < 768 ||
      typeof IntersectionObserver === "undefined" ||
      !node
    ) {
      setIsNear(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [baseUrl]);

  return {
    calendlyUrl,
    shouldLoadWidget: Boolean(baseUrl) && isNear,
    widgetContainerRef,
  };
}
