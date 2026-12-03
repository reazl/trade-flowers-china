import type { BatchItem } from "./china-fixtures";

export type BatchSummary = {
  boxes: number;
  plants: number;
  total: number | null;
  avgPerPlant: number | null;
  minReached: boolean;
};

export function boxTotal(item: BatchItem): number | null {
  return item.pricePerPlant == null ? null : item.pricePerPlant * item.plantsPerBox;
}

/** Any unknown price makes the totals unknown ("—"), never a fake zero. */
export function summarizeBatch(items: BatchItem[], minBoxes: number): BatchSummary {
  const boxes = items.reduce((s, i) => s + i.boxes, 0);
  const plants = items.reduce((s, i) => s + i.boxes * i.plantsPerBox, 0);
  const unknown = items.some((i) => i.pricePerPlant == null);
  const total = unknown ? null : items.reduce((s, i) => s + i.boxes * (boxTotal(i) as number), 0);
  const avgPerPlant = total == null || plants === 0 ? null : Math.round((total / plants) * 100) / 100;
  return { boxes, plants, total, avgPerPlant, minReached: boxes >= minBoxes };
}

const rub = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });
export const formatRub = (v: number | null) => (v == null ? "—" : `${rub.format(v)} ₽`);
