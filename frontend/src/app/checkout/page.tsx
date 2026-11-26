"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { Truck, CreditCard, MapPin, Check } from "lucide-react";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);

  const steps = [
    { id: 1, title: "Contact", icon: MapPin },
    { id: 2, title: "Delivery", icon: Truck },
    { id: 3, title: "Payment", icon: CreditCard },
  ];

  const deliveryMethods = [
    { id: "nova-poshta", name: "Nova Poshta", price: 0, estimated: "1-3 days" },
    { id: "ukrposhta", name: "Ukrposhta", price: 50, estimated: "3-5 days" },
    { id: "pickup", name: "Store Pickup", price: 0, estimated: "Same day" },
  ];

  const paymentMethods = [
    { id: "cod", name: "Cash on Delivery", icon: CreditCard },
    { id: "liqpay", name: "LiqPay", icon: CreditCard },
    { id: "wayforpay", name: "WayForPay", icon: CreditCard },
  ];

  const subtotal = 70997;
  const discount = 5000;
  const shipping = 0;
  const total = subtotal - discount + shipping;

  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <h1 className="font-serif text-display-lg mb-8">Checkout</h1>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-12 max-w-2xl mx-auto">
            {steps.map((s, index) => {
              const Icon = s.icon;
              const isCompleted = step > s.id;
              const isCurrent = step === s.id;
              return (
                <div key={s.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isCompleted
                          ? "bg-ok text-white"
                          : isCurrent
                          ? "bg-steel text-white"
                          : "bg-paper border border-hairline text-slate"
                      }`}
                    >
                      {isCompleted ? <Check size={20} /> : <Icon size={20} />}
                    </div>
                    <span className={`text-sm mt-2 ${isCurrent ? "font-medium text-graphite" : "text-slate"}`}>
                      {s.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="flex-1 h-px bg-hairline mx-4" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Form */}
            <div className="lg:col-span-2">
              {step === 1 && (
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h2 className="font-semibold text-lg mb-6">Contact Information</h2>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">First Name</label>
                        <Input placeholder="John" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Last Name</label>
                        <Input placeholder="Doe" required />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone</label>
                      <Input placeholder="+380 XX XXX XX XX" type="tel" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <Input placeholder="john@example.com" type="email" required />
                    </div>
                  </div>
                  <div className="mt-6 flex justify-end">
                    <Button onClick={() => setStep(2)}>
                      Continue to Delivery
                    </Button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h2 className="font-semibold text-lg mb-6">Delivery Method</h2>
                  <div className="space-y-3 mb-6">
                    {deliveryMethods.map((method) => (
                      <label
                        key={method.id}
                        className="flex items-center justify-between p-4 rounded border border-hairline cursor-pointer hover:border-steel transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="delivery"
                            value={method.id}
                            className="w-4 h-4 text-steel"
                          />
                          <div>
                            <div className="font-medium">{method.name}</div>
                            <div className="text-sm text-slate">{method.estimated}</div>
                          </div>
                        </div>
                        <div className="font-medium">
                          {method.price === 0 ? "Free" : `${method.price} ₴`}
                        </div>
                      </label>
                    ))}
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">City</label>
                      <Input placeholder="Kyiv" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Address / Warehouse Number</label>
                      <Input placeholder="Warehouse #1, Street address" required />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button onClick={() => setStep(3)} className="flex-1">
                      Continue to Payment
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h2 className="font-semibold text-lg mb-6">Payment Method</h2>
                  <div className="space-y-3 mb-6">
                    {paymentMethods.map((method) => (
                      <label
                        key={method.id}
                        className="flex items-center justify-between p-4 rounded border border-hairline cursor-pointer hover:border-steel transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="payment"
                            value={method.id}
                            className="w-4 h-4 text-steel"
                          />
                          <span className="font-medium">{method.name}</span>
                        </div>
                        <method.icon size={20} className="text-slate" />
                      </label>
                    ))}
                  </div>

                  <Badge tone="outline" className="mb-6 bg-porcelain block text-center">
                    TEST MODE - No actual payment will be processed
                  </Badge>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Comment (optional)</label>
                      <textarea
                        className="w-full h-24 rounded border border-hairline bg-paper px-3.5 py-2 text-[15px] text-graphite placeholder:text-slate/70 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25"
                        placeholder="Any special instructions for your order"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => setStep(2)}>
                      Back
                    </Button>
                    <Button className=" flex-1">
                      Place Order
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-paper rounded-lg p-6 border border-hairline sticky top-24">
                <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate">Subtotal</span>
                    <span className="font-medium">{subtotal.toLocaleString()} ₴</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate">Discount</span>
                    <span className="font-medium text-ok">−{discount.toLocaleString()} ₴</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate">Shipping</span>
                    <span className="font-medium text-ok">Free</span>
                  </div>
                  <div className="border-t border-hairline pt-3 flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="font-semibold text-lg">{total.toLocaleString()} ₴</span>
                  </div>
                </div>

                <div className="border-t border-hairline pt-4 space-y-3 text-sm">
                  <div className="flex gap-3">
                    <div className="w-12 h-12 bg-porcelain rounded flex items-center justify-center flex-shrink-0">
                      <span className="text-xs text-slate">Img</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-graphite line-clamp-1">iPhone 17 Pro 256GB</div>
                      <div className="text-slate">Qty: 1</div>
                    </div>
                    <div className="font-medium">52 999 ₴</div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-12 h-12 bg-porcelain rounded flex items-center justify-center flex-shrink-0">
                      <span className="text-xs text-slate">Img</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-graphite line-clamp-1">AirPods Pro 2</div>
                      <div className="text-slate">Qty: 2</div>
                    </div>
                    <div className="font-medium">17 998 ₴</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
