import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  /** "metal" = original brushed-metal artwork (use on dark surfaces). "flat" = single-color, inherits text color. */
  variant?: "metal" | "flat";
  size?: "sm" | "md" | "lg";
  withWordmark?: boolean;
  className?: string;
};

const heights = { sm: 22, md: 30, lg: 48 } as const;

export function Logo({ variant = "flat", size = "md", withWordmark = true, className }: Props) {
  const h = heights[size];
  const w = Math.round(h * (457 / 352));

  return (
    <Link href="/" aria-label="LOKYNEX SHOP — на головну" className={cn("inline-flex items-center gap-3", className)}>
      {variant === "metal" ? (
        <Image src="/brand/monogram-metal.png" alt="" width={w} height={h} priority />
      ) : (
        <svg width={w} height={h} viewBox="0 0 457 352" aria-hidden="true" className="text-current">
          <path fill="currentColor" fillRule="evenodd" d="M10 10H152Q174 10 194 34L375 222V10H447V340H394L150 90Q140 68 120 66H80V280H160L222 340H10Z" />
          <path fill="currentColor" d="M137 118L338 340H266L143 207Q137 200 137 190Z" />
        </svg>
      )}
      {withWordmark && (
        <span className="leading-none">
          <span className="block font-sans font-semibold tracking-[0.18em]" style={{ fontSize: h * 0.5 }}>
            LOKYNEX
          </span>
          <span className="mt-1 block font-sans font-light tracking-[0.42em] text-slate" style={{ fontSize: h * 0.3 }}>
            SHOP
          </span>
        </span>
      )}
    </Link>
  );
}
