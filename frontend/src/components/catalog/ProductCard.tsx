import Link from "next/link";
import { Heart, Scale, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";

type ProductCardProps = {
  id: number;
  slug: string;
  name: string;
  price: number;
  oldPrice?: number | null;
  badge?: "new" | "sale" | null;
  inStock: boolean;
  rating?: number;
  reviewCount?: number;
};

export function ProductCard({
  id,
  slug,
  name,
  price,
  oldPrice,
  badge,
  inStock,
  rating,
  reviewCount,
}: ProductCardProps) {
  return (
    <article className="group rounded-lg border border-hairline bg-paper p-4 hover:border-steel/30 transition-colors">
      <div className="relative aspect-square mb-4 bg-porcelain rounded flex items-center justify-center overflow-hidden">
        <span className="text-slate text-sm">Product Image</span>
        {badge && (
          <Badge tone={badge === "sale" ? "sale" : "new"} className="absolute left-2 top-2">
            {badge === "sale" ? "Sale" : "New"}
          </Badge>
        )}
        <Badge tone="outline" className="absolute left-2 top-2 bg-paper">
          DEMO
        </Badge>
        <div className="absolute right-2 top-2 flex flex-col gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 bg-paper"
            aria-label="Add to favorites"
          >
            <Heart size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 bg-paper"
            aria-label="Compare"
          >
            <Scale size={16} />
          </Button>
        </div>
      </div>

      <Link href={`/product/${slug}`}>
        <h3 className="line-clamp-2 text-[15px] font-medium text-graphite hover:text-steel transition-colors mb-2">
          {name}
        </h3>
      </Link>

      {rating && (
        <div className="flex items-center gap-2 mb-2">
          <div className="flex text-ok">
            {"★".repeat(Math.floor(rating))}
            <span className="text-hairline">{"★".repeat(5 - Math.floor(rating))}</span>
          </div>
          {reviewCount && (
            <span className="text-xs text-slate">({reviewCount})</span>
          )}
        </div>
      )}

      {inStock ? (
        <Badge tone="stock" className="mb-3">In Stock</Badge>
      ) : (
        <Badge tone="outline" className="mb-3">Out of Stock</Badge>
      )}

      <Price price={price} oldPrice={oldPrice} className="mb-4" />

      <Button className="w-full" size="sm" disabled={!inStock}>
        <ShoppingBag size={16} className="mr-2" />
        {inStock ? "Add to Cart" : "Out of Stock"}
      </Button>
    </article>
  );
}
