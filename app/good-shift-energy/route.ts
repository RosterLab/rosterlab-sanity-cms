import { readCampaignHtml } from "./campaign-html";

export const dynamic = "force-static";

export async function GET() {
  return new Response(await readCampaignHtml(), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
