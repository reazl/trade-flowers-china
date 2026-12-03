import { scheduleStateLabels } from "@/data/schedule";
import type { ScheduleState } from "@/data/china-fixtures";
import { useChina } from "./prototype-context";

/** Service panel for the prototype. Do not transfer to production. */
export function PrototypeBar() {
  const { scheduleState, setScheduleState } = useChina();
  return (
    <div className="bg-foreground text-background">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-1.5 text-xs sm:px-8">
        <p>Дизайн-прототип. Цены и даты демонстрационные</p>
        <label className="flex items-center gap-2">
          <span className="opacity-75">График:</span>
          <select value={scheduleState} onChange={(e) => setScheduleState(e.target.value as ScheduleState)}
            className="rounded border border-background/30 bg-foreground px-1.5 py-0.5 text-xs focus-visible:outline-2 focus-visible:outline-background">
            {(Object.keys(scheduleStateLabels) as ScheduleState[]).map((k) => <option key={k} value={k}>{scheduleStateLabels[k]}</option>)}
          </select>
        </label>
      </div>
    </div>
  );
}
