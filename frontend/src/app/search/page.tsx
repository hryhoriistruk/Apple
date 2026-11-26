"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search as SearchIcon, X } from "lucide-react";

export default function SearchPage() {
  const [query, setQuery] = useState("");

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
  ];

  const recentSearches = ["iPhone 17", "MacBook Air", "AirPods Pro", "Apple Watch"];

  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <h1 className="font-serif text-display-lg mb-8">Search</h1>

          {/* Search Input */}
          <div className="mb-8">
            <div className="relative">
              <SearchIcon size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate" />
              <Input
                type="text"
                placeholder="Search for products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-12 h-12 text-base"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate hover:text-graphite"
                >
                  <X size={20} />
                </button>
              )}
            </div>
          </div>

          {!query ? (
            <>
              {/* Recent Searches */}
              <div className="mb-12">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-lg">Recent Searches</h2>
                  <Button variant="ghost" size="sm">Clear All</Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((search) => (
                    <button
                      key={search}
                      onClick={() => setQuery(search)}
                      className="px-4 py-2 rounded-full border border-hairline bg-paper text-sm text-graphite hover:border-steel transition-colors"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>

              {/* Popular Categories */}
              <div>
                <h2 className="font-semibold text-lg mb-4">Popular Categories</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {["iPhone", "MacBook", "iPad", "Apple Watch", "AirPods", "Accessories"].map((category) => (
                    <a
                      key={category}
                      href={`/${category.toLowerCase().replace(" ", "-")}`}
                      className="block p-4 rounded-lg border border-hairline bg-paper hover:border-steel transition-colors"
                    >
                      <span className="font-medium">{category}</span>
                    </a>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between mb-6">
                <p className="text-slate">
                  {products.length} results for "<span className="text-graphite">{query}</span>"
                </p>
                <select className="h-9 rounded border border-hairline bg-paper px-3 text-sm text-graphite focus:border-steel focus:outline-none">
                  <option>Sort by: Relevance</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>

              {products.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-slate mb-4">No products found for "{query}"</p>
                  <p className="text-sm text-slate">Try different keywords or browse our categories</p>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
