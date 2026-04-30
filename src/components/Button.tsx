import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-neutral-900 text-white hover:bg-neutral-800 disabled:bg-neutral-300 disabled:text-neutral-500",
  secondary:
    "bg-white text-neutral-900 border border-neutral-300 hover:border-neutral-900 disabled:opacity-50",
  ghost:
    "bg-transparent text-neutral-700 hover:text-neutral-900 disabled:opacity-40",
};

const base =
  "inline-flex items-center justify-center rounded-lg px-6 py-3 text-base font-medium transition-colors disabled:cursor-not-allowed";

type LinkButtonProps = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

export function LinkButton({
  href,
  variant = "primary",
  children,
  className = "",
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
