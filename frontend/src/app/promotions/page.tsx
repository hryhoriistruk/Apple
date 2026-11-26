import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Price } from "@/components/ui/price";

const promotions = [
  {
    id: 1,
    title: "iPhone 17 Pro Launch Offer",
    description: "Get 5,000 ₴ off when you trade in your old iPhone",
    validUntil: "December 31, 2024",
    image: "iPhone 17 Pro",
  },
  {
    id: 2,
    title: "MacBook Air Bundle",
    description: "Free AirPods with purchase of MacBook Air M3",
    validUntil: "December 15, 2024",
    image: "MacBook Air + AirPods",
  },
  {
    id: 3,
    title: "Holiday Sale",
    description: "Up to 20% off on selected accessories",
    validUntil: "December 25, 2024",
    image: "Accessories",
  },
];

export default function PromotionsPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">Current Promotions</h1>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {promotions.map((promo) => (
              <div key={promo.id} className="bg-paper rounded-lg border border-hairline overflow-hidden">
                <div className="aspect-video bg-porcelain flex items-center justify-center">
                  <span className="text-slate">{promo.image}</span>
                </div>
                <div className="p-6">
                  <Badge tone="sale" className="mb-3">Limited Time</Badge>
                  <h2 className="font-semibold text-lg mb-2">{promo.title}</h2>
                  <p className="text-slate text-sm mb-4">{promo.description}</p>
                  <p className="text-xs text-slate mb-4">Valid until: {promo.validUntil}</p>
                  <Button className="w-full">Shop Now</Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-steel/10 border border-steel/30 rounded-lg p-6">
            <h2 className="font-semibold mb-2">Subscribe for Exclusive Deals</h2>
            <p className="text-slate text-sm mb-4">
              Sign up for our newsletter to receive exclusive promotions and early access to sales.
            </p>
            <Button href="/#newsletter">Subscribe to Newsletter</Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
