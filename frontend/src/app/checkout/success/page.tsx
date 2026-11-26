import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Check, ShoppingBag, Home, Package } from "lucide-react";

export default function CheckoutSuccessPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-ok/10">
              <Check size={48} className="text-ok" />
            </div>
            <h1 className="font-serif text-display-lg mb-4">Order Confirmed!</h1>
            <p className="text-lg text-slate mb-2">
              Thank you for your purchase. Your order has been successfully placed.
            </p>
            <p className="text-slate mb-8">
              Order #LOK-2024-001234 • A confirmation email has been sent to your email address.
            </p>

            <div className="bg-paper rounded-lg p-6 border border-hairline mb-8 text-left">
              <h2 className="font-semibold mb-4">Order Details</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate">Order Number</span>
                  <span className="font-medium">LOK-2024-001234</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate">Date</span>
                  <span className="font-medium">November 26, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate">Total</span>
                  <span className="font-medium">65 997 ₴</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate">Payment Method</span>
                  <span className="font-medium">Cash on Delivery</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate">Delivery Method</span>
                  <span className="font-medium">Nova Poshta</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/account/orders">
                <Button variant="outline" size="lg">
                  <Package size={18} className="mr-2" />
                  View Order
                </Button>
              </Link>
              <Link href="/catalog">
                <Button size="lg">
                  <ShoppingBag size={18} className="mr-2" />
                  Continue Shopping
                </Button>
              </Link>
              <Link href="/">
                <Button variant="ghost" size="lg">
                  <Home size={18} className="mr-2" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
