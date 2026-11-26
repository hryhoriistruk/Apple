import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/catalog/ProductCard";

const products = [
  {
    id: 9,
    slug: "airpods-pro-2",
    name: "AirPods Pro 2 with USB-C",
    price: 8999,
    oldPrice: null,
    badge: "new" as const,
    inStock: true,
    rating: 4.7,
    reviewCount: 203,
  },
  {
    id: 10,
    slug: "airpods-max",
    name: "AirPods Max Silver",
    price: 19999,
    oldPrice: 24999,
    badge: "sale" as const,
    inStock: true,
    rating: 4.5,
    reviewCount: 89,
  },
];

export default function AirPodsPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <nav className="mb-6 text-sm text-slate">
            <a href="/" className="hover:text-steel">Home</a>
            <span className="mx-2">/</span>
            <span className="text-graphite">AirPods</span>
          </nav>

          <div className="mb-8">
            <h1 className="font-serif text-display-lg mb-4">AirPods</h1>
            <p className="text-slate max-w-2xl">
              Experience immersive sound with AirPods. From the Pro series with Active Noise Cancellation to the comfortable AirPods.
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
