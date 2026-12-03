import { Container, H2 } from "./ui";

const steps = [
  ["Выберите растения", "Посмотрите ассортимент и количество растений в коробке"],
  ["Соберите партию", "От 3 коробок, с возможностью сочетать позиции"],
  ["Получите подтверждение", "Подтверждаем наличие выбранных растений"],
  ["Оплатите заказ", "После подтверждения наличия"],
  ["Дождитесь поставки", "В среднем 14 дней после оплаты до нашего склада"],
  ["Получите растения", "Детали получения согласуйте с менеджером"],
];

export function Steps() {
  return (
    <section id="how" aria-labelledby="steps-title" className="border-t border-border py-16 sm:py-24">
      <Container>
        <H2 id="steps-title" className="max-w-2xl">От выбора растений до получения заказа</H2>
        <ol className="mt-10 grid gap-0 md:grid-cols-3 lg:grid-cols-6 lg:gap-6">
          {steps.map(([t, d], i) => (
            <li key={t} className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-4 pb-6 md:block md:pb-8 md:pr-4 lg:pr-0">
              <span className="flex size-10 items-center justify-center rounded-full border-2 border-primary bg-background text-sm font-bold text-primary">{i + 1}</span>
              {i < steps.length - 1 ? <span aria-hidden className="absolute left-5 top-10 h-[calc(100%-40px)] w-px bg-border md:hidden" /> : null}
              <div className="min-w-0 md:mt-4">
                <h3 className="font-bold leading-snug">{t}</h3>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
