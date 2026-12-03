import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { collections, sampleBatch } from "@/data/china-fixtures";
import { formatRub } from "@/data/batch";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/catalog-preview")({
  validateSearch: (s: Record<string, unknown>): { category?: string } =>
    typeof s["category"] === "string" ? { category: s["category"] } : {},
  head: () => ({ meta: [{ title: "Демонстрационный каталог — Trade Flowers" }, { name: "robots", content: "noindex" }] }),
  component: CatalogPreview,
});

/** Local demo of the transition only; not a working catalog or a real site route. */
function CatalogPreview() {
  const { category } = Route.useSearch();
  const active = collections.find((c) => c.slug === category);
  return (
    <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8">
      <Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-ring"><ArrowLeft className="size-4" aria-hidden /> На страницу Китая</Link>
      <p className="mt-6 inline-block rounded bg-foreground px-2 py-1 text-xs font-semibold text-background">Демонстрационный каталог</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{active ? active.title : "Каталог Китая"}</h1>
      <p className="mt-2 text-muted-foreground">Переход-заглушка. При переносе ведёт на существующий каталог платформы.</p>
      <nav aria-label="Подборки" className="mt-6 flex flex-wrap gap-2">
        {collections.map((c) => (
          <Link key={c.slug} to="/catalog-preview" search={{ category: c.slug }} aria-current={c.slug === category ? "true" : undefined}
            className={cn("rounded-full border px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-ring", c.slug === category ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary")}>
            {c.title} · {c.count}
          </Link>
        ))}
      </nav>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sampleBatch.items.map((it) => (
          <li key={it.sku} className="rounded-lg border border-border bg-card p-4">
            <img src={it.image.src} width={it.image.width} height={it.image.height} alt={it.name} className={cn("aspect-[4/3] w-full rounded-md", it.image.fit === "contain" ? "object-contain" : "object-cover")} />
            <p className="mt-3 text-xs text-muted-foreground">SKU {it.sku} · {it.meta}</p>
            <p className="font-bold">{it.name}</p>
            <p className="mt-1 text-sm">{it.plantsPerBox} растений в коробке · {formatRub(it.pricePerPlant)} / шт.</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs text-muted-foreground">Цены демонстрационные. Оформление заказа в прототипе не реализуется.</p>
    </div>
  );
}
