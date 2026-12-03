import hero from "@/assets/hero-composition.jpg.asset.json";
import { ArrowRight } from "lucide-react";
import { Container, Btn, Eyebrow } from "./ui";
import { PurchaseStatus } from "./PurchaseStatus";
import { useChina } from "./prototype-context";

export function Hero() {
  const { onOpenCatalog, onConsult } = useChina();
  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-hidden">
      <Container className="grid items-center gap-6 pb-10 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8 md:pb-16 md:pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="min-w-0">
          <Eyebrow>Поставки для бизнеса</Eyebrow>
          <h1 id="hero-title" className="mt-3 text-[32px] font-extrabold leading-[1.06] tracking-tight text-balance sm:text-[44px] lg:text-[60px]">
            Горшечные растения оптом из Китая
          </h1>
          <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-muted-foreground sm:text-lg">
            От привычных коммерческих сортов до необычных коллекционных растений. Собирайте закупку от 3 коробок — доставка до нашего склада уже включена в цену.
          </p>
          <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
            <Btn onClick={() => onOpenCatalog()}>Открыть каталог Китая <ArrowRight className="size-4" aria-hidden /></Btn>
            <Btn variant="secondary" onClick={onConsult}>Обсудить закупку</Btn>
          </div>
          <PurchaseStatus className="mt-7" />
        </div>
        <div className="relative min-w-0">
          {/* Generated illustrative composition, not a photo of a real SKU or shipment. */}
          <img
            src={hero.url}
            width={1280}
            height={960}
            alt="Иллюстративная композиция: алоказия, аглаонема, вариегатный фикус и литопсы"
            fetchPriority="high"
            className="mx-auto h-auto max-h-[300px] w-auto max-w-full object-contain mix-blend-multiply md:max-h-none md:w-full"
          />
          <p className="mt-1 text-right text-[11px] text-muted-foreground">Иллюстрация, не фото партии</p>
        </div>
      </Container>
    </section>
  );
}
