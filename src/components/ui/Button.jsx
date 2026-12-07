import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-chip)] px-5 py-3 text-[15px] font-medium transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-deep shadow-soft",
  secondary: "border border-line bg-surface text-ink hover:border-brand/40 hover:text-brand",
  ghost: "text-muted hover:text-ink",
};

export const buttonClass = (variant = "primary", extra = "") => `${base} ${variants[variant]} ${extra}`;

export function ButtonLink({ to, variant = "primary", className = "", children, ...rest }) {
  return (
    <Link to={to} className={buttonClass(variant, className)} {...rest}>
      {children}
    </Link>
  );
}

export function Button({ variant = "primary", className = "", children, ...rest }) {
  return (
    <button type="button" className={buttonClass(variant, className)} {...rest}>
      {children}
    </button>
  );
}
