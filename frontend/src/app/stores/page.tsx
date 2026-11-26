import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MapPin, Clock, Phone } from "lucide-react";

const stores = [
  {
    name: "Kyiv Flagship Store",
    address: "Khreshchatyk Street 1, Kyiv",
    phone: "+380 44 123 4567",
    hours: "Mon-Sat: 9:00 - 20:00, Sun: 10:00 - 18:00",
    services: ["Sales", "Service", "Trade-in", "Pickup"],
  },
  {
    name: "Kyiv Mall Store",
    address: "Respublikanskyi Ave 1, Kyiv",
    phone: "+380 44 123 4568",
    hours: "Mon-Sun: 10:00 - 22:00",
    services: ["Sales", "Pickup"],
  },
];

export default function StoresPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">Our Stores</h1>

          <div className="grid gap-8 lg:grid-cols-2">
            {stores.map((store, index) => (
              <div key={index} className="bg-paper rounded-lg p-6 border border-hairline">
                <h2 className="font-semibold text-xl mb-4">{store.name}</h2>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="text-steel mt-0.5" />
                    <div>
                      <h3 className="font-medium text-sm">Address</h3>
                      <p className="text-slate">{store.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Phone size={20} className="text-steel mt-0.5" />
                    <div>
                      <h3 className="font-medium text-sm">Phone</h3>
                      <p className="text-slate">{store.phone}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Clock size={20} className="text-steel mt-0.5" />
                    <div>
                      <h3 className="font-medium text-sm">Hours</h3>
                      <p className="text-slate">{store.hours}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-sm mb-2">Services</h3>
                    <div className="flex flex-wrap gap-2">
                      {store.services.map((service) => (
                        <span
                          key={service}
                          className="px-3 py-1 bg-porcelain rounded-full text-sm text-graphite"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-paper rounded-lg p-6 border border-hairline">
            <h2 className="font-semibold mb-4">Find a Store Near You</h2>
            <p className="text-slate mb-4">
              Enter your city or address to find the nearest LOKYNEX SHOP location.
            </p>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Enter city or address"
                className="flex-1 h-11 rounded border border-hairline bg-paper px-3.5 text-[15px] text-graphite placeholder:text-slate/70 focus-visible:border-steel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel/25"
              />
              <button className="px-6 h-11 rounded bg-steel text-white font-medium hover:brightness-110 transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
