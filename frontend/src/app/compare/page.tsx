import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { Scale, X, Star } from "lucide-react";

const products = [
  {
    id: 1,
    slug: "iphone-17-pro",
    name: "iPhone 17 Pro",
    image: "iPhone 17 Pro",
    price: 52999,
    oldPrice: 57999,
    inStock: true,
    rating: 4.8,
    specs: {
      display: "6.1\" Super Retina XDR",
      chip: "A17 Pro",
      camera: "48MP Main + 12MP Ultra Wide + 12MP Telephoto",
      battery: "Up to 29 hours video",
      storage: "128GB / 256GB / 512GB / 1TB",
      weight: "187g",
    },
  },
  {
    id: 2,
    slug: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max",
    image: "iPhone 17 Pro Max",
    price: 59999,
    oldPrice: null,
    inStock: true,
    rating: 4.9,
    specs: {
      display: "6.7\" Super Retina XDR",
      chip: "A17 Pro",
      camera: "48MP Main + 12MP Ultra Wide + 12MP Telephoto",
      battery: "Up to 33 hours video",
      storage: "256GB / 512GB / 1TB",
      weight: "221g",
    },
  },
];

export default function ComparePage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-serif text-display-lg mb-2">Compare Products</h1>
              <p className="text-slate">{products.length} items selected</p>
            </div>
            <Button variant="outline">Clear All</Button>
          </div>

          {products.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-hairline">
                    <th className="text-left py-4 px-4 font-medium w-48">Feature</th>
                    {products.map((product) => (
                      <th key={product.id} className="text-center py-4 px-4 font-medium min-w-[280px]">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate">Product {product.id}</span>
                          <button className="text-slate hover:text-sale">
                            <X size={18} />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {/* Product Images */}
                  <tr className="border-b border-hairline">
                    <td className="py-4 px-4 text-slate">Image</td>
                    {products.map((product) => (
                      <td key={product.id} className="py-4 px-4 text-center">
                        <div className="aspect-square bg-paper rounded border border-hairline flex items-center justify-center mx-auto max-w-[200px]">
                          <span className="text-sm text-slate">{product.image}</span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Product Name */}
                  <tr className="border-b border-hairline">
                    <td className="py-4 px-4 text-slate">Name</td>
                    {products.map((product) => (
                      <td key={product.id} className="py-4 px-4 text-center">
                        <a href={`/product/${product.slug}`} className="font-medium hover:text-steel">
                          {product.name}
                        </a>
                      </td>
                    ))}
                  </tr>

                  {/* Price */}
                  <tr className="border-b border-hairline">
                    <td className="py-4 px-4 text-slate">Price</td>
                    {products.map((product) => (
                      <td key={product.id} className="py-4 px-4 text-center">
                        <Price price={product.price} oldPrice={product.oldPrice} />
                      </td>
                    ))}
                  </tr>

                  {/* Rating */}
                  <tr className="border-b border-hairline">
                    <td className="py-4 px-4 text-slate">Rating</td>
                    {products.map((product) => (
                      <td key={product.id} className="py-4 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Star size={16} fill="currentColor" className="text-ok" />
                          <span className="font-medium">{product.rating}</span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Availability */}
                  <tr className="border-b border-hairline">
                    <td className="py-4 px-4 text-slate">Availability</td>
                    {products.map((product) => (
                      <td key={product.id} className="py-4 px-4 text-center">
                        {product.inStock ? (
                          <Badge tone="stock">In Stock</Badge>
                        ) : (
                          <Badge tone="outline">Out of Stock</Badge>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Specifications */}
                  {Object.entries(products[0].specs).map(([key, label]) => (
                    <tr key={key} className="border-b border-hairline">
                      <td className="py-4 px-4 text-slate capitalize">{key}</td>
                      {products.map((product) => (
                        <td key={product.id} className="py-4 px-4 text-center">
                          <span className="text-sm">{product.specs[key as keyof typeof product.specs]}</span>
                        </td>
                      ))}
                    </tr>
                  ))}

                  {/* Actions */}
                  <tr>
                    <td className="py-4 px-4"></td>
                    {products.map((product) => (
                      <td key={product.id} className="py-4 px-4 text-center">
                        <Button className="w-full" size="sm" disabled={!product.inStock}>
                          Add to Cart
                        </Button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-paper">
                <Scale size={32} className="text-slate" />
              </div>
              <h2 className="font-semibold text-xl mb-2">No products to compare</h2>
              <p className="text-slate mb-6">Add products to compare by clicking the scale icon</p>
              <Button href="/catalog">Browse Products</Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
