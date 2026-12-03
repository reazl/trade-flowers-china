import forms from "@/assets/forms-02986.jpg.asset.json";
import succulents from "@/assets/succulents-05369.jpg.asset.json";
import { ArrowRight } from "lucide-react";
import { Container, Btn } from "./ui";
import { useChina } from "./prototype-context";

export function FinalCta() {
  const { onOpenCatalog, onConsult } = useChina();
  return (
    <section aria-labelledby="final-title" className="pb-16 sm:pb-24">
      <Container>
        <div className="grid overflow-hidden rounded-xl bg-primary-deep text-primary-foreground md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="min-w-0 px-6 py-10 sm:px-12 sm:py-14">
            <h2 id="final-title" className="text-[30px] font-bold leading-[1.1] tracking-tight text-balance sm:text-[44px]">Найдите новые растения для вашего бизнеса</h2>
            <p className="mt-4 max-w-xl text-base text-primary-foreground/85 sm:text-lg">Изучите ассортимент Китая или обсудите подходящий состав закупки с менеджером.</p>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <Btn variant="light" onClick={() => onOpenCatalog()}>Открыть каталог Китая <ArrowRight className="size-4" aria-hidden /></Btn>
              <Btn variant="ghostLight" onClick={onConsult}>Обсудить закупку</Btn>
            </div>
          </div>
          <div className="hidden grid-cols-2 gap-2 p-2 md:grid" aria-hidden>
            <img src={forms.url} width={319} height={347} alt="" loading="lazy" className="size-full rounded-lg object-cover object-[50%_35%]" />
            <img src={succulents.url} width={234} height={239} alt="" loading="lazy" className="size-full rounded-lg object-cover" />
          </div>
        </div>
      </Container>
    </section>
  );
}
