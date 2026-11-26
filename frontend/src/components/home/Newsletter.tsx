import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

export function Newsletter() {
  return (
    <section className="py-16 bg-paper">
      <div className="shell">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-porcelain">
            <Mail size={24} className="text-steel" />
          </div>
          <h2 className="font-serif text-display-md mb-4">Stay Updated</h2>
          <p className="text-slate mb-8">
            Subscribe to our newsletter for exclusive deals, new arrivals, and Apple news.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1"
              required
            />
            <Button type="submit" variant="accent">
              Subscribe
            </Button>
          </form>
          <p className="mt-4 text-xs text-slate">
            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
