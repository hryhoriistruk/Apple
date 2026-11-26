import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const orders = [
  {
    id: "LOK-2024-001234",
    date: "November 20, 2024",
    status: "Delivered",
    statusColor: "ok",
    items: 2,
    total: 65997,
  },
  {
    id: "LOK-2024-001233",
    date: "November 15, 2024",
    status: "In Transit",
    statusColor: "steel",
    items: 1,
    total: 45999,
  },
  {
    id: "LOK-2024-001232",
    date: "November 10, 2024",
    status: "Processing",
    statusColor: "steel",
    items: 3,
    total: 89999,
  },
];

export default function OrdersPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <nav className="mb-6 text-sm text-slate">
            <Link href="/account" className="hover:text-steel">Account</Link>
            <span className="mx-2">/</span>
            <span className="text-graphite">Orders</span>
          </nav>

          <h1 className="font-serif text-display-lg mb-8">My Orders</h1>

          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-paper rounded-lg border border-hairline p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <div className="font-semibold mb-1">Order #{order.id}</div>
                    <div className="text-sm text-slate">{order.date}</div>
                  </div>
                  <Badge tone={order.statusColor as any}>{order.status}</Badge>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-slate text-sm">{order.items} items</span>
                    <span className="mx-2 text-slate">•</span>
                    <span className="font-medium">{order.total.toLocaleString()} ₴</span>
                  </div>
                  <Link href={`/account/orders/${order.id}`}>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </Link>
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
