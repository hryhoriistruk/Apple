import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

const products = [
  {
    id: 1,
    slug: "iphone-17-pro",
    name: "iPhone 17 Pro 256GB Titanium Blue",
    price: 52999,
    oldPrice: 57999,
    badge: "new" as const,
    inStock: true,
    rating: 4.8,
    reviewCount: 124,
  },
  {
    id: 4,
    slug: "macbook-pro-14",
    name: "MacBook Pro 14\" M4 Pro 18GB/512GB",
    price: 72999,
    oldPrice: null,
    badge: "new" as const,
    inStock: true,
    rating: 4.9,
    reviewCount: 78,
  },
];

export default function FavoritesPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-serif text-display-lg mb-2">Favorites</h1>
              <p className="text-slate">{products.length} items</p>
            </div>
            {products.length > 0 && (
              <Button variant="outline">
                <Heart size={18} className="mr-2" />
                Add All to Cart
              </Button>
            )}
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-paper">
                <Heart size={32} className="text-slate" />
              </div>
              <h2 className="font-semibold text-xl mb-2">Your favorites list is empty</h2>
              <p className="text-slate mb-6">Save items you love by clicking the heart icon</p>
              <Button href="/catalog">Browse Products</Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
