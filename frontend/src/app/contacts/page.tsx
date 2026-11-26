import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactsPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">Contact Us</h1>

          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-semibold text-lg mb-6">Get in Touch</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <Input placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input type="email" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <Input placeholder="How can we help?" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    className="w-full h-32 rounded border border-hairline bg-paper px-3.5 py-2 text-[15px] text-graphite placeholder:text-slate/70 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25"
                    placeholder="Your message..."
                  />
                </div>
                <Button>Send Message</Button>
              </form>
            </div>

            <div>
              <h2 className="font-semibold text-lg mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail size={24} className="text-steel mt-0.5" />
                  <div>
                    <h3 className="font-medium mb-1">Email</h3>
                    <p className="text-slate">support@lokynex.shop</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={24} className="text-steel mt-0.5" />
                  <div>
                    <h3 className="font-medium mb-1">Phone</h3>
                    <p className="text-slate">+380 44 123 4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin size={24} className="text-steel mt-0.5" />
                  <div>
                    <h3 className="font-medium mb-1">Address</h3>
                    <p className="text-slate">Kyiv, Khreshchatyk Street 1</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock size={24} className="text-steel mt-0.5" />
                  <div>
                    <h3 className="font-medium mb-1">Working Hours</h3>
                    <p className="text-slate">Mon-Fri: 9:00 - 18:00</p>
                    <p className="text-slate">Sat-Sun: 10:00 - 16:00</p>
                  </div>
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
