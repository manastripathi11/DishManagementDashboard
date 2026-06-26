import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}

export const Button = ({ children, className, icon, variant = "primary", ...props }: ButtonProps) => (
  <button
    className={clsx(
      "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-ocean focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-offset-slate-950",
      variant === "primary" && "bg-ocean text-white hover:bg-cyan-800",
      variant === "secondary" &&
        "border border-slate-200 bg-white text-ink hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800",
      variant === "ghost" && "text-muted hover:bg-slate-100 hover:text-ink dark:hover:bg-slate-800",
      className
    )}
    type="button"
    {...props}
  >
    {icon}
    {children}
  </button>
);
