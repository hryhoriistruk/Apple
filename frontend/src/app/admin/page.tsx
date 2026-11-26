"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { BarChart3, Package, ShoppingCart, Users, TrendingUp, AlertTriangle } from "lucide-react";

export default function AdminDashboardPage() {
  const stats = [
    { label: "Total Revenue", value: "1,245,678 ₴", change: "+12%", icon: BarChart3, trend: "up" },
    { label: "Total Orders", value: "1,234", change: "+8%", icon: ShoppingCart, trend: "up" },
    { label: "Total Products", value: "156", change: "+5%", icon: Package, trend: "up" },
    { label: "Total Customers", value: "892", change: "+15%", icon: Users, trend: "up" },
  ];

  const lowStockItems = [
    { name: "iPhone 17 Pro 256GB", stock: 3, threshold: 5 },
    { name: "AirPods Pro 2", stock: 2, threshold: 10 },
    { name: "MacBook Air M3", stock: 4, threshold: 5 },
  ];

  const recentOrders = [
    { id: "LOK-2024-001234", customer: "John Doe", total: "65 997 ₴", status: "Delivered" },
    { id: "LOK-2024-001233", customer: "Jane Smith", total: "45 999 ₴", status: "In Transit" },
    { id: "LOK-2024-001232", customer: "Bob Johnson", total: "32 999 ₴", status: "Processing" },
  ];

  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-8">
          <h1 className="font-serif text-display-lg mb-8">Admin Dashboard</h1>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="bg-paper rounded-lg p-6 border border-hairline">
                  <div className="flex items-center justify-between mb-4">
                    <Icon size={24} className="text-steel" />
                    <span className={`text-sm ${stat.trend === "up" ? "text-ok" : "text-sale"}`}>
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-slate">{stat.label}</div>
                </div>
              );
            })}
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Low Stock Alerts */}
            <div className="bg-paper rounded-lg p-6 border border-hairline">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle size={20} className="text-sale" />
                <h2 className="font-semibold">Low Stock Alerts</h2>
              </div>
              <div className="space-y-3">
                {lowStockItems.map((item) => (
                  <div key={item.name} className="flex items-center justify-between py-2 border-b border-hairline last:border-0">
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-slate">Threshold: {item.threshold}</div>
                    </div>
                    <span className="text-sale font-semibold">{item.stock} left</span>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Inventory
              </Button>
            </div>

            {/* Recent Orders */}
            <div className="bg-paper rounded-lg p-6 border border-hairline">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingCart size={20} className="text-steel" />
                <h2 className="font-semibold">Recent Orders</h2>
              </div>
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between py-2 border-b border-hairline last:border-0">
                    <div>
                      <div className="font-medium">{order.id}</div>
                      <div className="text-sm text-slate">{order.customer}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{order.total}</div>
                      <div className="text-sm text-slate">{order.status}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Orders
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 bg-paper rounded-lg p-6 border border-hairline">
            <h2 className="font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline">
                <Package size={18} className="mr-2" />
                Manage Products
              </Button>
              <Button variant="outline">
                <ShoppingCart size={18} className="mr-2" />
                Manage Orders
              </Button>
              <Button variant="outline">
                <Users size={18} className="mr-2" />
                Manage Customers
              </Button>
              <Button variant="outline">
                <TrendingUp size={18} className="mr-2" />
                View Analytics
              </Button>
            </div>
          </div>

          <div className="mt-8 bg-steel/10 border border-steel/30 rounded-lg p-4 text-center">
            <p className="text-sm text-steel">
              <strong>Note:</strong> This is a demo admin dashboard. For full admin functionality, use the Django Admin panel at /admin
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
