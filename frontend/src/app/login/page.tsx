import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <div className="max-w-md mx-auto">
            <h1 className="font-serif text-display-lg mb-2 text-center">Sign In</h1>
            <p className="text-slate text-center mb-8">Welcome back to LOKYNEX SHOP</p>

            <div className="bg-paper rounded-lg p-6 border border-hairline">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input type="email" placeholder="your@email.com" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Password</label>
                  <Input type="password" placeholder="••••••••" required />
                </div>
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="rounded border-hairline text-steel" />
                    <span className="text-slate">Remember me</span>
                  </label>
                  <Link href="/forgot-password" className="text-sm text-steel hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <Button className="w-full" size="lg">
                  Sign In
                </Button>
              </form>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-hairline" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-paper text-slate">or continue with</span>
                </div>
              </div>

              <Button variant="outline" className="w-full">
                Sign in with Google
              </Button>

              <p className="text-center text-sm text-slate mt-6">
                Don't have an account?{" "}
                <Link href="/register" className="text-steel hover:underline font-medium">
                  Create one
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
