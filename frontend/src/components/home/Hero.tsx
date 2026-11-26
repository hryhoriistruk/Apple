import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-ink overflow-hidden">
      <div className="shell py-20 md:py-32">
        <div className="max-w-3xl">
          <Badge tone="new" className="mb-6">New Arrival</Badge>
          <h1 className="font-serif text-display-lg md:text-display-xl text-white mb-6 leading-tight">
            iPhone 17 Pro
          </h1>
          <p className="text-lg md:text-xl text-white/70 mb-8 max-w-xl">
            Titanium design. A17 Pro chip. The most powerful iPhone ever created.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/product/iphone-17-pro">
              <Button size="lg" className="bg-white text-ink hover:bg-porcelain">
                Shop Now
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
            <Link href="/iphone">
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">
                View All iPhones
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-steel/20 via-transparent to-transparent pointer-events-none" />
    </section>
  );
}
