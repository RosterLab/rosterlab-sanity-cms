import { localizeUSText } from "@/lib/localization/us-text";

const usTerminology = {
  "weighs up": "weighs",
  "overnight cover": "overnight coverage",
  "annual leave": "paid time off",
  "check leave": "check time off",
  "find out when they’re working": "see their assigned shifts",
  "roster writer": "scheduler",
  authorised: "authorized",
  "new starters": "new hires",
  "rest rules": "minimum time between shifts",
  "creating allocations": "assigning staff to shifts",
  "would this shift swap break any union rules or safety guidelines":
    "would this shift swap violate any of our scheduling rules",
};

export function ottoText(text: string, isUS = false) {
  return isUS ? localizeUSText(text, [], usTerminology) : text;
}
