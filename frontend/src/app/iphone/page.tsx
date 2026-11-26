import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Button } from "@/components/ui/button";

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
    id: 2,
    slug: "iphone-17",
    name: "iPhone 17 128GB Midnight",
    price: 32999,
    oldPrice: null,
    badge: null,
    inStock: true,
    rating: 4.6,
    reviewCount: 89,
  },
  {
    id: 3,
    slug: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max 256GB Titanium Blue",
    price: 59999,
    oldPrice: null,
    badge: "new" as const,
    inStock: true,
    rating: 4.9,
    reviewCount: 67,
  },
  {
    id: 4,
    slug: "iphone-16-pro",
    name: "iPhone 16 Pro 256GB Deep Black",
    price: 44999,
    oldPrice: 49999,
    badge: "sale" as const,
    inStock: true,
    rating: 4.7,
    reviewCount: 203,
  },
  {
    id: 5,
    slug: "iphone-16",
    name: "iPhone 16 128GB Pink",
    price: 27999,
    oldPrice: null,
    badge: null,
    inStock: true,
    rating: 4.5,
    reviewCount: 156,
  },
  {
    id: 6,
    slug: "iphone-se",
    name: "iPhone SE 128GB Midnight",
    price: 18999,
    oldPrice: null,
    badge: null,
    inStock: true,
    rating: 4.3,
    reviewCount: 89,
  },
];

export default function IPhonePage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <nav className="mb-6 text-sm text-slate">
            <a href="/" className="hover:text-steel">Home</a>
            <span className="mx-2">/</span>
            <span className="text-graphite">iPhone</span>
          </nav>

          <div className="mb-8">
            <h1 className="font-serif text-display-lg mb-4">iPhone</h1>
            <p className="text-slate max-w-2xl">
              Discover the latest iPhone models with powerful features, stunning cameras, and all-day battery life. 
              From the Pro series to the affordable SE, find the perfect iPhone for you.
            </p>
          </div>

          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-slate">Showing {products.length} products</p>
            <select className="h-9 rounded border border-hairline bg-paper px-3 text-sm text-graphite focus:border-steel focus:outline-none">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
              <option>Best Selling</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
