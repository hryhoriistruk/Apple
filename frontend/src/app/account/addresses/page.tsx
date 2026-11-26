import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { MapPin, Plus, Edit, Trash2 } from "lucide-react";

const addresses = [
  {
    id: 1,
    name: "Home",
    fullName: "John Doe",
    phone: "+380 99 123 4567",
    address: "Kyiv, Khreshchatyk Street 1, apt. 10",
    isDefault: true,
  },
  {
    id: 2,
    name: "Office",
    fullName: "John Doe",
    phone: "+380 99 123 4567",
    address: "Kyiv, Business Center A, floor 5",
    isDefault: false,
  },
];

export default function AddressesPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <nav className="mb-6 text-sm text-slate">
            <Link href="/account" className="hover:text-steel">Account</Link>
            <span className="mx-2">/</span>
            <span className="text-graphite">Addresses</span>
          </nav>

          <div className="flex items-center justify-between mb-8">
            <h1 className="font-serif text-display-lg">Addresses</h1>
            <Button>
              <Plus size={18} className="mr-2" />
              Add Address
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {addresses.map((address) => (
              <div
                key={address.id}
                className="bg-paper rounded-lg p-6 border border-hairline"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin size={20} className="text-steel" />
                    <h3 className="font-semibold">{address.name}</h3>
                  </div>
                  {address.isDefault && (
                    <span className="text-xs bg-steel/10 text-steel px-2 py-1 rounded">Default</span>
                  )}
                </div>
                <div className="space-y-1 text-sm mb-4">
                  <p className="font-medium">{address.fullName}</p>
                  <p className="text-slate">{address.phone}</p>
                  <p className="text-slate">{address.address}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Edit size={16} className="mr-1" />
                    Edit
                  </Button>
                  <Button variant="ghost" size="sm" className="text-sale hover:text-sale hover:bg-sale/10">
                    <Trash2 size={16} className="mr-1" />
                    Delete
                  </Button>
                  {!address.isDefault && (
                    <Button variant="ghost" size="sm">
                      Set as Default
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
