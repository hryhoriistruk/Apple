import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/catalog/ProductCard";

const products = [
  {
    id: 5,
    slug: "ipad-pro-13",
    name: "iPad Pro 13\" M4 256GB Wi-Fi",
    price: 42999,
    oldPrice: null,
    badge: null,
    inStock: true,
    rating: 4.7,
    reviewCount: 45,
  },
  {
    id: 6,
    slug: "ipad-air-13",
    name: "iPad Air 13\" M2 256GB Wi-Fi",
    price: 24999,
    oldPrice: null,
    badge: "new" as const,
    inStock: true,
    rating: 4.5,
    reviewCount: 32,
  },
];

export default function IPadPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <nav className="mb-6 text-sm text-slate">
            <a href="/" className="hover:text-steel">Home</a>
            <span className="mx-2">/</span>
            <span className="text-graphite">iPad</span>
          </nav>

          <div className="mb-8">
            <h1 className="font-serif text-display-lg mb-4">iPad</h1>
            <p className="text-slate max-w-2xl">
              From the ultra-portable iPad mini to the powerful iPad Pro, find the perfect tablet for work, creativity, and entertainment.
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
