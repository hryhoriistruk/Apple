import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RotateCcw, Clock, AlertCircle } from "lucide-react";

export default function ReturnsPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">Returns & Exchanges</h1>

          <div className="max-w-3xl space-y-8">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <RotateCcw size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Return Policy</h2>
              </div>
              <p className="text-slate mb-4">
                We want you to be completely satisfied with your purchase. If you're not happy with your order, 
                you can return it within 14 days of delivery.
              </p>
              <div className="bg-paper rounded-lg p-6 border border-hairline">
                <h3 className="font-medium mb-2">Return Conditions</h3>
                <ul className="list-disc list-inside space-y-1 text-slate text-sm">
                  <li>Item must be in original condition with all packaging</li>
                  <li>Item must not show signs of use or damage</li>
                  <li>All accessories and manuals must be included</li>
                  <li>Proof of purchase is required</li>
                </ul>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Clock size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Return Process</h2>
              </div>
              <ol className="list-decimal list-inside space-y-2 text-slate">
                <li>Contact our support team to initiate a return</li>
                <li>Receive a return authorization number</li>
                <li>Pack the item securely in original packaging</li>
                <li>Ship the item to our returns address</li>
                <li>Wait for inspection and refund processing</li>
              </ol>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Non-Returnable Items</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-slate">
                <li>Personalized or customized items</li>
                <li>Software products (once opened)</li>
                <li>Items marked as final sale</li>
                <li>Items with damaged or missing packaging</li>
              </ul>
            </section>

            <section>
              <h2 className="font-semibold text-xl mb-4">Refunds</h2>
              <p className="text-slate">
                Refunds are processed within 5-10 business days after we receive and inspect the returned item. 
                The refund will be issued to the original payment method.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
