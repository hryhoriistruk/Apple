import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Wrench, Clock, Shield, CheckCircle } from "lucide-react";

export default function ServicePage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">Service & Repair</h1>

          <div className="max-w-3xl space-y-8">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Wrench size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Our Services</h2>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h3 className="font-medium mb-2">Screen Replacement</h3>
                  <p className="text-slate text-sm">Professional screen replacement for iPhone, iPad, and MacBook</p>
                </div>
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h3 className="font-medium mb-2">Battery Replacement</h3>
                  <p className="text-slate text-sm">Restore your device's battery life with genuine Apple batteries</p>
                </div>
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h3 className="font-medium mb-2">Software Diagnostics</h3>
                  <p className="text-slate text-sm">Comprehensive software analysis and troubleshooting</p>
                </div>
                <div className="bg-paper rounded-lg p-6 border border-hairline">
                  <h3 className="font-medium mb-2">Data Recovery</h3>
                  <p className="text-slate text-sm">Professional data recovery services for all Apple devices</p>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Shield size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Why Choose Our Service</h2>
              </div>
              <ul className="list-disc list-inside space-y-2 text-slate">
                <li>Certified Apple technicians</li>
                <li>Genuine Apple parts</li>
                <li>90-day warranty on repairs</li>
                <li>Quick turnaround times</li>
                <li>Transparent pricing</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Clock size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Service Process</h2>
              </div>
              <ol className="list-decimal list-inside space-y-2 text-slate">
                <li>Bring your device to our service center or request pickup</li>
                <li>Our technicians diagnose the issue</li>
                <li>We provide a detailed quote and timeline</li>
                <li>Upon approval, we proceed with the repair</li>
                <li>We test the device and notify you when it's ready</li>
              </ol>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle size={24} className="text-steel" />
                <h2 className="font-semibold text-xl">Service Center Hours</h2>
              </div>
              <div className="bg-paper rounded-lg p-6 border border-hairline">
                <p className="text-slate">Monday - Friday: 9:00 - 18:00</p>
                <p className="text-slate">Saturday: 10:00 - 16:00</p>
                <p className="text-slate">Sunday: Closed</p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
