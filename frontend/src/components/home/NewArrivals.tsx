import Link from "next/link";
import { Heart, Scale, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";

const products = [
  {
    id: 5,
    slug: "airpods-pro-2",
    name: "AirPods Pro 2 with USB-C",
    price: 8999,
    oldPrice: null,
    badge: "new",
    inStock: true,
  },
  {
    id: 6,
    slug: "macbook-pro-14",
    name: "MacBook Pro 14\" M4 Pro 18GB/512GB",
    price: 72999,
    oldPrice: null,
    badge: "new",
    inStock: true,
  },
  {
    id: 7,
    slug: "ipad-air-13",
    name: "iPad Air 13\" M2 256GB Wi-Fi",
    price: 24999,
    oldPrice: null,
    badge: "new",
    inStock: true,
  },
  {
    id: 8,
    slug: "apple-watch-ultra-2",
    name: "Apple Watch Ultra 2 49mm GPS",
    price: 27999,
    oldPrice: null,
    badge: "new",
    inStock: true,
  },
];

export function NewArrivals() {
  return (
    <section className="py-16 bg-porcelain">
      <div className="shell">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-display-md">New Arrivals</h2>
          <Link href="/catalog?sort=newest" className="text-steel hover:underline text-sm font-medium">
            View All →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <article
              key={product.id}
              className="group rounded-lg border border-hairline bg-paper p-4 hover:border-steel/30 transition-colors"
            >
              <div className="relative aspect-square mb-4 bg-porcelain rounded flex items-center justify-center">
                <span className="text-slate text-sm">Product Image</span>
                {product.badge && (
                  <Badge tone="new" className="absolute left-2 top-2">
                    New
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
