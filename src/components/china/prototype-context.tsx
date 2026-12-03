import { createContext, useContext, useState, type ReactNode } from "react";
import { scheduleFixture, type ScheduleState } from "@/data/china-fixtures";

/** Transfer point: on the platform, wire these callbacks to existing routes, schedule API and lead dialog. */
export type ChinaActions = {
  onOpenCatalog: (slug?: string) => void;
  onConsult: () => void;
  onRetrySchedule: () => void;
};

type Ctx = ChinaActions & {
  scheduleState: ScheduleState;
  setScheduleState: (s: ScheduleState) => void;
  consultOpen: boolean;
  setConsultOpen: (o: boolean) => void;
};

const C = createContext<Ctx | null>(null);

export function ChinaPrototypeProvider({ children, onOpenCatalog }: { children: ReactNode; onOpenCatalog: (slug?: string) => void }) {
  const [scheduleState, setScheduleState] = useState<ScheduleState>(scheduleFixture.initialState);
  const [consultOpen, setConsultOpen] = useState(false);
  const value: Ctx = {
    scheduleState, setScheduleState, consultOpen, setConsultOpen, onOpenCatalog,
    onConsult: () => setConsultOpen(true),
    onRetrySchedule: () => {
      setScheduleState("loading");
      window.setTimeout(() => setScheduleState(scheduleFixture.initialState), 900);
    },
  };
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useChina() {
  const v = useContext(C);
  if (!v) throw new Error("useChina outside ChinaPrototypeProvider");
  return v;
}
