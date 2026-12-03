import { Check, ArrowRight } from "lucide-react";
import { sampleBatch, type BatchItem } from "@/data/china-fixtures";
import { summarizeBatch, boxTotal, formatRub } from "@/data/batch";
import { Container, H2, Btn } from "./ui";
import { useChina } from "./prototype-context";
import { cn } from "@/lib/utils";

export type BatchStatus = "ready" | "loading" | "error" | "insufficient";

/** On transfer: pass items from the existing catalog API; status drives loading / error / empty states. */
export function SampleBatch({ items = sampleBatch.items, status = "ready" }: { items?: BatchItem[]; status?: BatchStatus }) {
  const { onOpenCatalog } = useChina();
  const s = summarizeBatch(items, sampleBatch.minBoxes);
  return (
    <section aria-labelledby="batch-title" className="bg-secondary py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div className="min-w-0">
          <H2 id="batch-title">Пример закупки из 3 коробок</H2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">По одной коробке трёх разных позиций — минимальная партия уже собрана.</p>
          <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
            <li>В каждой коробке — одна позиция.</li>
            <li>Цена за растение, доставка до нашего склада включена.</li>
            <li>Поставщик в заказе один: LIHUA.</li>
          </ul>
        </div>

        <div className="min-w-0 rounded-xl border border-border bg-card p-4 sm:p-7">
          {status === "loading" ? (
            <div className="space-y-4" aria-label="Загружаем пример партии">{[0, 1, 2].map((i) => <div key={i} className="h-24 animate-pulse rounded-md bg-accent" />)}</div>
          ) : status === "error" ? (
            <p className="py-10 text-center text-muted-foreground">Не удалось загрузить пример партии. Каталог при этом доступен.</p>
          ) : status === "insufficient" ? (
            <p className="py-10 text-center text-muted-foreground">Сейчас недостаточно позиций для примера. Соберите партию в каталоге.</p>
          ) : (
            <>
              <ol className="divide-y divide-border">
                {items.map((it, i) => (
                  <li key={it.sku} className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 py-4 first:pt-0 sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:items-center">
                    <span className={cn("relative block size-[72px] overflow-hidden rounded-md sm:size-24", it.image.fit === "contain" ? "bg-card ring-1 ring-border" : "bg-accent")}>
                      <img src={it.image.src} width={it.image.width} height={it.image.height} alt={it.name} loading="lazy" style={{ objectPosition: it.image.position }}
                        className={cn("size-full", it.image.fit === "contain" ? "object-contain p-1" : "object-cover")} />
                      <span className="absolute left-1 top-1 rounded bg-card px-1.5 text-[11px] font-bold text-primary">{i + 1}</span>
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">SKU {it.sku}</p>
                      <p className="font-bold leading-snug">{it.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{it.meta}</p>
                      <p className="mt-2 text-sm"><span className="font-semibold">{it.boxes} коробка</span> · {it.plantsPerBox} растений · {formatRub(it.pricePerPlant)} / шт.</p>
                    </div>
                    <p className="col-start-2 text-left sm:col-start-3 sm:text-right">
                      <span className="block text-xs text-muted-foreground">за коробку</span>
                      <span className="text-lg font-bold tabular-nums">{formatRub(boxTotal(it))}</span>
                    </p>
                  </li>
                ))}
              </ol>
              <div className="mt-2 flex flex-col gap-5 border-t-2 border-foreground pt-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0">
                  {s.minReached ? (
                    <p className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary"><Check className="size-3.5" aria-hidden /> Минимум достигнут</p>
                  ) : null}
                  <p className="mt-3 text-sm text-muted-foreground">{s.boxes} коробки · {s.plants} растения</p>
                  <p className="text-[36px] font-extrabold leading-tight tracking-tight tabular-nums sm:text-[44px]">{formatRub(s.total)}</p>
                  <p className="text-xs text-muted-foreground">Средняя цена растения {formatRub(s.avgPerPlant)}</p>
                </div>
                <Btn onClick={() => onOpenCatalog()} className="w-full sm:w-auto">Подобрать свою партию <ArrowRight className="size-4" aria-hidden /></Btn>
              </div>
              <p className="mt-4 text-[11px] text-muted-foreground">Цены демонстрационные. Количество в коробке — из прайса поставщика, наличие не проверялось.</p>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
