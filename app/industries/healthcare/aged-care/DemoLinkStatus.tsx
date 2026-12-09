"use client";

import { useLinkStatus } from "next/link";

export default function DemoLinkStatus() {
  const { pending } = useLinkStatus();

  return (
    <span role="status" className={pending ? "text-sm font-normal" : "sr-only"}>
      {pending ? "Opening demo booking…" : ""}
    </span>
  );
}
