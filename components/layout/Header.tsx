"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { getResourcesNavigation } from "./resources-navigation";

import { HiMenu, HiX, HiChevronDown, HiUser } from "react-icons/hi";
import { PiSparkleFill } from "react-icons/pi";
import { trackSmartButtonClick } from "@/components/analytics/tracking";
import { FREE_SIGNUP_GATE_CLASS } from "@/lib/market-access/client-gate";
import DemoCtaLabel from "@/components/market-access/DemoCtaLabel";

/**
 * True once the page has been scrolled away from the top, which the header
 * uses to stretch full-bleed and tighten vertically.
 *
 * Hysteresis (on at 48px, off at 16px) rather than a single threshold — with
 * one boundary, a scroll that lands right on it flips the state every frame
 * and the bar visibly buzzes.
 */
const useCondenseOnScroll = () => {
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      setCondensed((was) => {
        const y = window.scrollY;
        if (was) return y > 16;
        return y > 48;
      });
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };

    read(); // a reload partway down the page should start condensed
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return condensed;
};

/**
 * Timing for the bar condensing on scroll (height, width and logo together),
 * slow and eased at both ends so the bar settles rather than snaps.
 */
const CONDENSE_MOTION =
  "motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.65,0,0.35,1)]";

/**
 * Marks the hero a header with `blueOverHero` sits over. The hero
 * carries it as a data attribute; the header looks it up rather than taking a
 * ref, because the hero renders inside the page and the header in the layout.
 */
export const HEADER_OVERLAY_ATTR = "data-header-overlay";

/**
 * The bar's full (uncondensed) height. The hero hand-off is measured against
 * this rather than the bar's live height: the bar only condenses once it has
 * turned white, and measuring the 60px bar would put the hero edge back
 * "below" it, flipping it straight back to blue in a loop.
 */
const HEADER_FULL_HEIGHT = 80;

/**
 * True while the marked hero's bottom edge is still below the full-height
 * bar — that is, while the bar is over the hero's blue rather than the page
 * beneath it. Starts true when enabled, so the first paint is already blue.
 */
const useOverHero = (enabled: boolean) => {
  const [over, setOver] = useState(enabled);

  useEffect(() => {
    if (!enabled) {
      setOver(false);
      return;
    }
    let frame = 0;
    const read = () => {
      frame = 0;
      const hero = document.querySelector(`[${HEADER_OVERLAY_ATTR}]`);
      setOver(
        !!hero && hero.getBoundingClientRect().bottom > HEADER_FULL_HEIGHT,
      );
    };
    const onChange = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);
    return () => {
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return over;
};

interface SubMenuItem {
  staffGroup?: boolean;
  title: string;
  link: string;
  description?: string;
  showAiIcon?: boolean;
  group?: "Mini Tools" | "Templates" | "Games";
}

function ProductFeatureLabel({ item }: { item: SubMenuItem }) {
  return item.showAiIcon ? (
    <span className="inline-flex items-center gap-1.5">
      {item.title}
      <PiSparkleFill
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 text-[#69A5EF]"
      />
    </span>
  ) : (
    item.title
  );
}

interface NavItem {
  title: string;
  link?: string;
  subItems?: SubMenuItem[];
}

interface HeaderProps {
  navItems?: NavItem[];
  /** Optional destination for pages with a specific demo booking flow. */
  demoHref?: string;
  /**
   * Set on routes whose hero is the flat blue field below `lg` (the industry
   * pages, see `IndustryHero`). The bar paints itself that same blue and
   * flips the logo and menu button to white, so the two read as one surface.
   * Only while the page is at the top: once scrolled, the bar is over
   * ordinary white content and has to go back to being opaque white.
   */
  onHeroBackground?: boolean;
  heroBackgroundClassName?: string;
  /**
   * Set on the home pages, whose `LandingHero` tucks up under the bar. The bar
   * is the hero blue with white text and logo, at full size, until the hero
   * has scrolled past it; then it turns white and condenses.
   */
  blueOverHero?: boolean;
}

/**
 * Kept in step with `PANEL_FILL` in `IndustryHero` and `HERO_BLUE` in
 * `LandingHero` by hand — the hero is a
 * server component, so importing the value would drag it into this client
 * bundle. If one changes, change the other.
 */
const HERO_BLUE = "bg-[#3779DD]";

/**
 * The hero dots, carried up through the bar so the blue reads as one surface
 * rather than a plain band above a dotted one.
 *
 * The offset is what keeps the two in one rhythm. The hero starts at the
 * bottom of the 80px bar and tiles from its own origin, putting dot centres
 * at 89px, 107px, ... in page coordinates; stepping back by 18px lands the
 * bar's rows at 17px, 35px, 53px, 71px, so the tile has to start at 8px. If
 * the bar's uncondensed height ever changes, this changes with it.
 */
const HERO_DOTS =
  "bg-[radial-gradient(circle,rgba(255,255,255,0.10)_1.2px,transparent_1.2px)] bg-[length:18px_18px] bg-[position:0_8px]";

const DROPDOWN_CLOSE_DELAY_MS = 250;
const NAVIGATION_PROGRESS_DELAY_MS = 120;

type DesktopNavigationLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "onNavigate" | "replace" | "scroll"
> & {
  href: string;
  navigate: (href: string) => void;
};

function DesktopNavigationLink({
  href,
  navigate,
  ...props
}: DesktopNavigationLinkProps) {
  return (
    <Link
      {...props}
      href={href}
      onNavigate={(event) => {
        event.preventDefault();
        navigate(href);
      }}
    />
  );
}

export default function Header({
  navItems = [],
  demoHref,
  onHeroBackground = false,
  heroBackgroundClassName = HERO_BLUE,
  blueOverHero = false,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [showNavigationProgress, setShowNavigationProgress] = useState(false);
  const [isNavigating, startNavigation] = useTransition();
  const router = useRouter();
  const desktopNav = useRef<HTMLDivElement>(null);
  const pinnedDropdown = useRef<string | null>(null);
  const dropdownCloseTimer = useRef<number | undefined>(undefined);

  const cancelDropdownClose = useCallback(() => {
    window.clearTimeout(dropdownCloseTimer.current);
  }, []);

  const closeDropdown = useCallback(() => {
    cancelDropdownClose();
    pinnedDropdown.current = null;
    setActiveDropdown(null);
  }, [cancelDropdownClose]);

  useEffect(() => cancelDropdownClose, [cancelDropdownClose]);

  useEffect(() => {
    if (!activeDropdown) return;

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !desktopNav.current?.contains(event.target)
      ) {
        closeDropdown();
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      const nav = desktopNav.current;
      if (nav?.contains(document.activeElement)) {
        nav
          .querySelector<HTMLButtonElement>('button[aria-expanded="true"]')
          ?.focus();
      }
      event.preventDefault();
      closeDropdown();
    };

    document.addEventListener("pointerdown", closeOnOutsidePress);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeDropdown, closeDropdown]);

  useEffect(() => {
    if (!isNavigating) {
      setShowNavigationProgress(false);
      return;
    }
    const timer = window.setTimeout(
      () => setShowNavigationProgress(true),
      NAVIGATION_PROGRESS_DELAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, [isNavigating]);

  const navigateFromDesktop = (href: string) => {
    closeDropdown();
    startNavigation(() => router.push(href));
  };

  // Determine if this is a US page by checking if navItems contain US-specific links
  const isUSVersion = navItems.some(
    (item) =>
      item.link?.includes("/us/") ||
      item.subItems?.some((sub) => sub.link.includes("/us/")),
  );
  const logoLink = isUSVersion ? "/us" : "/";
  const contactLink = isUSVersion ? "/us/contact" : "/contact";
  const demoLink =
    demoHref ?? (isUSVersion ? "/us/book-a-demo" : "/book-a-demo");

  const defaultNavItems: NavItem[] = [
    {
      title: "Product",
      subItems: [
        {
          title: "AI Staff Scheduling",
          link: "/solutions/ai-roster-generator",
        },
        {
          title: "Free Staff Scheduling Tool",
          link: "/solutions/free-staff-rostering-software",
        },
        {
          title: "Staff Mobile App",
          link: "/solutions/staff-roster-mobile-app",
        },
        {
          title: "Automated Scheduling",
          link: "/feature/automated-rostering",
        },
        {
          title: "Otto - AI Assistant",
          showAiIcon: true,
          link: "/feature/ai-staff-rostering-assistant",
        },
        { title: "Open Shifts", link: "/feature/open-shifts" },
        { title: "Shift Swaps", link: "/feature/shift-swaps" },
        { title: "Leave Requests", link: "/feature/leave-requests" },
        { title: "Staff Preferences", link: "/feature/self-scheduling" },
        { title: "Rescheduling", link: "/feature/re-rostering" },
        {
          title: "Rules Engine",
          link: "/feature/rules-engine",
        },
      ],
    },
    {
      title: "Solutions",
      subItems: [
        { title: "Healthcare", link: "/industries/healthcare" },
        {
          title: "Critical Care",
          link: "/industries/healthcare/critical-care-rostering",
        },
        {
          title: "Emergency Care",
          link: "/industries/healthcare/emergency-department-rostering",
        },
        { title: "Radiology", link: "/industries/healthcare/radiology" },
        {
          title: "Medicine",
          link: "/industries/healthcare/general-and-internal-medicine-rostering",
        },
        { title: "Aged Care", link: "/industries/healthcare/aged-care" },
        {
          title: "Veterinary",
          link: "/industries/healthcare/veterinary-rostering",
        },
        {
          title: "Nursing & Midwifery",
          staffGroup: true,
          link: "/industries/healthcare/nurse-rostering",
        },
        {
          title: "Junior Doctors",
          staffGroup: true,
          link: "/industries/healthcare/junior-medical-officer-rostering",
        },
        {
          title: "Senior Doctors",
          staffGroup: true,
          link: "/industries/healthcare/senior-medical-officer-rostering",
        },
        {
          title: "Allied Health",
          staffGroup: true,
          link: "/industries/healthcare/allied-health-rostering",
        },
      ],
    },
    { title: "Pricing", link: "/pricing" },
    getResourcesNavigation(),
    { title: "About", link: "/about" },
  ];

  const navigation = navItems.length > 0 ? navItems : defaultNavItems;
  // An open mobile menu drops down as a white sheet, so the bar above it goes
  // back to white with it.
  const overHero = useOverHero(blueOverHero) && !isMenuOpen;
  // Over the hero the bar holds its full size; it condenses once white.
  const condensed = useCondenseOnScroll() && !overHero;

  /*
    `lg` rather than the `xl` the nav itself switches at: the industry hero
    goes to its desktop layout at `lg`, and past that point there is no blue
    behind the bar to blend into — only the hamburger stays.
  */
  const seamless = onHeroBackground && !condensed;

  const navText = overHero
    ? "text-white hover:text-white/75"
    : "text-neutral-700 hover:text-blue-600";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 motion-safe:transition-[background-color,box-shadow]",
        CONDENSE_MOTION,
        overHero
          ? cn(HERO_BLUE, "shadow-none")
          : cn(
              seamless
                ? cn(
                    heroBackgroundClassName,
                    HERO_DOTS,
                    "lg:bg-white lg:bg-none",
                  )
                : "bg-white",
              seamless
                ? "shadow-none lg:shadow-sm"
                : condensed
                  ? "shadow-md"
                  : "shadow-sm",
            ),
      )}
      role="banner"
    >
      <nav
        className={cn(
          "container mx-auto px-4 sm:px-6 lg:px-8 motion-safe:transition-[max-width]",
          CONDENSE_MOTION,
        )}
        // No inline style at the top, so `.container` governs and the bar keeps
        // its per-breakpoint width. Once condensed we override to 100%, and the
        // computed max-width animates between the two.
        style={condensed ? { maxWidth: "100%" } : undefined}
        role="navigation"
        aria-label="Main navigation"
      >
        <div
          className={cn(
            "flex items-center justify-between motion-safe:transition-[height]",
            CONDENSE_MOTION,
            condensed ? "h-[60px]" : "h-20",
          )}
        >
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              href={logoLink}
              className="flex items-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <Image
                src="/images/rosterlab-logo.png"
                alt="RosterLab"
                width={501}
                height={125}
                sizes="180px"
                className={cn(
                  "w-auto motion-safe:transition-[height]",
                  CONDENSE_MOTION,
                  condensed ? "h-8" : "h-10",
                  // The logo is a PNG, so it is knocked out to flat white
                  // rather than swapped for a second asset.
                  seamless && "brightness-0 invert lg:filter-none",
                  overHero && "brightness-0 invert",
                )}
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div ref={desktopNav} className="hidden xl:block">
            <div className="ml-10 flex items-center xl:space-x-4 2xl:space-x-8">
              {navigation.map((item) => (
                <div
                  key={item.title}
                  className="relative group"
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "mouse" || !item.subItems) return;
                    if (pinnedDropdown.current) return;
                    cancelDropdownClose();
                    setActiveDropdown(item.title);
                  }}
                  onPointerLeave={(event) => {
                    if (
                      event.pointerType !== "mouse" ||
                      activeDropdown !== item.title
                    )
                      return;
                    if (pinnedDropdown.current === item.title) return;

                    // A diagonal path into the wider panel can briefly leave the trigger.
                    const itemElement = event.currentTarget;
                    cancelDropdownClose();
                    dropdownCloseTimer.current = window.setTimeout(() => {
                      if (!itemElement.contains(document.activeElement)) {
                        setActiveDropdown((current) =>
                          current === item.title ? null : current,
                        );
                      }
                    }, DROPDOWN_CLOSE_DELAY_MS);
                  }}
                  onBlur={(event) => {
                    if (
                      activeDropdown === item.title &&
                      !event.currentTarget.contains(event.relatedTarget)
                    ) {
                      closeDropdown();
                    }
                  }}
                >
                  {item.link ? (
                    <DesktopNavigationLink
                      navigate={navigateFromDesktop}
                      href={item.link}
                      className={cn(
                        navText,
                        "xl:px-2 2xl:px-3 py-2 text-sm font-medium transition-colors flex items-center",
                      )}
                    >
                      {item.title}
                    </DesktopNavigationLink>
                  ) : (
                    <button
                      className={cn(
                        navText,
                        "xl:px-2 2xl:px-3 py-2 text-sm font-medium transition-colors flex items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded",
                      )}
                      type="button"
                      onClick={() => {
                        if (pinnedDropdown.current === item.title) {
                          closeDropdown();
                          return;
                        }
                        cancelDropdownClose();
                        pinnedDropdown.current = item.title;
                        setActiveDropdown(item.title);
                      }}
                      aria-expanded={activeDropdown === item.title}
                      aria-controls={`${item.title.toLowerCase().replace(/\s+/g, "-")}-menu`}
                    >
                      {item.title}
                      {item.subItems && (
                        <HiChevronDown
                          className="ml-1 h-4 w-4"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  )}

                  {/* Dropdown Menu */}
                  {item.subItems && activeDropdown === item.title && (
                    <div
                      id={`${item.title.toLowerCase().replace(/\s+/g, "-")}-menu`}
                      className={cn(
                        "absolute top-full mt-0 bg-white rounded-lg shadow-xl border border-gray-200 z-[100] pointer-events-auto",
                        item.title === "Resources"
                          ? "left-0 w-[720px]"
                          : item.title === "Product" ||
                              item.title === "Solutions"
                            ? "left-0 w-[600px]"
                            : "left-0 w-64",
                      )}
                    >
                      {item.title === "Product" ? (
                        // Product dropdown layout
                        <div className="p-6">
                          <div className="grid grid-cols-2 gap-6">
                            {/* Core Solutions Column */}
                            <div>
                              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                                Core Solutions
                              </h3>
                              <div className="space-y-1">
                                {item.subItems?.slice(0, 3).map((subItem) => (
                                  <DesktopNavigationLink
                                    navigate={navigateFromDesktop}
                                    key={subItem.link}
                                    href={subItem.link}
                                    className="group block p-3 rounded-lg hover:bg-blue-50 transition-colors"
                                  >
                                    <div className="font-medium text-gray-900 group-hover:text-blue-600 mb-1">
                                      {subItem.title}
                                    </div>
                                    <div className="text-xs text-gray-600">
                                      {(subItem as any).description ||
                                        (subItem.title === "AI Staff Scheduling"
                                          ? "Automated schedules optimized for your team"
                                          : subItem.title ===
                                              "Free Staff Scheduling Tool"
                                            ? "Free digital scheduling tool"
                                            : subItem.title.includes(
                                                  "Mobile App",
                                                )
                                              ? "Keep your team connected with mobile schedules"
                                              : subItem.title ===
                                                  "AI Chat Assistant"
                                                ? "Get instant rostering help with AI chat support"
                                                : "")}
                                    </div>
                                  </DesktopNavigationLink>
                                ))}
                              </div>
                            </div>

                            {/* Features Column */}
                            <div>
                              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                                Features
                              </h3>
                              <div className="space-y-1 max-h-80 overflow-y-auto">
                                {item.subItems?.slice(3).map((subItem) => (
                                  <DesktopNavigationLink
                                    navigate={navigateFromDesktop}
                                    key={subItem.link}
                                    href={subItem.link}
                                    className="group block p-2 rounded-lg hover:bg-teal-50 transition-colors"
                                  >
                                    <div className="font-medium text-[#4a9288] group-hover:text-[#3a7268] text-sm">
                                      <ProductFeatureLabel item={subItem} />
                                    </div>
                                  </DesktopNavigationLink>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Call to Action */}
                          <div className="mt-6 pt-6 border-t border-gray-200">
                            <div className="flex items-center justify-between">
                              <DesktopNavigationLink
                                navigate={navigateFromDesktop}
                                href={contactLink}
                                className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center"
                                onClick={() =>
                                  trackSmartButtonClick(
                                    "Speak to our team",
                                    contactLink,
                                    "Header - Solutions Dropdown",
                                  )
                                }
                              >
                                Speak to our team
                                <svg
                                  className="ml-1 h-4 w-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                  />
                                </svg>
                              </DesktopNavigationLink>
                              <DesktopNavigationLink
                                navigate={navigateFromDesktop}
                                href={demoLink}
                                className="text-sm font-medium bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                                onClick={() =>
                                  trackSmartButtonClick(
                                    "Book a demo",
                                    demoLink,
                                    "Header - Solutions Dropdown",
                                  )
                                }
                              >
                                <DemoCtaLabel href={demoLink}>
                                  Book a demo
                                </DemoCtaLabel>
                              </DesktopNavigationLink>
                            </div>
                          </div>
                        </div>
                      ) : item.title === "Solutions" ? (
                        // Solutions dropdown layout
                        <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto p-6">
                          <DesktopNavigationLink
                            navigate={navigateFromDesktop}
                            href={
                              isUSVersion ? "/us/enterprise" : "/enterprise"
                            }
                            className="mb-4 block rounded-lg bg-[#C7D2FF]/40 p-3 font-medium text-[#1F2A5C] transition-colors hover:bg-[#C7D2FF]/70"
                          >
                            For Enterprise
                          </DesktopNavigationLink>
                          <div className="grid grid-cols-2 gap-6 border-t border-gray-200 pt-4">
                            {/* Left column */}
                            <div>
                              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
                                Care Areas
                              </h3>
                              <div className="space-y-1">
                                {item.subItems
                                  .slice(1)
                                  .filter((link) => !link.staffGroup)
                                  .map((subItem) => (
                                    <DesktopNavigationLink
                                      navigate={navigateFromDesktop}
                                      key={subItem.link}
                                      href={subItem.link}
                                      className="block rounded-lg px-3 py-2 font-medium text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:text-blue-700"
                                    >
                                      {subItem.title}
                                    </DesktopNavigationLink>
                                  ))}
                              </div>
                            </div>

                            {/* Right column */}
                            <div>
                              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
                                Staff Groups
                              </h3>
                              <div className="space-y-1">
                                {item.subItems
                                  .filter((link) => link.staffGroup)
                                  .map((subItem) => (
                                    <DesktopNavigationLink
                                      navigate={navigateFromDesktop}
                                      key={subItem.link}
                                      href={subItem.link}
                                      className="block rounded-lg px-3 py-2 font-medium text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:text-blue-700"
                                    >
                                      {subItem.title}
                                    </DesktopNavigationLink>
                                  ))}
                              </div>
                            </div>
                          </div>

                          {/* Call to Action */}
                          <div className="mt-3">
                            <DesktopNavigationLink
                              navigate={navigateFromDesktop}
                              href={
                                isUSVersion
                                  ? "/us/industries/healthcare-scheduling"
                                  : "/industries/healthcare"
                              }
                              className="flex w-fit items-center px-3 py-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                            >
                              View all healthcare solutions
                              <svg
                                aria-hidden="true"
                                className="ml-1 h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 5l7 7-7 7"
                                />
                              </svg>
                            </DesktopNavigationLink>
                            <div className="mt-3 flex items-center justify-between border-t border-gray-200 pt-3">
                              <DesktopNavigationLink
                                navigate={navigateFromDesktop}
                                href={
                                  isUSVersion ? "/us/industries" : "/industries"
                                }
                                className="flex items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:text-blue-700"
                              >
                                View all industries
                                <svg
                                  className="ml-1 h-4 w-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                  />
                                </svg>
                              </DesktopNavigationLink>
                              <DesktopNavigationLink
                                navigate={navigateFromDesktop}
                                href={demoLink}
                                className="text-sm font-medium bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                                onClick={() =>
                                  trackSmartButtonClick(
                                    "Book a demo",
                                    demoLink,
                                    "Header - Industries Dropdown",
                                  )
                                }
                              >
                                <DemoCtaLabel href={demoLink}>
                                  Book a demo
                                </DemoCtaLabel>
                              </DesktopNavigationLink>
                            </div>
                          </div>
                        </div>
                      ) : item.title === "Resources" ? (
                        // Enhanced Resources Dropdown Layout
                        <div className="p-6">
                          <div className="grid grid-cols-2 gap-6">
                            {/* Content & Learning Column */}
                            <div>
                              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
                                Content & Learning
                              </h3>
                              <div className="space-y-1">
                                {item.subItems
                                  ?.filter(
                                    (sub) =>
                                      sub.title === "Whitepapers" ||
                                      sub.title === "Case Studies" ||
                                      sub.title === "Webinars" ||
                                      sub.title === "Blogs" ||
                                      sub.title === "Newsroom",
                                  )
                                  .map((subItem) => (
                                    <DesktopNavigationLink
                                      navigate={navigateFromDesktop}
                                      key={subItem.link}
                                      href={subItem.link}
                                      className="group block p-3 rounded-lg hover:bg-blue-50 transition-colors"
                                    >
                                      <div className="font-medium text-gray-900 group-hover:text-blue-600 mb-1">
                                        {subItem.title}
                                      </div>
                                      <div className="text-sm text-gray-600">
                                        {subItem.title === "Whitepapers"
                                          ? isUSVersion
                                            ? "How executives use scheduling as a strategic lever"
                                            : "How executives use rostering as a strategic lever"
                                          : subItem.title === "Case Studies"
                                            ? "Success stories from our customers"
                                            : subItem.title === "Webinars"
                                              ? "Expert-led sessions on workforce management"
                                              : subItem.title === "Blogs"
                                                ? "Insights and best practices"
                                                : subItem.title === "Newsroom"
                                                  ? "Latest news and updates from RosterLab"
                                                  : ""}
                                      </div>
                                    </DesktopNavigationLink>
                                  ))}
                              </div>
                            </div>

                            {/* Tools Column — grouped by category */}
                            <div>
                              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">
                                Tools
                              </h3>
                              <div className="space-y-4">
                                {(() => {
                                  const renderGroup = (
                                    groupName:
                                      | "Mini Tools"
                                      | "Games"
                                      | "Templates",
                                  ) => {
                                    const groupItems = item.subItems?.filter(
                                      (sub) => sub.group === groupName,
                                    );
                                    if (!groupItems || !groupItems.length)
                                      return null;
                                    return (
                                      <div key={groupName}>
                                        <div className="mx-3 mb-1.5 pb-1 border-b border-[#2c6b60]/25 text-[11px] font-bold text-[#2c6b60] uppercase tracking-wider">
                                          {groupName}
                                        </div>
                                        <div className="space-y-0.5">
                                          {groupItems.map((subItem) => (
                                            <DesktopNavigationLink
                                              navigate={navigateFromDesktop}
                                              key={subItem.link}
                                              href={subItem.link}
                                              className="group block px-3 py-2 rounded-lg hover:bg-teal-50 transition-colors"
                                            >
                                              <div className="font-medium text-[#4a9288] group-hover:text-[#3a7268] text-sm leading-tight">
                                                {subItem.title}
                                              </div>
                                              {subItem.description && (
                                                <div className="text-xs text-gray-600 mt-0.5">
                                                  {subItem.description}
                                                </div>
                                              )}
                                            </DesktopNavigationLink>
                                          ))}
                                        </div>
                                      </div>
                                    );
                                  };
                                  return (
                                    <>
                                      {renderGroup("Mini Tools")}
                                      {renderGroup("Games")}

                                      {/* See all tools — covers Mini Tools + Games */}
                                      <div className="!-mt-2 pb-3">
                                        <DesktopNavigationLink
                                          navigate={navigateFromDesktop}
                                          href={
                                            isUSVersion ? "/us/tools" : "/tools"
                                          }
                                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#4a9288] hover:text-[#3a7268] px-3"
                                        >
                                          See all tools
                                          <svg
                                            className="w-3 h-3"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                          >
                                            <path
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              strokeWidth={2}
                                              d="M9 5l7 7-7 7"
                                            />
                                          </svg>
                                        </DesktopNavigationLink>
                                      </div>

                                      {renderGroup("Templates")}

                                      {/* Explore all templates */}
                                      <div className="!-mt-2">
                                        <DesktopNavigationLink
                                          navigate={navigateFromDesktop}
                                          href={
                                            isUSVersion
                                              ? "/us/templates"
                                              : "/templates"
                                          }
                                          onClick={() =>
                                            trackSmartButtonClick(
                                              "Explore all templates",
                                              "/templates",
                                              "Header - Resources Dropdown",
                                            )
                                          }
                                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#4a9288] hover:text-[#3a7268] px-3"
                                        >
                                          Explore all templates
                                          <svg
                                            className="w-3 h-3"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                          >
                                            <path
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              strokeWidth={2}
                                              d="M9 5l7 7-7 7"
                                            />
                                          </svg>
                                        </DesktopNavigationLink>
                                      </div>
                                    </>
                                  );
                                })()}
                              </div>
                            </div>
                          </div>

                          {/* Call to Action */}
                          <div className="mt-6 pt-6 border-t border-gray-200">
                            <div className="flex items-center justify-end">
                              <DesktopNavigationLink
                                navigate={navigateFromDesktop}
                                href={demoLink}
                                className="text-sm font-medium bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                                onClick={() =>
                                  trackSmartButtonClick(
                                    "Book a demo",
                                    demoLink,
                                    "Header - Resources Dropdown",
                                  )
                                }
                              >
                                <DemoCtaLabel href={demoLink}>
                                  Book a demo
                                </DemoCtaLabel>
                              </DesktopNavigationLink>
                            </div>
                          </div>
                        </div>
                      ) : (
                        // Standard dropdown for other menu items
                        <div className="py-2">
                          {item.subItems.map((subItem) => (
                            <DesktopNavigationLink
                              navigate={navigateFromDesktop}
                              key={subItem.link}
                              href={subItem.link}
                              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors"
                            >
                              {subItem.title}
                            </DesktopNavigationLink>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Header Buttons */}
          <div className="hidden xl:flex items-center xl:space-x-2 2xl:space-x-4">
            {!isUSVersion && (
              <>
                <Link
                  href={contactLink}
                  className={cn(
                    navText,
                    "xl:px-2 2xl:px-3 py-2 xl:text-xs 2xl:text-sm font-medium transition-colors",
                  )}
                  onClick={() =>
                    trackSmartButtonClick(
                      "Contact",
                      contactLink,
                      "Header Desktop",
                    )
                  }
                >
                  Contact
                </Link>
                <div
                  className={cn(
                    "w-px h-6 xl:mx-1 2xl:mx-2",
                    overHero ? "bg-white/40" : "bg-gray-300",
                  )}
                />
              </>
            )}
            <Link
              href="https://app.rosterlab.com"
              className={cn(
                navText,
                "xl:px-2 2xl:px-3 py-2 xl:text-xs 2xl:text-sm font-medium transition-colors flex items-center",
              )}
              onClick={(e) => {
                e.preventDefault();
                trackSmartButtonClick(
                  "Login",
                  "https://app.rosterlab.com",
                  "Header Desktop",
                );
                setTimeout(() => {
                  window.location.href = "https://app.rosterlab.com";
                }, 100);
              }}
            >
              <HiUser className="w-4 h-4 mr-1" />
              Login
            </Link>
            <Link
              href={demoLink}
              className={cn(
                "border xl:px-3 2xl:px-4 py-2 rounded-md xl:text-xs 2xl:text-sm font-medium transition-colors",
                overHero
                  ? "border-white bg-white text-blue-700 hover:bg-blue-50"
                  : "border-blue-600 bg-blue-600 text-white hover:border-blue-700 hover:bg-blue-700",
              )}
              onClick={() =>
                trackSmartButtonClick("Book a Demo", demoLink, "Header Desktop")
              }
            >
              <DemoCtaLabel href={demoLink}>Book a Demo</DemoCtaLabel>
            </Link>
            <a
              href="/start-free"
              className={cn(
                "border xl:px-3 2xl:px-4 py-2 rounded-md xl:text-xs 2xl:text-sm font-medium transition-colors",
                overHero
                  ? "border-white text-white hover:bg-white/15"
                  : "border-blue-600 bg-white text-blue-700 hover:bg-blue-50",
                FREE_SIGNUP_GATE_CLASS,
              )}
              onClick={() =>
                trackSmartButtonClick(
                  "Start for free",
                  "/start-free",
                  "Header Desktop",
                )
              }
            >
              Start for free
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={cn(
                "inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset",
                overHero
                  ? "text-white hover:bg-white/15 focus:ring-white"
                  : seamless
                    ? "text-white hover:bg-white/15 focus:ring-white lg:text-neutral-700 lg:hover:text-blue-600 lg:hover:bg-neutral-100 lg:focus:ring-blue-500"
                    : "text-neutral-700 hover:text-blue-600 hover:bg-neutral-100 focus:ring-blue-500",
              )}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
            >
              <span className="sr-only">
                {isMenuOpen ? "Close menu" : "Open menu"}
              </span>
              {isMenuOpen ? (
                <HiX className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <HiMenu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <div
        role="status"
        className="pointer-events-none absolute inset-x-0 top-full"
      >
        {isNavigating && showNavigationProgress && (
          <div className="container mx-auto flex justify-end px-4 pt-3 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-2 text-sm font-semibold text-blue-900 shadow-md">
              <span
                aria-hidden="true"
                className="size-4 shrink-0 rounded-full border-2 border-blue-200 border-t-blue-700 motion-safe:animate-spin"
              />
              Loading page…
            </span>
          </div>
        )}
      </div>

      {/* Mobile menu backdrop */}
      {isMenuOpen && (
        <div
          className={cn(
            // Sits directly under the bar, which shrinks from 80px to 60px
            // once the page is scrolled — a fixed offset left a strip of page
            // showing through between the two.
            "xl:hidden fixed inset-0 bg-black bg-opacity-50 z-30 motion-safe:transition-[top]",
            CONDENSE_MOTION,
            condensed ? "top-[60px]" : "top-20",
          )}
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className={cn(
          "xl:hidden transition-all duration-300 ease-in-out fixed inset-x-0 bottom-0 bg-white z-40",
          // Tracks the header's condensed height, see the backdrop above.
          condensed ? "top-[60px]" : "top-20",
          isMenuOpen ? "block" : "hidden",
        )}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg h-full overflow-y-auto">
          {navigation.map((item) => (
            <div key={item.title}>
              {item.link ? (
                <Link
                  href={item.link}
                  className="text-neutral-700 hover:text-blue-600 hover:bg-neutral-50 block px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.title}
                </Link>
              ) : (
                <>
                  <button
                    onClick={() =>
                      setMobileDropdown(
                        mobileDropdown === item.title ? null : item.title,
                      )
                    }
                    className="w-full text-left text-neutral-700 hover:text-blue-600 hover:bg-neutral-50 px-3 py-2 rounded-md text-base font-medium flex items-center"
                  >
                    {item.title}
                    <HiChevronDown
                      className={cn(
                        "h-4 w-4 ml-1 transition-transform duration-200",
                        mobileDropdown === item.title ? "rotate-180" : "",
                      )}
                    />
                  </button>
                  {item.subItems && mobileDropdown === item.title && (
                    <div className="pl-6 space-y-1 mt-1">
                      {item.title === "Product" ? (
                        <>
                          {/* Core Solutions */}
                          <div className="mb-4">
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-1 mb-1">
                              Core Solutions
                            </div>
                            <div className="space-y-1">
                              {item.subItems.slice(0, 3).map((subItem) => (
                                <Link
                                  key={subItem.link}
                                  href={subItem.link}
                                  className="text-neutral-600 hover:text-blue-600 hover:bg-neutral-50 block px-3 py-2 rounded-md text-sm"
                                  onClick={() => setIsMenuOpen(false)}
                                >
                                  {subItem.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                          {/* Features */}
                          <div className="border-t border-gray-200 pt-3">
                            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-1 mb-1">
                              Features
                            </div>
                            <div className="space-y-1">
                              {item.subItems.slice(3).map((subItem) => (
                                <Link
                                  key={subItem.link}
                                  href={subItem.link}
                                  className="text-neutral-600 hover:text-blue-600 hover:bg-neutral-50 block px-3 py-2 rounded-md text-sm"
                                  onClick={() => setIsMenuOpen(false)}
                                >
                                  <ProductFeatureLabel item={subItem} />
                                </Link>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : item.title === "Solutions" ? (
                        <>
                          <Link
                            href={
                              isUSVersion ? "/us/enterprise" : "/enterprise"
                            }
                            className="mb-3 block rounded-md bg-[#C7D2FF]/40 px-3 py-2 text-sm font-medium text-[#1F2A5C] transition-colors hover:bg-[#C7D2FF]/70"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            For Enterprise
                          </Link>
                          <div className="space-y-3 border-t border-gray-200 pt-3">
                            {[
                              {
                                title: "Care Areas",
                                links: item.subItems
                                  .slice(1)
                                  .filter((link) => !link.staffGroup),
                              },
                              {
                                title: "Staff Groups",
                                links: item.subItems.filter(
                                  (link) => link.staffGroup,
                                ),
                              },
                            ].map(({ title, links }) => (
                              <div
                                key={title}
                                className="border-b border-gray-200 pb-3 last:border-b-0 last:pb-0"
                              >
                                <h3 className="mb-1 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                  {title}
                                </h3>
                                {links.map((subItem) => (
                                  <Link
                                    key={subItem.link}
                                    href={subItem.link}
                                    className="flex min-h-11 items-center rounded-md px-3 py-2 text-sm leading-snug text-neutral-600 hover:bg-neutral-50 hover:text-blue-600 focus-visible:text-blue-600"
                                    onClick={() => setIsMenuOpen(false)}
                                  >
                                    {subItem.title}
                                  </Link>
                                ))}
                              </div>
                            ))}
                          </div>
                          <div className="mt-3 border-t border-gray-200 pt-2">
                            <Link
                              href={
                                isUSVersion
                                  ? "/us/industries/healthcare-scheduling"
                                  : "/industries/healthcare"
                              }
                              className="flex min-h-11 items-center px-3 py-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              View all healthcare solutions
                              <svg
                                aria-hidden="true"
                                className="ml-1 h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 5l7 7-7 7"
                                />
                              </svg>
                            </Link>
                            <div className="border-t border-gray-200">
                              <Link
                                href={
                                  isUSVersion ? "/us/industries" : "/industries"
                                }
                                className="flex min-h-11 items-center px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-blue-700 focus-visible:text-blue-700"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                View all industries →
                              </Link>
                            </div>
                          </div>
                        </>
                      ) : item.title === "Resources" ? (
                        <>
                          {/* Ungrouped items (Content & Learning) */}
                          {item.subItems
                            .filter((sub) => !sub.group)
                            .map((subItem) => (
                              <Link
                                key={subItem.link}
                                href={subItem.link}
                                className="text-neutral-600 hover:text-blue-600 hover:bg-neutral-50 block px-3 py-2 rounded-md text-sm"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                {subItem.title}
                              </Link>
                            ))}

                          {(() => {
                            const renderMobileGroup = (
                              groupName: "Mini Tools" | "Games" | "Templates",
                            ) => {
                              const groupItems = item.subItems?.filter(
                                (sub) => sub.group === groupName,
                              );
                              if (!groupItems || !groupItems.length)
                                return null;
                              return (
                                <div
                                  key={groupName}
                                  className="mt-3 pt-3 border-t border-gray-100"
                                >
                                  <div className="mx-3 mb-1 pb-1 border-b border-[#2c6b60]/25 text-[11px] font-bold text-[#2c6b60] uppercase tracking-wider">
                                    {groupName}
                                  </div>
                                  {groupItems.map((subItem) => (
                                    <Link
                                      key={subItem.link}
                                      href={subItem.link}
                                      className="text-neutral-600 hover:text-blue-600 hover:bg-neutral-50 block px-3 py-2 rounded-md text-sm"
                                      onClick={() => setIsMenuOpen(false)}
                                    >
                                      {subItem.title}
                                    </Link>
                                  ))}
                                </div>
                              );
                            };

                            return (
                              <>
                                {renderMobileGroup("Mini Tools")}
                                {renderMobileGroup("Games")}
                                <div className="mt-1 px-3">
                                  <Link
                                    href={isUSVersion ? "/us/tools" : "/tools"}
                                    className="text-[#4a9288] hover:text-[#3a7268] text-xs font-semibold"
                                    onClick={() => setIsMenuOpen(false)}
                                  >
                                    See all tools →
                                  </Link>
                                </div>
                                {renderMobileGroup("Templates")}
                                <div className="mt-1 px-3">
                                  <Link
                                    href={
                                      isUSVersion
                                        ? "/us/templates"
                                        : "/templates"
                                    }
                                    className="text-[#4a9288] hover:text-[#3a7268] text-xs font-semibold"
                                    onClick={() => setIsMenuOpen(false)}
                                  >
                                    Explore all templates →
                                  </Link>
                                </div>
                              </>
                            );
                          })()}
                        </>
                      ) : (
                        item.subItems.map((subItem) => (
                          <Link
                            key={subItem.link}
                            href={subItem.link}
                            className="text-neutral-600 hover:text-blue-600 hover:bg-neutral-50 block px-3 py-2 rounded-md text-sm"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {subItem.title}
                          </Link>
                        ))
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
          <div className="border-t border-gray-200 pt-4 space-y-2">
            {!isUSVersion && (
              <Link
                href={contactLink}
                className="text-neutral-700 hover:text-blue-600 hover:bg-neutral-50 block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => {
                  trackSmartButtonClick(
                    "Contact",
                    contactLink,
                    "Header Mobile",
                  );
                  setIsMenuOpen(false);
                }}
              >
                Contact
              </Link>
            )}
            <Link
              href="https://app.rosterlab.com"
              className="text-neutral-700 hover:text-blue-600 hover:bg-neutral-50 block px-3 py-2 rounded-md text-base font-medium"
              onClick={(e) => {
                e.preventDefault();
                trackSmartButtonClick(
                  "Login",
                  "https://app.rosterlab.com",
                  "Header Mobile",
                );
                setIsMenuOpen(false);
                setTimeout(() => {
                  window.location.href = "https://app.rosterlab.com";
                }, 100);
              }}
            >
              Login
            </Link>
            <Link
              href={demoLink}
              className="bg-blue-600 text-white hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => {
                trackSmartButtonClick("Book a Demo", demoLink, "Header Mobile");
                setIsMenuOpen(false);
              }}
            >
              <DemoCtaLabel href={demoLink}>Book a Demo</DemoCtaLabel>
            </Link>
            <a
              href="/start-free"
              className={`bg-green-700 text-white hover:bg-green-800 block px-3 py-2 rounded-md text-base font-medium ${FREE_SIGNUP_GATE_CLASS}`}
              onClick={() =>
                trackSmartButtonClick(
                  "Start for free",
                  "/start-free",
                  "Header Mobile",
                )
              }
            >
              Start for free
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
