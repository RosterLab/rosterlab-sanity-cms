import { readFile } from "node:fs/promises";
import { join } from "node:path";

export function readCampaignHtml() {
  return readFile(
    join(process.cwd(), "app/good-shift-energy/campaign.html"),
    "utf8",
  );
}
