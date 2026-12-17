/** @jest-environment node */
import { readCampaignHtml } from "./campaign-html";

describe("Good Shift Energy analytics", () => {
  const env = process.env;
  beforeEach(() => {
    process.env = { ...env };
  });
  afterEach(() => {
    process.env = env;
  });

  it("keeps the standalone page usable without analytics settings", async () => {
    delete process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
    process.env.POSTHOG_API_KEY = "private-key";
    const page = await readCampaignHtml();
    expect(page).toContain("const config = null;");
    expect(page).not.toContain("private-key");
  });

  it("passes only the public configuration and escapes inline script delimiters", async () => {
    process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN = "phc_example";
    process.env.NEXT_PUBLIC_POSTHOG_HOST = "https://example.org/</script>";
    process.env.POSTHOG_API_KEY = "private-key";
    const page = await readCampaignHtml();
    expect(page).toContain("phc_example");
    expect(page).not.toContain("example.org/</script>");
    expect(page).not.toContain("private-key");
  });
});
