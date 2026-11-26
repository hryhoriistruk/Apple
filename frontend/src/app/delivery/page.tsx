import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Truck, Clock, Shield } from "lucide-react";

export default function DeliveryPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">Delivery Information</h1>

          <div className="max-w-3xl space-y-8">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Truck size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Delivery Methods</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h3 className="font-medium mb-2">Nova Poshta</h3>
                  <p className="text-slate text-sm mb-2">Delivery to any Nova Poshta warehouse across Ukraine</p>
                  <p className="text-sm"><strong>Cost:</strong> Free for orders over 5,000 ₴, otherwise 50 ₴</p>
                  <p className="text-sm"><strong>Time:</strong> 1-3 business days</p>
                </div>
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h3 className="font-medium mb-2">Ukrposhta</h3>
                  <p className="text-slate text-sm mb-2">Delivery to any Ukrposhta post office</p>
                  <p className="text-sm"><strong>Cost:</strong> 50 ₴</p>
                  <p className="text-sm"><strong>Time:</strong> 3-5 business days</p>
                </div>
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h3 className="font-medium mb-2">Store Pickup</h3>
                  <p className="text-slate text-sm mb-2">Pick up your order at our store in Kyiv</p>
                  <p className="text-sm"><strong>Cost:</strong> Free</p>
                  <p className="text-sm"><strong>Time:</strong> Same day (if order placed before 14:00)</p>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Clock size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Order Processing</h2>
              </div>
              <p className="text-slate">
                Orders are processed within 1-2 business days. You will receive a notification with tracking 
                information once your order has been shipped.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Shield size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Important Notes</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-slate">
                <li>Please inspect your package upon delivery</li>
                <li>Report any damage immediately to the courier and our support team</li>
                <li>Someone must be available to receive the package</li>
                <li>Delivery times are estimates and may vary during peak periods</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
