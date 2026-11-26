import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FilterSidebar } from "@/components/catalog/FilterSidebar";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Button } from "@/components/ui/button";

// Demo data - will be replaced with API data in Phase 8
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

export default function CatalogPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-slate">
            <a href="/" className="hover:text-steel">Home</a>
            <span className="mx-2">/</span>
            <span className="text-graphite">Catalog</span>
          </nav>

          <h1 className="font-serif text-display-lg mb-8">All Products</h1>

          <div className="flex gap-8">
            {/* Filters Sidebar */}
            <div className="hidden lg:block">
              <FilterSidebar />
            </div>

            {/* Product Grid */}
            <div className="flex-1">
              {/* Sort and View Options */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-slate">Showing {products.length} products</p>
                <div className="flex items-center gap-4">
                  <select className="h-9 rounded border border-hairline bg-paper px-3 text-sm text-graphite focus:border-steel focus:outline-none">
                    <option>Sort by: Featured</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Newest</option>
                    <option>Best Selling</option>
                    <option>Rating</option>
                  </select>
                  <div className="hidden sm:flex gap-2">
                    <Button variant="outline" size="icon" aria-label="Grid view">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <rect x="2" y="2" width="7" height="7" rx="1" />
                        <rect x="11" y="2" width="7" height="7" rx="1" />
                        <rect x="2" y="11" width="7" height="7" rx="1" />
                        <rect x="11" y="11" width="7" height="7" rx="1" />
                      </svg>
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="List view">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <rect x="2" y="3" width="16" height="3" rx="1" />
                        <rect x="2" y="8.5" width="16" height="3" rx="1" />
                        <rect x="2" y="14" width="16" height="3" rx="1" />
                      </svg>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Products */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-2 mt-12">
                <Button variant="outline" size="sm" disabled>
                  Previous
                </Button>
                <Button variant="primary" size="sm">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  3
                </Button>
                <span className="px-2 text-slate">...</span>
                <Button variant="outline" size="sm">
                  12
                </Button>
                <Button variant="outline" size="sm">
                  Next
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
