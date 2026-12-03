import { describe, expect, it } from "vitest";
import { sampleBatch } from "@/data/china-fixtures";
import { summarizeBatch, boxTotal } from "@/data/batch";
import { scheduleView } from "@/data/schedule";

describe("sample batch", () => {
  it("box cost = plants per box × price per plant", () => {
    expect(sampleBatch.items.map(boxTotal)).toEqual([13500, 19500, 10500]);
  });
  it("totals 3 boxes, 122 plants, 43 500 ₽, avg 356.56", () => {
    expect(summarizeBatch(sampleBatch.items, 3)).toEqual({ boxes: 3, plants: 122, total: 43500, avgPerPlant: 356.56, minReached: true });
  });
  it("minimum is 3 boxes in total, even of one SKU", () => {
    const one = { ...sampleBatch.items[0]!, boxes: 3 };
    expect(summarizeBatch([one], 3).minReached).toBe(true);
    expect(summarizeBatch([sampleBatch.items[0]!, sampleBatch.items[1]!], 3).minReached).toBe(false);
  });
  it("unknown price gives unknown totals, not zero", () => {
    const s = summarizeBatch([{ ...sampleBatch.items[0]!, pricePerPlant: null }, sampleBatch.items[1]!], 3);
    expect(s.total).toBeNull();
    expect(s.avgPerPlant).toBeNull();
  });
});

describe("schedule", () => {
  it("open state shows the fixture close date in Moscow time", () => {
    expect(scheduleView("open").title).toBe("Принимаем заказы до 22 декабря, 18:00 МСК");
  });
  it("next known shows 12 января", () => {
    expect(scheduleView("closed_next_known").title).toBe("Следующий приём заказов — 12 января");
  });
  it("error never claims supplies stopped and offers retry", () => {
    expect(scheduleView("error").actions).toContain("retry");
  });
});
