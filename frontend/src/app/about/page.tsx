import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">About LOKYNEX SHOP</h1>
          <div className="max-w-3xl prose prose-lg">
            <p className="mb-6">
              LOKYNEX SHOP is a premium online electronics store specializing in Apple products and accessories. 
              Founded with a passion for technology and a commitment to excellence, we've become one of Ukraine's 
              most trusted retailers of Apple devices.
            </p>
            <p className="mb-6">
              Our mission is simple: to provide our customers with authentic Apple products at competitive prices, 
              backed by exceptional service and support. We believe that everyone deserves access to the best 
              technology, and we're here to make that happen.
            </p>
            <h2 className="font-serif text-display-md mt-12 mb-4">Our Values</h2>
            <ul className="mb-6">
              <li><strong>Authenticity:</strong> Every product we sell is 100% genuine Apple</li>
              <li><strong>Quality:</strong> We only offer products that meet our high standards</li>
              <li><strong>Service:</strong> Our team is dedicated to providing exceptional customer support</li>
              <li><strong>Trust:</strong> We've built our reputation on honesty and transparency</li>
            </ul>
            <h2 className="font-serif text-display-md mt-12 mb-4">Why Choose Us</h2>
            <p className="mb-6">
              With years of experience in the Apple ecosystem, our team of experts is here to help you find the 
              perfect device for your needs. From personalized recommendations to after-sales support, we're with 
              you every step of the way.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
