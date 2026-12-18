import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function readCampaignHtml() {
  const html = await readFile(
    join(process.cwd(), "app/good-shift-energy/campaign.html"),
    "utf8",
  );
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  if (!token && process.env.NODE_ENV === "development") {
    console.warn(
      "Good Shift Energy analytics disabled: missing NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN",
    );
  }
  // Only expose the public ingestion configuration to the standalone document.
  const config = token
    ? {
        token,
        host:
          process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
      }
    : null;
  return html.replace("/* campaign-config */ null", () =>
    JSON.stringify(config).replaceAll("<", "\\u003c"),
  );
}
