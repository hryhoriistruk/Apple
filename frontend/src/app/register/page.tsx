import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <div className="max-w-md mx-auto">
            <h1 className="font-serif text-display-lg mb-2 text-center">Create Account</h1>
            <p className="text-slate text-center mb-8">Join LOKYNEX SHOP for exclusive offers</p>

            <div className="bg-paper rounded-lg p-6 border border-hairline">
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <Input placeholder="John" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <Input placeholder="Doe" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input type="email" placeholder="your@email.com" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <Input type="tel" placeholder="+380 XX XXX XX XX" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Password</label>
                  <Input type="password" placeholder="••••••••" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Confirm Password</label>
                  <Input type="password" placeholder="••••••••" required />
                </div>
                <label className="flex items-start gap-2 text-sm">
                  <input type="checkbox" className="rounded border-hairline text-steel mt-1" required />
                  <span className="text-slate">
                    I agree to the{" "}
                    <Link href="/terms" className="text-steel hover:underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-steel hover:underline">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
                <Button className="w-full" size="lg">
                  Create Account
                </Button>
              </form>

              <p className="text-center text-sm text-slate mt-6">
                Already have an account?{" "}
                <Link href="/login" className="text-steel hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
