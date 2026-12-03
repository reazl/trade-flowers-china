import type { ReactNode } from "react";
import { PackageCheck, Video, MessagesSquare } from "lucide-react";
import { Container, H2 } from "./ui";

const points = [
  { icon: PackageCheck, t: "Проверка растений при получении", d: "Обсудите с менеджером проверку растений." },
  { icon: Video, t: "Видеообзор партии", d: "Видеообзор партии можно обсудить с менеджером." },
  { icon: MessagesSquare, t: "Связь с менеджером", d: "Вопросы по получению и качеству решаются через менеджера." },
];

/** mediaSlot: optional place for future real photos/videos of shipments. Empty by default. */
export function Quality({ mediaSlot }: { mediaSlot?: ReactNode }) {
  return (
    <section aria-labelledby="q-title" className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 rounded-xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <div className="min-w-0">
            <H2 id="q-title">Вы знаете, какие растения получаете</H2>
            {mediaSlot ? <div className="mt-6">{mediaSlot}</div> : null}
          </div>
          <ul className="grid gap-8 sm:grid-cols-3">
            {points.map(({ icon: Icon, t, d }) => (
              <li key={t} className="min-w-0">
                <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary"><Icon className="size-6" strokeWidth={1.6} aria-hidden /></span>
                <h3 className="mt-4 font-bold leading-snug">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
