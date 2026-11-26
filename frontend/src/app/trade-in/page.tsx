import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { RefreshCw, Smartphone, Laptop, Tablet, Watch } from "lucide-react";

export default function TradeInPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-4">Trade-In Program</h1>
          <p className="text-slate max-w-2xl mb-8">
            Exchange your old Apple device for credit toward a new purchase. It's good for you and the planet.
          </p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
            <div className="bg-paper rounded-lg p-6 border border-hairline text-center">
              <Smartphone size={32} className="text-steel mx-auto mb-3" />
              <h3 className="font-medium mb-2">iPhone</h3>
              <p className="text-sm text-slate">Get up to 25,000 ₴ credit</p>
            </div>
            <div className="bg-paper rounded-lg p-6 border border-hairline text-center">
              <Laptop size={32} className="text-steel mx-auto mb-3" />
              <h3 className="font-medium mb-2">MacBook</h3>
              <p className="text-sm text-slate">Get up to 40,000 ₴ credit</p>
            </div>
            <div className="bg-paper rounded-lg p-6 border border-hairline text-center">
              <Tablet size={32} className="text-steel mx-auto mb-3" />
              <h3 className="font-medium mb-2">iPad</h3>
              <p className="text-sm text-slate">Get up to 15,000 ₴ credit</p>
            </div>
            <div className="bg-paper rounded-lg p-6 border border-hairline text-center">
              <Watch size={32} className="text-steel mx-auto mb-3" />
              <h3 className="font-medium mb-2">Apple Watch</h3>
              <p className="text-sm text-slate">Get up to 10,000 ₴ credit</p>
            </div>
          </div>

          <div className="max-w-3xl space-y-8">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <RefreshCcw size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">How It Works</h2>
              </div>
              <ol className="list-decimal list-inside space-y-2 text-slate">
                <li>Tell us about your device (model, condition, storage)</li>
                <li>Get an instant trade-in estimate</li>
                <li>Send us your device or bring it to our store</li>
                <li>We inspect the device and confirm the value</li>
                <li>Receive credit toward your new purchase</li>
              </ol>
            </section>

            <section>
              <h2 className="font-semibold text-xl mb-4">Trade-In Requirements</h2>
              <ul className="list-disc list-inside space-y-2 text-slate">
                <li>Device must power on and function properly</li>
                <li>Screen must be intact with no major cracks</li>
                <li>Device must not be activation locked</li>
                <li>Must be an authentic Apple product</li>
                <li>Valid proof of purchase may be required</li>
              </ul>
            </section>

            <div className="bg-steel/10 border border-steel/30 rounded-lg p-6">
              <h3 className="font-semibold mb-2">Get Your Estimate</h3>
              <p className="text-slate text-sm mb-4">
                Start by telling us about your device. The more details you provide, the more accurate your estimate will be.
              </p>
              <Button size="lg">
                Get Trade-In Estimate
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
