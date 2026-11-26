import { cn } from "@/lib/utils";
import { discountPercent, formatUAH } from "@/lib/format";
import { Badge } from "./badge";

type Props = { price: number; oldPrice?: number | null; size?: "md" | "lg"; className?: string };

export function Price({ price, oldPrice, size = "md", className }: Props) {
  const pct = discountPercent(price, oldPrice);
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2.5 gap-y-1", className)}>
      <span className={cn("font-semibold tabular-nums", size === "lg" ? "text-3xl" : "text-lg")}>
        {formatUAH(price)}
      </span>
      {pct && (
        <>
          <span className="text-sm text-slate line-through tabular-nums">{formatUAH(oldPrice!)}</span>
          <Badge tone="sale">−{pct}%</Badge>
        </>
      )}
    </div>
  );
}
