import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-static";

const recipientPreview = `<meta name="description" content="Someone sent you a little shout-out. Open your Good Shift Energy card.">
<link rel="canonical" href="https://rosterlab.com/good-shift-energy/card">
<meta property="og:url" content="https://rosterlab.com/good-shift-energy/card">
<meta property="og:type" content="website">
<meta property="og:site_name" content="RosterLab">
<meta property="og:title" content="You’ve got a card · Good Shift Energy">
<meta property="og:description" content="Someone sent you a little shout-out. Open your Good Shift Energy card.">
<meta property="og:image" content="https://rosterlab.com/good-shift-energy/recipient-preview.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A blue envelope with a teal seal and the words You’ve got a card, from RosterLab.">
<meta name="twitter:card" content="summary_large_image">`;

export async function GET() {
  const campaign = await readFile(
    path.join(process.cwd(), "public/good-shift-energy/index.html"),
    "utf8",
  );
  const html = campaign.replace(
    /<!-- social-preview:start -->[\s\S]*?<!-- social-preview:end -->/,
    recipientPreview,
  );

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex",
    },
  });
}
