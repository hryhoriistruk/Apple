import { Shield, Truck, Clock, HeadphonesIcon } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Official Warranty",
    description: "12-month official warranty on all Apple products",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Free delivery on orders over 5,000 ₴ across Ukraine",
  },
  {
    icon: Clock,
    title: "14-Day Returns",
    description: "Easy returns and exchanges within 14 days",
  },
  {
    icon: HeadphonesIcon,
    title: "Expert Support",
    description: "Professional technical support available 24/7",
  },
];

export function CustomerBenefits() {
  return (
    <section className="py-16 bg-porcelain">
      <div className="shell">
        <h2 className="font-serif text-display-md mb-8 text-center">Why Choose LOKYNEX</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div key={benefit.title} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-paper">
                  <Icon size={24} className="text-steel" />
                </div>
                <h3 className="font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-slate">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
