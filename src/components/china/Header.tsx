import logo from "@/assets/trade-flowers-logo.jpg.asset.json";
import { Container, Btn } from "./ui";
import { useChina } from "./prototype-context";

const nav = [
  { href: "#assortment", label: "Ассортимент" },
  { href: "#how", label: "Как заказать" },
  { href: "#faq", label: "Вопросы" },
];

/** Prototype shell only: replaced by the platform header on transfer. */
export function Header() {
  const { onConsult } = useChina();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" className="shrink-0 rounded focus-visible:outline-2 focus-visible:outline-ring" aria-label="Trade Flowers — в начало">
          <img src={logo.url} alt="Trade Flowers" width={1280} height={597} className="h-9 w-auto mix-blend-multiply sm:h-10" />
        </a>
        <nav aria-label="Разделы страницы" className="hidden md:block">
          <ul className="flex gap-8 text-[15px] font-medium text-muted-foreground">
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} className="rounded py-2 hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <Btn variant="secondary" onClick={onConsult} className="min-h-10 px-4 text-sm">Обсудить закупку</Btn>
      </Container>
    </header>
  );
}
