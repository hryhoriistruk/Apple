import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { User, ShoppingBag, Heart, MapPin, Settings, LogOut, Package } from "lucide-react";

export default function AccountPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <h1 className="font-serif text-display-lg mb-8">My Account</h1>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Account Info */}
            <div className="bg-paper rounded-lg p-6 border border-hairline">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-porcelain flex items-center justify-center">
                  <User size={32} className="text-slate" />
                </div>
                <div>
                  <h2 className="font-semibold text-lg">John Doe</h2>
                  <p className="text-slate text-sm">john@example.com</p>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                Edit Profile
              </Button>
            </div>

            {/* Quick Actions */}
            <div className="md:col-span-2 grid gap-4 sm:grid-cols-2">
              <Link
                href="/account/orders"
                className="bg-paper rounded-lg p-6 border border-hairline hover:border-steel transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Package size={24} className="text-steel" />
                  <h3 className="font-semibold">My Orders</h3>
                </div>
                <p className="text-sm text-slate">View order history and status</p>
              </Link>

              <Link
                href="/account/addresses"
                className="bg-paper rounded-lg p-6 border border-hairline hover:border-steel transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <MapPin size={24} className="text-steel" />
                  <h3 className="font-semibold">Addresses</h3>
                </div>
                <p className="text-sm text-slate">Manage delivery addresses</p>
              </Link>

              <Link
                href="/favorites"
                className="bg-paper rounded-lg p-6 border border-hairline hover:border-steel transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Heart size={24} className="text-steel" />
                  <h3 className="font-semibold">Favorites</h3>
                </div>
                <p className="text-sm text-slate">View saved items</p>
              </Link>

              <Link
                href="/account/settings"
                className="bg-paper rounded-lg p-6 border border-hairline hover:border-steel transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Settings size={24} className="text-steel" />
                  <h3 className="font-semibold">Settings</h3>
                </div>
                <p className="text-sm text-slate">Account preferences</p>
              </Link>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">Recent Orders</h2>
              <Link href="/account/orders" className="text-steel hover:underline text-sm">
                View All →
              </Link>
            </div>
            <div className="bg-paper rounded-lg border border-hairline overflow-hidden">
              <div className="p-6 border-b border-hairline">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Order #LOK-2024-001234</span>
                  <span className="text-ok text-sm font-medium">Delivered</span>
                </div>
                <p className="text-sm text-slate mb-3">November 20, 2024 • 2 items</p>
                <div className="flex items-center justify-between">
                  <span className="font-medium">65 997 ₴</span>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Order #LOK-2024-001233</span>
                  <span className="text-steel text-sm font-medium">In Transit</span>
                </div>
                <p className="text-sm text-slate mb-3">November 15, 2024 • 1 item</p>
                <div className="flex items-center justify-between">
                  <span className="font-medium">45 999 ₴</span>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Logout */}
          <div className="mt-8">
            <Button variant="outline" className="text-sale border-sale hover:bg-sale/10">
              <LogOut size={18} className="mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
