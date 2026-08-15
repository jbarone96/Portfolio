import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import { cn } from "../../utils/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

type AnchorButtonProps = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonProps = AnchorButtonProps | NativeButtonProps;

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-neutral-100 text-neutral-950 hover:bg-white",

  secondary:
    "border border-neutral-800 bg-transparent text-neutral-100 hover:border-neutral-600 hover:bg-neutral-900",

  ghost:
    "bg-transparent text-neutral-400 hover:text-neutral-100",
};

function Button(props: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium",
    "transition-all duration-300",
    variants[props.variant ?? "primary"],
    props.className
  );

  if ("href" in props && typeof props.href === "string") {
    const {
      href,
      children,
      variant: _variant,
      className: _className,
      ...anchorProps
    } = props;

    return (
      <a
        href={href}
        className={classes}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const {
    children,
    variant: _variant,
    className: _className,
    ...buttonProps
  } = props;

  return (
    <button
      type="button"
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
}

export default Button;