import { Store, ShoppingBag, Gem, Warehouse } from "lucide-react";
import { Container, H2 } from "./ui";

const items = [
  { icon: Store, t: "Магазины растений и цветочные салоны", d: "Дополняйте привычный ассортимент новыми позициями" },
  { icon: ShoppingBag, t: "Продавцы на маркетплейсах", d: "Подбирайте растения под свою товарную матрицу" },
  { icon: Gem, t: "Специализированные и коллекционные магазины", d: "Находите необычные сорта и выразительную листву" },
  { icon: Warehouse, t: "Крупные магазины и садовые центры", d: "Планируйте закупку коробками под объём продаж" },
];

export function Audience() {
  return (
    <section aria-labelledby="aud-title" className="py-16 sm:py-24">
      <Container className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <H2 id="aud-title">Растения из Китая для вашего бизнеса</H2>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {items.map(({ icon: Icon, t, d }) => (
            <li key={t} className="flex gap-4 border-t border-border py-5">
              <Icon className="mt-0.5 size-6 shrink-0 text-primary" strokeWidth={1.6} aria-hidden />
              <div className="min-w-0">
                <h3 className="font-bold leading-snug">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
