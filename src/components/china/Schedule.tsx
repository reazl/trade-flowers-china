import { ArrowRight, RotateCw } from "lucide-react";
import { scheduleView } from "@/data/schedule";
import { Container, Btn } from "./ui";
import { useChina } from "./prototype-context";

export function Schedule() {
  const { scheduleState, onOpenCatalog, onConsult, onRetrySchedule } = useChina();
  const v = scheduleView(scheduleState);
  const loading = scheduleState === "loading";
  return (
    <section id="schedule" aria-labelledby="sched-title" className="pb-16 sm:pb-24">
      <Container>
        <div className="grid gap-6 rounded-xl border border-primary/25 bg-accent px-5 py-7 sm:px-10 sm:py-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="min-w-0" aria-live="polite" aria-busy={loading}>
            <h2 id="sched-title" className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">Ближайшая закупка из Китая</h2>
            {loading ? (
              <span className="mt-3 block h-8 w-80 max-w-full animate-pulse rounded bg-secondary" />
            ) : (
              <p className={`mt-2 text-[24px] font-bold leading-tight sm:text-[30px] ${v.tone === "error" ? "text-destructive" : ""}`}>{v.title}</p>
            )}
            <p className="mt-2 text-muted-foreground">{v.note}</p>
            <p className="mt-3 text-[11px] text-muted-foreground">Даты демонстрационные · время московское</p>
          </div>
          <div className="grid gap-3 sm:flex sm:flex-wrap">
            {v.actions.includes("retry") ? <Btn onClick={onRetrySchedule}><RotateCw className="size-4" aria-hidden /> Повторить</Btn> : null}
            {v.actions.includes("catalog") ? <Btn onClick={() => onOpenCatalog()}>Открыть каталог Китая <ArrowRight className="size-4" aria-hidden /></Btn> : null}
            {v.actions.includes("consult") ? <Btn variant="secondary" onClick={onConsult}>Обсудить закупку</Btn> : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
