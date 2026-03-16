import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type BaseProps = {
  children: React.ReactNode;
  variant?: "primary" | "link";
  className?: string;
};

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    as?: "button";
    href?: never;
  };

type ButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    as: "a";
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles = {
  primary:
    "inline-flex items-center justify-center rounded-full bg-[color:var(--color-sage)] px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[color:var(--color-sage)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sage)] focus-visible:ring-offset-2",
  link: "group relative inline-flex items-center gap-1 text-sm font-medium text-[color:var(--color-earth)]/80 transition hover:text-[color:var(--color-earth)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-sage)] focus-visible:ring-offset-2 rounded",
};

const Button = (props: ButtonProps) => {
  const { children, variant = "primary", className = "", ...rest } = props;
  const styles = `${variantStyles[variant]} ${className}`.trim();

  if (props.as === "a") {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { as: _as, href, ...anchorRest } = rest as ButtonAsLink;
    return (
      <a className={styles} href={href} {...anchorRest}>
        <span>{children}</span>
        {variant === "link" && (
          <span aria-hidden="true" className="inline-block">
            →
          </span>
        )}
        {variant === "link" && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-(--color-earth) transition-transform duration-300 ease-out group-hover:scale-x-100"
          />
        )}
      </a>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { as: _as, type = "button", ...buttonRest } = rest as ButtonAsButton;
  return (
    <button type={type} className={styles} {...buttonRest}>
      {children}
      {variant === "link" && (
        <span aria-hidden="true" className="inline-block ml-1">→</span>
      )}
    </button>
  );
};


export default Button;
