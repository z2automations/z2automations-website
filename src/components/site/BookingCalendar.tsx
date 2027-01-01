import { useEffect, useState } from "react";
import { BOOKING_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { readLeadLocally } from "@/lib/lead";

/** Adds the visitor's details from step 1 so the GHL calendar form is already filled in. */
function prefilledUrl() {
  const lead = readLeadLocally();
  if (!lead) return BOOKING_URL;
  const [first, ...rest] = lead.fullName.trim().split(/\s+/);
  const params = new URLSearchParams();
  if (first) params.set("first_name", first);
  if (rest.length) params.set("last_name", rest.join(" "));
  if (lead.email) params.set("email", lead.email);
  if (lead.phone) params.set("phone", lead.phone);
  return `${BOOKING_URL}?${params.toString()}`;
}

/**
 * GHL's widget changes layout with the iframe's width, so the height follows the card's width:
 * month only (912px tall), month + times under the details (1026px), then 3 columns from 982px (780px).
 * Phones keep 800px.
 */
const HEIGHT = "h-[800px] @min-[520px]:h-[920px] @min-[728px]:h-[1030px] @min-[982px]:h-[780px]";

/** The GHL booking calendar, as a plain fixed-height iframe. */
export function BookingCalendar({ className }: { className?: string }) {
  // Built after mount: the visitor's details live in this browser tab only.
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => setSrc(prefilledUrl()), []);

  return (
    <div
      id="calendar"
      className={cn("@container overflow-hidden rounded-[2rem] bg-card p-2 shadow-lift", className)}
    >
      {src ? (
        <iframe
          src={src}
          title="Book a free demo call with Z2 Automations"
          loading="lazy"
          className={cn("block w-full rounded-[1.6rem] border-0 bg-card", HEIGHT)}
        />
      ) : (
        <div className={cn("w-full animate-pulse rounded-[1.6rem] bg-bone-deep/60", HEIGHT)} />
      )}
    </div>
  );
}
