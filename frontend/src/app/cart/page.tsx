"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";

const cartItems = [
  {
    id: 1,
    slug: "iphone-17-pro",
    name: "iPhone 17 Pro 256GB Titanium Blue",
    price: 52999,
    oldPrice: 57999,
    quantity: 1,
    inStock: true,
  },
  {
    id: 9,
    slug: "airpods-pro-2",
    name: "AirPods Pro 2 with USB-C",
    price: 8999,
    oldPrice: null,
    quantity: 2,
    inStock: true,
  },
];

export default function CartPage() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = 5000;
  const shipping = subtotal > 5000 ? 0 : 150;
  const total = subtotal - discount + shipping;

  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <h1 className="font-serif text-display-lg mb-8">Shopping Cart</h1>

          {cartItems.length > 0 ? (
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 bg-paper rounded-lg p-4 border border-hairline"
                  >
                    <div className="w-24 h-24 bg-porcelain rounded flex items-center justify-center flex-shrink-0">
                      <span className="text-xs text-slate">Image</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <a
                        href={`/product/${item.slug}`}
                        className="font-medium text-graphite hover:text-steel transition-colors line-clamp-2"
                      >
                        {item.name}
                      </a>
                      <Badge tone="outline" className="mt-2 bg-porcelain">DEMO</Badge>
                      {item.inStock ? (
                        <Badge tone="stock" className="mt-2 ml-2">In Stock</Badge>
                      ) : (
                        <Badge tone="outline" className="mt-2 ml-2">Out of Stock</Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <Price price={item.price} oldPrice={item.oldPrice} />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2">
                        <button className="w-8 h-8 rounded border border-hairline flex items-center justify-center hover:border-steel transition-colors">
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button className="w-8 h-8 rounded border border-hairline flex items-center justify-center hover:border-steel transition-colors">
                          <Plus size={16} />
                        </button>
                      </div>
                      <button className="text-slate hover:text-sale transition-colors text-sm flex items-center gap-1">
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-paper rounded-lg p-6 border border-hairline sticky top-24">
                  <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate">Subtotal ({cartItems.length} items)</span>
                      <span className="font-medium">{subtotal.toLocaleString()} ₴</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate">Discount</span>
                      <span className="font-medium text-ok">−{discount.toLocaleString()} ₴</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate">Shipping</span>
                      <span className="font-medium">
                        {shipping === 0 ? (
                          <span className="text-ok">Free</span>
                        ) : (
                          `${shipping.toLocaleString()} ₴`
                        )}
                      </span>
                    </div>
                    <div className="border-t border-hairline pt-3 flex justify-between">
                      <span className="font-semibold">Total</span>
                      <span className="font-semibold text-lg">{total.toLocaleString()} ₴</span>
                    </div>
                  </div>

                  {/* Coupon Code */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium mb-2">Coupon Code</label>
                    <div className="flex gap-2">
                      <Input placeholder="Enter code" className="flex-1" />
                      <Button variant="outline">Apply</Button>
                    </div>
                  </div>

                  <Button className="w-full" size="lg">
                    Proceed to Checkout
                    <ArrowRight size={18} className="ml-2" />
                  </Button>

                  <p className="text-xs text-slate text-center mt-4">
                    Taxes and shipping calculated at checkout
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-paper">
                <ShoppingBag size={32} className="text-slate" />
              </div>
              <h2 className="font-semibold text-xl mb-2">Your cart is empty</h2>
              <p className="text-slate mb-6">Add items to get started</p>
              <Button href="/catalog">Continue Shopping</Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
