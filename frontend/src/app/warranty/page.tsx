import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Shield, Clock, CheckCircle } from "lucide-react";

export default function WarrantyPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">Warranty Information</h1>

          <div className="max-w-3xl space-y-8">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Shield size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Official Apple Warranty</h2>
              </div>
              <p className="text-slate mb-4">
                All Apple products sold at LOKYNEX SHOP come with official Apple warranty coverage. 
                This ensures that your device is protected against manufacturing defects.
              </p>
              <div className="bg-paper rounded-lg p-6 border border-hairline">
                <h3 className="font-medium mb-2">Warranty Period</h3>
                <ul className="list-disc list-inside space-y-1 text-slate text-sm">
                  <li>iPhone, iPad, Apple Watch: 12 months</li>
                  <li>MacBook, iMac, Mac mini: 12 months</li>
                  <li>AirPods, Beats: 12 months</li>
                  <li>Accessories: 12 months</li>
                </ul>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">What's Covered</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-slate">
                <li>Manufacturing defects</li>
                <li>Component failures</li>
                <li>Battery issues (within warranty conditions)</li>
                <li>Software-related problems</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Clock size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">How to Make a Warranty Claim</h2>
              </div>
              <ol className="list-decimal list-inside space-y-2 text-slate">
                <li>Contact our support team with your order details</li>
                <li>Provide proof of purchase and device serial number</li>
                <li>Describe the issue in detail</li>
                <li>Follow our instructions for device inspection or return</li>
                <li>Receive repair or replacement as per warranty terms</li>
              </ol>
            </section>

            <section>
              <h2 className="font-semibold text-xl mb-4">Extended Warranty</h2>
              <p className="text-slate">
                For additional protection, consider AppleCare+ which extends your coverage and includes 
                accidental damage protection. Contact us for more information.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
