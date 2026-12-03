import { contacts } from "@/data/china-fixtures";
import { Container } from "./ui";

/** Prototype shell only: the platform footer is used on transfer. */
export function Footer() {
  return (
    <footer className="border-t border-border pb-[calc(2rem+env(safe-area-inset-bottom))] pt-8 text-sm text-muted-foreground">
      <Container className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold text-foreground">Trade Flowers</p>
        <p className="flex flex-wrap gap-x-6 gap-y-1">
          <a className="rounded hover:text-primary focus-visible:outline-2 focus-visible:outline-ring" href={`mailto:${contacts.email}`}>{contacts.email}</a>
          <a className="rounded hover:text-primary focus-visible:outline-2 focus-visible:outline-ring" href={`tel:${contacts.phoneHref}`}>{contacts.phone}</a>
        </p>
      </Container>
    </footer>
  );
}
