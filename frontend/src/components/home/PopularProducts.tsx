import Link from "next/link";
import { Heart, Scale, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";

// Demo data - will be replaced with API data in Phase 8
const products = [
  {
    id: 1,
    slug: "iphone-17-pro",
    name: "iPhone 17 Pro 256GB",
    price: 52999,
    oldPrice: 57999,
    badge: "new",
    inStock: true,
  },
  {
    id: 2,
    slug: "macbook-air-m3",
    name: "MacBook Air 13\" M3 8GB/256GB",
    price: 45999,
    oldPrice: 51999,
    badge: "sale",
    inStock: true,
  },
  {
    id: 3,
    slug: "ipad-pro-13",
    name: "iPad Pro 13\" M4 256GB Wi-Fi",
    price: 42999,
    oldPrice: null,
    badge: null,
    inStock: true,
  },
  {
    id: 4,
    slug: "apple-watch-series-10",
    name: "Apple Watch Series 10 45mm GPS",
    price: 18999,
    oldPrice: 21999,
    badge: "sale",
    inStock: true,
  },
];

export function PopularProducts() {
  return (
    <section className="py-16 bg-paper">
      <div className="shell">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-display-md">Popular Products</h2>
          <Link href="/catalog" className="text-steel hover:underline text-sm font-medium">
            View All →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <article
              key={product.id}
              className="group rounded-lg border border-hairline bg-porcelain p-4 hover:border-steel/30 transition-colors"
            >
              <div className="relative aspect-square mb-4 bg-paper rounded flex items-center justify-center">
                <span className="text-slate text-sm">Product Image</span>
                {product.badge && (
                  <Badge
                    tone={product.badge === "sale" ? "sale" : "new"}
                    className="absolute left-2 top-2"
                  >
                    {product.badge === "sale" ? "Sale" : "New"}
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
              
              <Link href={`/product/${product.slug}`}>
                <h3 className="line-clamp-2 text-[15px] font-medium text-graphite hover:text-steel transition-colors mb-2">
                  {product.name}
                </h3>
              </Link>
              
              {product.inStock && (
                <Badge tone="stock" className="mb-3">In Stock</Badge>
              )}
              
              <Price price={product.price} oldPrice={product.oldPrice} className="mb-4" />
              
              <Button className="w-full" size="sm">
                <ShoppingBag size={16} className="mr-2" />
                Add to Cart
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
