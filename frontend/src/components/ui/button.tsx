import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25 disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                default: "bg-steel text-white hover:bg-steel/90",
                primary: "bg-steel text-white hover:bg-steel/90",
                accent: "bg-copper text-white hover:bg-copper/90",          // ← додати
                secondary: "bg-porcelain text-graphite hover:bg-porcelain/80",
                outline: "border border-hairline bg-paper hover:bg-porcelain",
                ghost: "hover:bg-porcelain",
                link: "text-steel underline-offset-4 hover:underline",
                destructive: "bg-red-600 text-white hover:bg-red-700",
            },
            size: {
                default: "h-11 px-6 py-2",
                sm: "h-9 px-4",
                lg: "h-12 px-8 text-base",
                icon: "h-11 w-11",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

export interface ButtonProps
    extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type">,
        VariantProps<typeof buttonVariants> {
    /** Якщо передано — рендериться як <Link>, а не <button>. */
    href?: string;
    /** Тип кнопки (тільки коли href не передано). */
    type?: "button" | "submit" | "reset";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, href, type = "button", children, ...props }, ref) => {
        const classes = cn(buttonVariants({ variant, size, className }));

        if (href) {
            return (
                <Link href={href} className={classes}>
                    {children}
                </Link>
            );
        }

        return (
            <button ref={ref} type={type} className={classes} {...props}>
                {children}
            </button>
        );
    }
);
Button.displayName = "Button";

export { Button, buttonVariants };