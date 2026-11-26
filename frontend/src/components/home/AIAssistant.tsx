import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, MessageSquare, Zap } from "lucide-react";

export function AIAssistant() {
  return (
    <section className="py-16 bg-steel text-white">
      <div className="shell">
        <div className="max-w-3xl mx-auto text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30">
            <Sparkles size={14} className="mr-1" />
            AI-Powered
          </Badge>
          <h2 className="font-serif text-display-lg mb-6">
            Your Personal AI Shopping Assistant
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Tell us what you need, your budget, and how you use your devices. Our AI will analyze our entire catalog and recommend the perfect Apple products for you.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-10 text-left">
            <div className="bg-white/10 rounded-lg p-6">
              <MessageSquare className="mb-3" size={24} />
              <h3 className="font-semibold mb-2">Natural Conversations</h3>
              <p className="text-sm text-white/70">
                Describe your needs in plain language. No technical jargon required.
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <Zap className="mb-3" size={24} />
              <h3 className="font-semibold mb-2">Instant Recommendations</h3>
              <p className="text-sm text-white/70">
                Get personalized product suggestions based on real inventory and pricing.
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <Sparkles className="mb-3" size={24} />
              <h3 className="font-semibold mb-2">Smart Comparisons</h3>
              <p className="text-sm text-white/70">
                Compare features, prices, and find the best value for your budget.
              </p>
            </div>
          </div>
          
          <Link href="/ai-shopping">
            <Button size="lg" className="bg-white text-steel hover:bg-porcelain">
              <Sparkles size={18} className="mr-2" />
              Try AI Shopping Assistant
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
