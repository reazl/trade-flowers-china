import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "light" | "ghostLight";
const styles: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-deep",
  secondary: "border border-input bg-card text-foreground hover:border-primary hover:text-primary",
  light: "bg-primary-foreground text-primary-deep hover:bg-secondary",
  ghostLight: "border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10",
};

export function Btn({ variant = "primary", className, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      type="button"
      {...p}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        styles[variant],
        className,
      )}
    />
  );
}

export const Container = ({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) => (
  <div {...p} className={cn("mx-auto w-full max-w-[1280px] px-5 sm:px-8", className)} />
);

export const Eyebrow = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <p className={cn("text-xs font-semibold uppercase tracking-[0.14em] text-primary", className)}>{children}</p>
);

export const H2 = ({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <h2 id={id} className={cn("text-[28px] font-bold leading-[1.15] tracking-tight text-balance sm:text-[38px]", className)}>{children}</h2>
);
