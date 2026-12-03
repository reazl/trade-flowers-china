import { faqGroups } from "@/data/china-fixtures";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container, H2 } from "./ui";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-border py-16 sm:py-24">
      <Container className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <H2 id="faq-title">Частые вопросы</H2>
        <Accordion type="multiple" className="min-w-0">
          {faqGroups.map((g, gi) => (
            <div key={g.title} className={gi ? "mt-8" : ""}>
              <h3 className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">{g.title}</h3>
              {g.items.map((it, i) => (
                <AccordionItem key={it.q} value={`${gi}-${i}`}>
                  <AccordionTrigger className="py-4 text-left text-base font-semibold hover:no-underline focus-visible:outline-2 focus-visible:outline-ring">{it.q}</AccordionTrigger>
                  <AccordionContent className="pr-8 text-[15px] leading-relaxed text-muted-foreground">{it.a}</AccordionContent>
                </AccordionItem>
              ))}
            </div>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
