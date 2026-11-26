import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/catalog/ProductCard";

export default function OtherPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <nav className="mb-6 text-sm text-slate">
            <a href="/" className="hover:text-steel">Home</a>
            <span className="mx-2">/</span>
            <span className="text-graphite">Other</span>
          </nav>

          <div className="mb-8">
            <h1 className="font-serif text-display-lg mb-4">Other Products</h1>
            <p className="text-slate max-w-2xl">
              Explore other Apple products and accessories.
            </p>
          </div>

          <p className="text-slate">No products available yet.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
