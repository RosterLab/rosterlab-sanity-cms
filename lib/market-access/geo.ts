import type { NextRequest } from "next/server";
import { normalizeCountryCode } from "./policy";

function countryFromNetlifyHeader(
  headers: Pick<Headers, "get">,
): string | null {
  const raw = headers.get("x-nf-geo");
  if (!raw) return null;

  try {
    const geo = JSON.parse(raw);
    return normalizeCountryCode(
      geo?.country?.code || geo?.country?.iso_code || geo?.country,
    );
  } catch {
    return null;
  }
}

export function detectRequestCountry(request: NextRequest): string | null {
  return resolveCountry(
    request.headers,
    request.nextUrl.searchParams.get("test-country"),
    (request as NextRequest & { geo?: { country?: string } }).geo?.country,
  );
}

export function resolveCountry(
  headers: Pick<Headers, "get">,
  testCountry?: string | null,
  platformCountry?: string,
): string | null {
  if (
    testCountry &&
    (process.env.NODE_ENV !== "production" ||
      process.env.MARKET_ACCESS_ALLOW_TEST_COUNTRY === "true")
  ) {
    return normalizeCountryCode(testCountry);
  }

  const frameworkGeo = normalizeCountryCode(platformCountry);
  if (frameworkGeo) return frameworkGeo;

  const headerNames = [
    "x-vercel-ip-country",
    "x-country",
    "cf-ipcountry",
    "x-country-code",
    "x-geo-country",
    "x-detected-country",
  ];
  for (const headerName of headerNames) {
    const country = normalizeCountryCode(headers.get(headerName));
    if (country) return country;
  }

  return countryFromNetlifyHeader(headers);
}
