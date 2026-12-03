import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChinaLanding } from "@/components/china/ChinaLanding";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Горшечные растения оптом из Китая — Trade Flowers" },
      { name: "description", content: "Классические и коллекционные горшечные растения из Китая для бизнеса. Закупка от 3 коробок, доставка до склада включена в цену." },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  // Transfer point: Cursor binds this callback to the existing China catalog route.
  return <ChinaLanding onOpenCatalog={(slug) => navigate({ to: "/catalog-preview", search: slug ? { category: slug } : {} })} />;
}
