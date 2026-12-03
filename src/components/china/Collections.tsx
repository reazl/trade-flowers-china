import { ArrowRight, ArrowUpRight } from "lucide-react";
import { collections } from "@/data/china-fixtures";
import { Container, H2 } from "./ui";
import { useChina } from "./prototype-context";
import { cn } from "@/lib/utils";

const plural = (n: number) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "позиция";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "позиции";
  return "позиций";
};

export function Collections() {
  const { onOpenCatalog } = useChina();
  return (
    <section id="assortment" aria-labelledby="assortment-title" className="py-16 sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <H2 id="assortment-title">Найдите новые растения для вашего ассортимента</H2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">От знакомых коммерческих позиций до необычных коллекционных растений</p>
        </div>
        <ul className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <li key={c.slug} className="min-w-0">
              <button
                type="button"
                onClick={() => onOpenCatalog(c.slug)}
                className="group flex h-full w-full flex-col rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <span className={cn("relative block aspect-[16/10] w-full overflow-hidden rounded-lg", c.image.fit === "contain" ? "bg-card ring-1 ring-border" : "bg-accent")}>
                  <img
                    src={c.image.src}
                    width={c.image.width}
                    height={c.image.height}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: c.image.position }}
                    className={cn("size-full transition-transform duration-500 group-hover:scale-[1.03]", c.image.fit === "contain" ? "object-contain p-3" : "object-cover")}
                  />
                </span>
                <span className="mt-4 flex items-start justify-between gap-3">
                  <span className="min-w-0">
                    <span className="block text-lg font-bold leading-snug group-hover:text-primary">{c.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{c.description}</span>
                  </span>
                  <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden />
                </span>
                <span className="mt-3 text-sm font-semibold text-primary">{c.count} {plural(c.count)}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">Количество позиций — снимок данных прототипа.</p>
        <button type="button" onClick={() => onOpenCatalog()} className="mt-8 inline-flex min-h-11 items-center gap-2 rounded text-[15px] font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring">
          Смотреть весь ассортимент <ArrowRight className="size-4" aria-hidden />
        </button>
      </Container>
    </section>
  );
}
