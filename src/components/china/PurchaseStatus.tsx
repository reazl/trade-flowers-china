import { CalendarDays, AlertCircle } from "lucide-react";
import { scheduleView } from "@/data/schedule";
import { useChina } from "./prototype-context";
import { cn } from "@/lib/utils";

/** Compact status for hero; same single source as the Schedule section. */
export function PurchaseStatus({ className }: { className?: string }) {
  const { scheduleState } = useChina();
  const v = scheduleView(scheduleState);
  return (
    <div className={cn("flex min-h-14 items-start gap-3 border-l-2 border-primary pl-4", className)} aria-live="polite">
      {v.tone === "error" ? <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden /> : <CalendarDays className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />}
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ближайшая закупка</p>
        {scheduleState === "loading" ? (
          <span className="mt-1.5 block h-5 w-56 max-w-full animate-pulse rounded bg-accent" aria-label="Загружаем график закупок" />
        ) : (
          <p className="mt-0.5 text-[15px] font-semibold leading-snug">{v.title}</p>
        )}
      </div>
    </div>
  );
}
