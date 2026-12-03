import { scheduleFixture, type ScheduleState } from "./china-fixtures";

const tz = scheduleFixture.timeZone;
const dayMonth = (iso: string) => new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", timeZone: tz }).format(new Date(iso));
const time = (iso: string) => new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(new Date(iso));

export type ScheduleView = {
  title: string;
  note: string;
  actions: ("catalog" | "consult" | "retry")[];
  tone: "open" | "neutral" | "error";
};

/** Driven only by fixture state, never the device clock. */
export function scheduleView(state: ScheduleState): ScheduleView {
  switch (state) {
    case "open":
      return { title: `Принимаем заказы до ${dayMonth(scheduleFixture.closesAt)}, ${time(scheduleFixture.closesAt)} МСК`, note: "После стопа подтвердим наличие выбранных растений", actions: ["catalog"], tone: "open" };
    case "closed_next_known":
      return { title: `Следующий приём заказов — ${dayMonth(scheduleFixture.nextOpensAt)}`, note: "Ассортимент можно изучить заранее", actions: ["catalog"], tone: "neutral" };
    case "closed_next_unknown":
      return { title: "Даты ближайшей закупки уточняются", note: "Изучите ассортимент или обсудите закупку с менеджером", actions: ["catalog", "consult"], tone: "neutral" };
    case "missing":
      return { title: "График закупок пока не опубликован", note: "Уточните ближайшую закупку у менеджера", actions: ["consult"], tone: "neutral" };
    case "loading":
      return { title: "", note: "Загружаем график закупок", actions: ["catalog"], tone: "neutral" };
    case "error":
      return { title: "Не удалось загрузить график", note: "Попробуйте ещё раз или свяжитесь с менеджером", actions: ["retry", "consult"], tone: "error" };
  }
}

export const scheduleStateLabels: Record<ScheduleState, string> = {
  open: "Открыт", closed_next_known: "Следующий известен", closed_next_unknown: "Уточняется", missing: "Нет графика", loading: "Загрузка", error: "Ошибка",
};
