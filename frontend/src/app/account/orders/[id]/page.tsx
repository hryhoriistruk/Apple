import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { ArrowLeft, Truck, MapPin, CreditCard } from "lucide-react";

export default function OrderDetailPage() {
  const order = {
    id: "LOK-2024-001234",
    date: "November 20, 2024",
    status: "Delivered",
    statusColor: "ok",
    total: 65997,
    subtotal: 70997,
    discount: 5000,
    shipping: 0,
    payment: "Cash on Delivery",
    delivery: "Nova Poshta",
    address: "Kyiv, Warehouse #1",
    items: [
      {
        name: "iPhone 17 Pro 256GB Titanium Blue",
        price: 52999,
        quantity: 1,
      },
      {
        name: "AirPods Pro 2 with USB-C",
        price: 8999,
        quantity: 2,
      },
    ],
  };

  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <nav className="mb-6 text-sm text-slate">
            <Link href="/account" className="hover:text-steel">Account</Link>
            <span className="mx-2">/</span>
            <Link href="/account/orders" className="hover:text-steel">Orders</Link>
            <span className="mx-2">/</span>
            <span className="text-graphite">{order.id}</span>
          </nav>

          <Link href="/account/orders" className="inline-flex items-center gap-2 text-steel hover:underline mb-6">
            <ArrowLeft size={16} />
            Back to Orders
          </Link>

          <h1 className="font-serif text-display-lg mb-8">Order #{order.id}</h1>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              {/* Order Status */}
              <div className="bg-paper rounded-lg p-6 border border-hairline">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold">Order Status</h2>
                  <Badge tone={order.statusColor as any}>{order.status}</Badge>
                </div>
                <div className="text-sm text-slate">{order.date}</div>
              </div>

              {/* Order Items */}
              <div className="bg-paper rounded-lg p-6 border border-hairline">
                <h2 className="font-semibold mb-4">Items</h2>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex gap-4 pb-4"
                      style={{ borderBottom: index < order.items.length - 1 ? "1px solid rgb(var(--hairline))" : "none" }}
                    >
                      <div className="w-16 h-16 bg-porcelain rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-xs text-slate">Img</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-slate">Qty: {item.quantity}</div>
                      </div>
                      <div className="font-medium">{(item.price * item.quantity).toLocaleString()} ₴</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery & Payment */}
              <div className="bg-paper rounded-lg p-6 border border-hairline">
                <h2 className="font-semibold mb-4">Delivery & Payment</h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Truck size={20} className="text-steel mt-0.5" />
                    <div>
                      <div className="font-medium">{order.delivery}</div>
                      <div className="text-sm text-slate">{order.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CreditCard size={20} className="text-steel mt-0.5" />
                    <div>
                      <div className="font-medium">{order.payment}</div>
                      <div className="text-sm text-slate">Paid on delivery</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-paper rounded-lg p-6 border border-hairline sticky top-24">
                <h2 className="font-semibold mb-4">Order Summary</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate">Subtotal</span>
                    <span>{order.subtotal.toLocaleString()} ₴</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate">Discount</span>
                    <span className="text-ok">−{order.discount.toLocaleString()} ₴</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate">Shipping</span>
                    <span className="text-ok">Free</span>
                  </div>
                  <div className="border-t border-hairline pt-3 flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="font-semibold text-lg">{order.total.toLocaleString()} ₴</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Reorder
                </Button>
                <Button variant="ghost" className="w-full mt-2">
                  Contact Support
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
