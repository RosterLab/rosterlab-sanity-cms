import { captureGoodShiftEnergyUsage } from "@/lib/monitoring/posthog-server";

const actions = ["link_copied", "link_shared", "image_shared", "image_download_requested", "card_opened"] as const;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const action = actions.find((value) => value === body?.action);
  if (!action) return new Response(null, { status: 400 });

  await captureGoodShiftEnergyUsage(action, body.source === "intercom");
  return new Response(null, { status: 204 });
}
