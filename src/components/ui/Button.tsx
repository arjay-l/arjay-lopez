import type { ElementType, ReactNode } from "react";

type ButtonProps = {
  className?: string;
  children?: ReactNode;
  variant?: "primary" | "secondary" | "neutral" | "base";
  size?: "xs" | "sm" | "md" | "lg" | "none";
  as?: ElementType;
  disabled?: boolean;
  to?: string;
  href?: string;
  target?: string;
  onClick?: () => void;
};

export const Button = ({ className, children, variant = "base", size = "none", disabled = false, as: Component = "button", to, href, target, onClick }: ButtonProps) => {
  const base = "transition duration-200 cursor-pointer";

  const variants = {
    primary: "bg-primary text-tertiary-2 hover:bg-primary/80",
    secondary: "ring ring-outline text-primary hover:bg-white/2",
    neutral: "bg-dark-5 text-secondary hover:bg-dark-5/80",
    base: "",
  };

  const sizes = {
    xs: "py-1 text-xs",
    sm: "py-2 text-sm",
    md: "py-3",
    lg: "py-4 text-lg",
    none: "",
  };

  return (
    <Component
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
      onClick={onClick}
      disabled={disabled}
      to={to}
      href={href}
      target={target}
    >
      {children}
    </Component>
  );
};