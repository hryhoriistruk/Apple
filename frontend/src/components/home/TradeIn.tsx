import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, RefreshCw } from "lucide-react";

export function TradeIn() {
  return (
    <section className="py-16 bg-paper">
      <div className="shell">
        <div className="rounded-lg bg-porcelain p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-4">
              <RefreshCw size={24} className="text-steel" />
              <Badge tone="new">Trade-in Program</Badge>
            </div>
            <h2 className="font-serif text-display-md mb-4">
              Trade in your old device, get credit toward a new one
            </h2>
            <p className="text-slate mb-6 max-w-lg">
              Exchange your eligible iPhone, iPad, Mac, or Apple Watch for credit toward your next purchase. It's good for you and the planet.
            </p>
            <Link href="/trade-in">
              <Button variant="outline" size="lg">
                Get an Estimate
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="w-full max-w-xs aspect-square bg-paper rounded-lg border border-hairline flex items-center justify-center">
              <span className="text-slate text-sm">Trade-in Visual</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
