import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/catalog/ProductCard";

export default function ChargersPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <nav className="mb-6 text-sm text-slate">
            <a href="/" className="hover:text-steel">Home</a>
            <span className="mx-2">/</span>
            <span className="text-graphite">Chargers</span>
          </nav>

          <div className="mb-8">
            <h1 className="font-serif text-display-lg mb-4">Chargers</h1>
            <p className="text-slate max-w-2xl">
              Keep your devices powered with official Apple chargers and power adapters.
            </p>
          </div>

          <p className="text-slate">No products available yet.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
