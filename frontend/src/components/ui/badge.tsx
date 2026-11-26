import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium", {
  variants: {
    tone: {
      neutral: "bg-graphite/[0.07] text-graphite",
      sale: "bg-sale text-white",
      new: "bg-steel text-white",
      stock: "bg-ok/10 text-ok",
      outline: "border border-hairline text-slate",
    },
  },
  defaultVariants: { tone: "neutral" },
});

export function Badge({
  className, tone, ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
