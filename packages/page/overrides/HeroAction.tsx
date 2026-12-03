import type { ReactNode } from "react";
import { Button, type ButtonSize, type ButtonVariant } from "@refineui/react";

export type HeroActionVariant = "primary" | "secondary" | "minimal" | undefined;

const variants: Record<Exclude<HeroActionVariant, undefined>, ButtonVariant> = {
  primary: "primary",
  secondary: "outline",
  minimal: "ghost",
};

export type HeroActionProps = {
  href: string;
  size?: ButtonSize;
  variant?: HeroActionVariant;
  external?: boolean;
  children?: ReactNode;
};

/** Starlight hero CTA drawn with RefineUI Button (matches ui.pelagornis.com home). */
export function HeroAction({
  href,
  size = "md",
  variant = "secondary",
  external = false,
  children,
}: HeroActionProps) {
  return (
    <Button asChild size={size} variant={variants[variant ?? "secondary"]}>
      <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children}
      </a>
    </Button>
  );
}
