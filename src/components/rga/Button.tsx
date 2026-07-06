import type { AnchorHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-rga-blood text-rga-cream-light hover:bg-rga-blood-hover",
  secondary:
    "border border-rga-navy text-rga-navy hover:bg-rga-navy hover:text-rga-cream-light",
  ghost:
    "text-rga-navy underline decoration-rga-blood underline-offset-4 hover:text-rga-blood",
};

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
}

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <a
      className={`inline-flex items-center justify-center px-8 py-4 text-[13px] font-medium uppercase tracking-[0.1em] transition-colors duration-[250ms] ease-out ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
