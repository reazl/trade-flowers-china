import { Container } from "./ui";

const items = [
  { big: "3", unit: "коробки", title: "От 3 коробок", text: "Разные позиции можно сочетать в одном заказе. В каждой коробке — одна позиция." },
  { big: "14", unit: "дней", title: "14 дней", text: "В среднем после оплаты" },
  { title: "Цена до склада", text: "Доставка до нашего склада включена в цену растения." },
  { title: "Оплата после подтверждения", text: "Сначала подтверждаем наличие растений." },
];

export function Conditions() {
  return (
    <section aria-label="Условия закупки" className="border-y border-border bg-secondary">
      <Container className="grid gap-x-10 py-8 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr_1fr] lg:py-10">
        {items.map((it, i) => (
          <div key={it.title} className={`flex min-w-0 gap-4 border-border py-4 ${i > 0 ? "border-t sm:border-t-0" : ""} ${i > 1 ? "sm:border-t lg:border-t-0" : ""} lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0`}>
            {it.big ? (
              <p className="shrink-0 leading-none text-primary" aria-hidden>
                <span className="text-[52px] font-extrabold tracking-tight sm:text-[64px]">{it.big}</span>
              </p>
            ) : null}
            <div className="min-w-0 self-center">
              <h3 className="text-[17px] font-bold leading-tight">{it.title}</h3>
              <p className="mt-1 text-sm leading-snug text-muted-foreground">{it.text}</p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
