import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Spinner } from "./spinner";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors duration-150 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[18px] [&_svg]:shrink-0 select-none",
  {
    variants: {
      variant: {
        /* v2 (README-v2 §2.6): one main action per screen */
        primary: "bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active",
        /* glass pill with a hairline — Waitlist, Watch, Share, Details */
        secondary: "border border-border-strong bg-surface/60 text-text hover:bg-bg-muted dark:bg-[rgba(234,237,255,0.06)] dark:hover:bg-[rgba(234,237,255,0.1)]",
        outline: "border border-border-strong bg-surface/60 text-text hover:bg-bg-muted dark:bg-[rgba(234,237,255,0.06)] dark:hover:bg-[rgba(234,237,255,0.1)]",
        /* quiet text action — Simulate breach, View all */
        ghost: "text-secondary hover:bg-bg-subtle hover:text-text",
        /* destructive but quiet — Stop copying, Revoke */
        "danger-ghost": "text-down hover:bg-down-soft",
        danger: "bg-danger text-bg hover:opacity-90",
        /* only Claim refund */
        success: "bg-up text-bg hover:opacity-90",
        soft: "bg-primary-soft text-primary-soft-text hover:bg-bg-muted",
        link: "text-primary-text hover:underline underline-offset-4 px-0 h-auto",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-5 text-[15px]",
        lg: "h-[52px] px-7 text-[15px]",
        icon: "h-11 w-11",
        "icon-sm": "h-9 w-9",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading, children, disabled, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <Spinner /> : null}
      {children}
    </button>
  ),
);
Button.displayName = "Button";
