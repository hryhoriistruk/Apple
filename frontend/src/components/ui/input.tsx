import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "h-11 w-full rounded border border-hairline bg-paper px-3.5 text-[15px] text-graphite placeholder:text-slate/70",
        "transition-colors hover:border-graphite/40 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25",
        "aria-[invalid=true]:border-sale",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";
