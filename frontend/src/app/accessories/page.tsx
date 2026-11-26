import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/catalog/ProductCard";

const products = [
  {
    id: 12,
    slug: "magic-keyboard",
    name: "Magic Keyboard with Touch ID",
    price: 5999,
    oldPrice: null,
    badge: null,
    inStock: true,
    rating: 4.4,
    reviewCount: 45,
  },
];

export default function AccessoriesPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <nav className="mb-6 text-sm text-slate">
            <a href="/" className="hover:text-steel">Home</a>
            <span className="mx-2">/</span>
            <span className="text-graphite">Accessories</span>
          </nav>

          <div className="mb-8">
            <h1 className="font-serif text-display-lg mb-4">Accessories</h1>
            <p className="text-slate max-w-2xl">
              Complete your Apple experience with official accessories including cases, chargers, keyboards, and more.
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
