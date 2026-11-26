"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { Heart, Scale, ShoppingBag, Truck, Shield, Clock, Check, Star } from "lucide-react";

export default function ProductDetailPage() {
  const [selectedColor, setSelectedColor] = useState("titanium-blue");
  const [selectedStorage, setSelectedStorage] = useState("256gb");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const colors = [
    { id: "titanium-blue", name: "Titanium Blue", hex: "#1E3A5F" },
    { id: "titanium-white", name: "Titanium White", hex: "#E8E8E8" },
    { id: "titanium-black", name: "Titanium Black", hex: "#1C1C1E" },
    { id: "titanium-natural", name: "Titanium Natural", hex: "#8B7355" },
  ];

  const storageOptions = [
    { id: "128gb", name: "128 GB", price: 47999 },
    { id: "256gb", name: "256 GB", price: 52999 },
    { id: "512gb", name: "512 GB", price: 62999 },
    { id: "1tb", name: "1 TB", price: 74999 },
  ];

  const images = [0, 1, 2, 3, 4]; // Placeholder indices

  const currentPrice = storageOptions.find((s) => s.id === selectedStorage)?.price || 52999;
  const oldPrice = selectedStorage === "256gb" ? 57999 : null;

  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-slate">
            <a href="/" className="hover:text-steel">Home</a>
            <span className="mx-2">/</span>
            <a href="/iphone" className="hover:text-steel">iPhone</a>
            <span className="mx-2">/</span>
            <span className="text-graphite">iPhone 17 Pro</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Product Gallery */}
            <div>
              <div className="aspect-square bg-paper rounded-lg border border-hairline mb-4 flex items-center justify-center overflow-hidden">
                <span className="text-slate text-lg">Main Product Image {selectedImage + 1}</span>
                <Badge tone="outline" className="absolute top-4 left-4 bg-paper">
                  DEMO
                </Badge>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {images.map((idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square bg-paper rounded border ${
                      selectedImage === idx ? "border-steel" : "border-hairline"
                    } flex items-center justify-center hover:border-steel transition-colors`}
                  >
                    <span className="text-xs text-slate">{idx + 1}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <Badge tone="new" className="mb-4">New Arrival</Badge>
              <h1 className="font-serif text-display-lg mb-2">iPhone 17 Pro</h1>
              <p className="text-slate mb-6">
                The most powerful iPhone ever. A17 Pro chip. Titanium design. 48MP camera system.
              </p>

              <div className="flex items-center gap-2 mb-6">
                <div className="flex text-ok">
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                </div>
                <span className="text-sm text-slate">4.8 (124 reviews)</span>
              </div>

              <Price price={currentPrice} oldPrice={oldPrice} size="lg" className="mb-6" />

              <Badge tone="stock" className="mb-8">In Stock</Badge>

              {/* Color Selection */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Color: {colors.find((c) => c.id === selectedColor)?.name}</h3>
                <div className="flex gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(color.id)}
                      className={`w-10 h-10 rounded-full border-2 ${
                        selectedColor === color.id ? "border-steel ring-2 ring-steel/30" : "border-hairline"
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Storage Selection */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Storage</h3>
                <div className="grid grid-cols-2 gap-3">
                  {storageOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSelectedStorage(option.id)}
                      className={`p-3 rounded border text-left ${
                        selectedStorage === option.id
                          ? "border-steel bg-steel/5"
                          : "border-hairline hover:border-steel/50"
                      }`}
                    >
                      <div className="font-medium">{option.name}</div>
                      <div className="text-sm text-slate">{option.price.toLocaleString()} ₴</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Quantity</h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded border border-hairline bg-paper flex items-center justify-center hover:border-steel transition-colors"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded border border-hairline bg-paper flex items-center justify-center hover:border-steel transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-8">
                <Button size="lg" className="flex-1">
                  <ShoppingBag size={18} className="mr-2" />
                  Add to Cart
                </Button>
                <Button variant="outline" size="lg" className="flex-1">
                  Buy Now
                </Button>
                <Button variant="outline" size="icon" className="h-12 w-12" aria-label="Add to favorites">
                  <Heart size={20} />
                </Button>
                <Button variant="outline" size="icon" className="h-12 w-12" aria-label="Compare">
                  <Scale size={20} />
                </Button>
              </div>

              {/* Delivery Info */}
              <div className="border-t border-hairline pt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Truck size={20} className="text-steel mt-0.5" />
                  <div>
                    <h4 className="font-medium mb-1">Free Delivery</h4>
                    <p className="text-sm text-slate">Free shipping on orders over 5,000 ₴</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield size={20} className="text-steel mt-0.5" />
                  <div>
                    <h4 className="font-medium mb-1">Official Warranty</h4>
                    <p className="text-sm text-slate">12-month official Apple warranty</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={20} className="text-steel mt-0.5" />
                  <div>
                    <h4 className="font-medium mb-1">14-Day Returns</h4>
                    <p className="text-sm text-slate">Easy returns within 14 days of purchase</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Description */}
          <div className="mt-16 border-t border-hairline pt-12">
            <h2 className="font-serif text-display-md mb-6">Description</h2>
            <div className="prose prose-lg max-w-none text-slate">
              <p className="mb-4">
                iPhone 17 Pro represents the pinnacle of smartphone technology. Crafted from aerospace-grade titanium,
                it's the lightest Pro model ever while being incredibly durable. The A17 Pro chip delivers unprecedented
                performance with a 6-core GPU that's up to 20% faster than the previous generation.
              </p>
              <p className="mb-4">
                The 48MP Main camera captures stunning detail in any lighting condition, while the new 5x Telephoto
                camera brings distant subjects closer with remarkable clarity. Cinematic mode now shoots in 4K HDR at
                30 fps, making your videos look like professional productions.
              </p>
              <p>
                With all-day battery life and up to 29 hours of video playback, iPhone 17 Pro keeps up with your busiest
                days. The Super Retina XDR display with ProMotion technology delivers incredibly smooth visuals and
                always-on functionality.
              </p>
            </div>
          </div>

          {/* Specifications */}
          <div className="mt-16 border-t border-hairline pt-12">
            <h2 className="font-serif text-display-md mb-6">Specifications</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-hairline">
                  <span className="text-slate">Display</span>
                  <span className="font-medium">6.1\" Super Retina XDR</span>
                </div>
                <div className="flex justify-between py-3 border-b border-hairline">
                  <span className="text-slate">Chip</span>
                  <span className="font-medium">A17 Pro</span>
                </div>
                <div className="flex justify-between py-3 border-b border-hairline">
                  <span className="text-slate">Camera</span>
                  <span className="font-medium">48MP Main + 12MP Ultra Wide + 12MP Telephoto</span>
                </div>
                <div className="flex justify-between py-3 border-b border-hairline">
                  <span className="text-slate">Battery</span>
                  <span className="font-medium">Up to 29 hours video playback</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-hairline">
                  <span className="text-slate">Storage</span>
                  <span className="font-medium">128GB / 256GB / 512GB / 1TB</span>
                </div>
                <div className="flex justify-between py-3 border-b border-hairline">
                  <span className="text-slate">Material</span>
                  <span className="font-medium">Titanium</span>
                </div>
                <div className="flex justify-between py-3 border-b border-hairline">
                  <span className="text-slate">Water Resistance</span>
                  <span className="font-medium">IP68</span>
                </div>
                <div className="flex justify-between py-3 border-b border-hairline">
                  <span className="text-slate">5G</span>
                  <span className="font-medium">Supported</span>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="mt-16 border-t border-hairline pt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-display-md">Reviews</h2>
              <Button variant="outline">Write a Review</Button>
            </div>
            
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-paper rounded-lg p-6 border border-hairline">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-porcelain flex items-center justify-center">
                        <span className="text-sm font-medium">U{i}</span>
                      </div>
                      <div>
                        <div className="font-medium">User {i}</div>
                        <div className="text-xs text-slate">Verified Purchase</div>
                      </div>
                    </div>
                    <div className="flex text-ok text-sm">
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                      <Star size={16} fill="currentColor" />
                    </div>
                  </div>
                  <p className="text-slate text-sm">
                    Excellent phone! The camera quality is amazing and battery life is incredible. Highly recommend
                    upgrading to the Pro model.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
