import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">Privacy Policy</h1>

          <div className="max-w-3xl prose prose-lg text-slate">
            <p className="mb-6">Last updated: November 26, 2024</p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">1. Information We Collect</h2>
            <p className="mb-4">
              We collect information you provide directly, including name, email, phone number, shipping address, 
              and payment information when you make a purchase or create an account.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">2. How We Use Your Information</h2>
            <p className="mb-4">
              We use your information to process orders, send order updates, provide customer support, 
              improve our services, and send promotional communications (with your consent).
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">3. Information Sharing</h2>
            <p className="mb-4">
              We do not sell your personal information. We share data only with service providers who assist 
              in operating our business (payment processors, delivery services) and as required by law.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">4. Data Security</h2>
            <p className="mb-4">
              We implement appropriate security measures to protect your personal information, including SSL 
              encryption, secure payment gateways, and access controls.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">5. Your Rights</h2>
            <p className="mb-4">
              You have the right to access, correct, or delete your personal information. You can manage 
              your preferences in your account settings or contact our support team.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">6. Cookies</h2>
            <p className="mb-4">
              We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. 
              You can manage cookie preferences through your browser settings.
            </p>
            
            <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">7. Contact Us</h2>
            <p>
              For any privacy-related questions, please contact us at privacy@lokynex.shop
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
