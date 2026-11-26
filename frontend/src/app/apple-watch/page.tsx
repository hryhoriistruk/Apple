import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/catalog/ProductCard";

const products = [
  {
    id: 7,
    slug: "apple-watch-series-10",
    name: "Apple Watch Series 10 45mm GPS",
    price: 18999,
    oldPrice: 21999,
    badge: "sale" as const,
    inStock: true,
    rating: 4.6,
    reviewCount: 67,
  },
  {
    id: 8,
    slug: "apple-watch-ultra-2",
    name: "Apple Watch Ultra 2 49mm GPS",
    price: 27999,
    oldPrice: null,
    badge: null,
    inStock: true,
    rating: 4.8,
    reviewCount: 54,
  },
];

export default function AppleWatchPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <nav className="mb-6 text-sm text-slate">
            <a href="/" className="hover:text-steel">Home</a>
            <span className="mx-2">/</span>
            <span className="text-graphite">Apple Watch</span>
          </nav>

          <div className="mb-8">
            <h1 className="font-serif text-display-lg mb-4">Apple Watch</h1>
            <p className="text-slate max-w-2xl">
              The ultimate device for a healthy life. Track fitness, stay connected, and express your style with Apple Watch.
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
