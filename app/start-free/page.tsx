import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import SiteLayout from "@/components/layout/SiteLayout";
import Container from "@/components/ui/Container";
import { resolveCountry } from "@/lib/market-access/geo";
import { evaluateMarketAccess } from "@/lib/market-access/policy";

export default async function StartFreePage({
  searchParams,
}: {
  searchParams: Promise<{ "test-country"?: string | string[] }>;
}) {
  const [requestHeaders, params] = await Promise.all([headers(), searchParams]);
  const override = params["test-country"];
  const decision = evaluateMarketAccess(
    resolveCountry(
      requestHeaders,
      Array.isArray(override) ? override[0] : override,
    ),
    { disabled: process.env.MARKET_ACCESS_GATING_DISABLED === "true" },
  );

  if (decision.freeSignup === "show") {
    redirect("https://app.rosterlab.com/signup");
  }

  return (
    <SiteLayout>
      <div className="min-h-[70vh] bg-gradient-to-b from-blue-50 to-white py-24">
        <Container>
          <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 text-center shadow-lg md:p-12">
            <h1 className="text-3xl font-bold text-gray-900">
              RosterLab Free isn’t currently available in your region
            </h1>
            <p className="mt-4 text-gray-600">
              Existing users can still sign in. If you’re travelling or using a
              VPN, retry from your organisation’s country.
            </p>
            {decision.countryCode && (
              <p className="mt-2 text-sm text-gray-500">
                Detected country: {decision.countryCode}
              </p>
            )}
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/staff-rostering-interactive-demo"
                className="rounded-md bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Explore the interactive demo
              </Link>
              <a
                href="https://app.rosterlab.com"
                className="rounded-md border border-blue-600 px-6 py-3 font-semibold text-blue-600 hover:bg-blue-50"
              >
                Sign in
              </a>
            </div>
          </div>
        </Container>
      </div>
    </SiteLayout>
  );
}
