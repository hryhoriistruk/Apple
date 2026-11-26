import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">Terms of Service</h1>

          <div className="max-w-3xl prose prose-lg text-slate">
            <p className="mb-6">Last updated: November 26, 2024</p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">1. Acceptance of Terms</h2>
            <p className="mb-4">
              By accessing or using LOKYNEX SHOP, you agree to be bound by these Terms of Service. 
              If you do not agree to these terms, please do not use our website.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">2. Products and Pricing</h2>
            <p className="mb-4">
              We strive for accuracy in product descriptions and pricing. However, we do not warrant that 
              descriptions are error-free. Prices are subject to change without notice.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">3. Orders and Payment</h2>
            <p className="mb-4">
              All orders are subject to acceptance and availability. We reserve the right to refuse or cancel 
              orders for any reason. Payment must be received before orders are shipped.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">4. Shipping and Delivery</h2>
            <p className="mb-4">
              Shipping times are estimates and not guaranteed. We are not responsible for delays caused by 
              shipping carriers or circumstances beyond our control.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">5. Returns and Refunds</h2>
            <p className="mb-4">
              Our return policy allows returns within 14 days of delivery for items in original condition. 
              Refunds are processed within 5-10 business days of receiving the returned item.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">6. Warranty</h2>
            <p className="mb-4">
              Apple products come with official Apple warranty. Additional warranty information is available 
              on our Warranty page.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">7. Intellectual Property</h2>
            <p className="mb-4">
              All content on this website, including text, images, and design, is our property or the property 
              of our licensors and is protected by copyright laws.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">8. Limitation of Liability</h2>
            <p className="mb-4">
              LOKYNEX SHOP shall not be liable for any indirect, incidental, special, or consequential damages 
              arising from the use of our products or services.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">9. Governing Law</h2>
            <p className="mb-4">
              These terms are governed by the laws of Ukraine. Any disputes shall be resolved in the courts 
              of Kyiv, Ukraine.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">10. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Continued use of the website after 
              changes constitutes acceptance of the new terms.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
