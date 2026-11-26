import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/catalog/ProductCard";

const products = [
  {
    id: 3,
    slug: "macbook-air-m3",
    name: "MacBook Air 13\" M3 8GB/256GB",
    price: 45999,
    oldPrice: 51999,
    badge: "sale" as const,
    inStock: true,
    rating: 4.9,
    reviewCount: 156,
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
  {
    id: 11,
    slug: "mac-studio",
    name: "Mac Studio M2 Max 32GB/512GB",
    price: 64999,
    oldPrice: null,
    badge: null,
    inStock: false,
    rating: 4.8,
    reviewCount: 23,
  },
];

export default function MacBookPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <nav className="mb-6 text-sm text-slate">
            <a href="/" className="hover:text-steel">Home</a>
            <span className="mx-2">/</span>
            <span className="text-graphite">MacBook</span>
          </nav>

          <div className="mb-8">
            <h1 className="font-serif text-display-lg mb-4">MacBook</h1>
            <p className="text-slate max-w-2xl">
              Experience the power of Apple silicon with MacBook Air and MacBook Pro. 
              Ultra-fast performance, incredible battery life, and stunning Retina displays.
            </p>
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
