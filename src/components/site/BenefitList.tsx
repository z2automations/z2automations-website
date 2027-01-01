import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const DEMO_BENEFITS = ["30 minutes", "Live AI demo", "Custom plan"];

export function BenefitList({
  items = DEMO_BENEFITS,
  className,
}: {
  items?: string[];
  className?: string;
}) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-3">
          <span className="grid size-6 place-items-center rounded-full bg-lime text-claret-deep">
            <Check className="size-3.5" />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}
