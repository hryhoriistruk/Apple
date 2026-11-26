import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CreditCard, Shield, Check } from "lucide-react";

export default function PaymentPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">Payment Methods</h1>

          <div className="max-w-3xl space-y-8">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <CreditCard size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Available Payment Methods</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h3 className="font-medium mb-2">Cash on Delivery</h3>
                  <p className="text-slate text-sm">Pay in cash when you receive your order. No additional fees.</p>
                </div>
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h3 className="font-medium mb-2">LiqPay</h3>
                  <p className="text-slate text-sm">Secure online payment via LiqPay. Supports Visa, MasterCard, and Apple Pay.</p>
                </div>
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h3 className="font-medium mb-2">WayForPay</h3>
                  <p className="text-slate text-sm">Secure online payment via WayForPay. Supports Visa, MasterCard, and Google Pay.</p>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Shield size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Security</h2>
              </div>
              <p className="text-slate mb-4">
                All online payments are processed through secure payment gateways with SSL encryption. 
                We do not store your card information on our servers.
              </p>
              <div className="flex items-center gap-2 text-ok">
                <Check size={20} />
                <span className="text-sm">PCI DSS Compliant</span>
              </div>
              <div className="flex items-center gap-2 text-ok">
                <Check size={20} />
                <span className="text-sm">256-bit SSL Encryption</span>
              </div>
            </section>

            <section>
              <h2 className="font-semibold text-xl mb-4">Test Mode Notice</h2>
              <div className="bg-steel/10 border border-steel/30 rounded-lg p-4">
                <p className="text-sm text-steel">
                  <strong>Important:</strong> Payment integration is currently in test mode. 
                  No actual payments will be processed. This is for demonstration purposes only.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
