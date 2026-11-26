import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Settings, Bell, Lock, Globe } from "lucide-react";

export default function SettingsPage() {
  return (
      <>
        <Header />
        <main className="bg-porcelain min-h-screen">
          <div className="shell py-8">
            <nav className="mb-6 text-sm text-slate">
              <Link href="/account" className="hover:text-steel">Account</Link>
              <span className="mx-2">/</span>
              <span className="text-graphite">Settings</span>
            </nav>

            <h1 className="font-serif text-display-lg mb-8">Account Settings</h1>

            <div className="max-w-2xl space-y-6">
              {/* Personal Information */}
              <div className="bg-paper rounded-lg p-6 border border-hairline">
                <div className="flex items-center gap-2 mb-6">
                  <Settings size={20} className="text-steel" />
                  <h2 className="font-semibold text-lg">Personal Information</h2>
                </div>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">First Name</label>
                      <input
                          type="text"
                          defaultValue="John"
                          className="w-full h-11 rounded border border-hairline bg-paper px-3.5 text-[15px] text-graphite placeholder:text-slate/70 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Last Name</label>
                      <input
                          type="text"
                          defaultValue="Doe"
                          className="w-full h-11 rounded border border-hairline bg-paper px-3.5 text-[15px] text-graphite placeholder:text-slate/70 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                        type="email"
                        defaultValue="john@example.com"
                        className="w-full h-11 rounded border border-hairline bg-paper px-3.5 text-[15px] text-graphite placeholder:text-slate/70 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input
                        type="tel"
                        defaultValue="+380 99 123 4567"
                        className="w-full h-11 rounded border border-hairline bg-paper px-3.5 text-[15px] text-graphite placeholder:text-slate/70 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25"
                    />
                  </div>
                  <Button>Save Changes</Button>
                </div>
              </div>

              {/* Notifications */}
              <div className="bg-paper rounded-lg p-6 border border-hairline">
                <div className="flex items-center gap-2 mb-6">
                  <Bell size={20} className="text-steel" />
                  <h2 className="font-semibold text-lg">Notifications</h2>
                </div>
                <div className="space-y-4">
                  <label className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Order Updates</div>
                      <div className="text-sm text-slate">Receive notifications about your orders</div>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded border-hairline text-steel" />
                  </label>
                  <label className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Promotional Emails</div>
                      <div className="text-sm text-slate">Receive offers and promotions</div>
                    </div>
                    <input type="checkbox" className="rounded border-hairline text-steel" />
                  </label>
                  <label className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">SMS Notifications</div>
                      <div className="text-sm text-slate">Receive SMS updates</div>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded border-hairline text-steel" />
                  </label>
                </div>
              </div>

              {/* Security */}
              <div className="bg-paper rounded-lg p-6 border border-hairline">
                <div className="flex items-center gap-2 mb-6">
                  <Lock size={20} className="text-steel" />
                  <h2 className="font-semibold text-lg">Security</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Current Password</label>
                    <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full h-11 rounded border border-hairline bg-paper px-3.5 text-[15px] text-graphite placeholder:text-slate/70 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">New Password</label>
                    <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full h-11 rounded border border-hairline bg-paper px-3.5 text-[15px] text-graphite placeholder:text-slate/70 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Confirm New Password</label>
                    <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full h-11 rounded border border-hairline bg-paper px-3.5 text-[15px] text-graphite placeholder:text-slate/70 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25"
                    />
                  </div>
                  <Button>Update Password</Button>
                </div>
              </div>

              {/* Language */}
              <div className="bg-paper rounded-lg p-6 border border-hairline">
                <div className="flex items-center gap-2 mb-6">
                  <Globe size={20} className="text-steel" />
                  <h2 className="font-semibold text-lg">Language & Region</h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Language</label>
                    <select className="w-full h-11 rounded border border-hairline bg-paper px-3.5 text-[15px] text-graphite focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25">
                      <option>English</option>
                      <option>Українська</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Currency</label>
                    <select className="w-full h-11 rounded border border-hairline bg-paper px-3.5 text-[15px] text-graphite focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25">
                      <option>UAH (₴)</option>
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
  );
}