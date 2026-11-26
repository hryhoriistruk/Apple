import Link from "next/link";
import { Smartphone, Laptop, Tablet, Watch, Headphones, Plug } from "lucide-react";

const categories = [
  { name: "iPhone", href: "/iphone", icon: Smartphone, color: "bg-blue-50" },
  { name: "MacBook", href: "/macbook", icon: Laptop, color: "bg-purple-50" },
  { name: "iPad", href: "/ipad", icon: Tablet, color: "bg-orange-50" },
  { name: "Apple Watch", href: "/apple-watch", icon: Watch, color: "bg-red-50" },
  { name: "AirPods", href: "/airpods", icon: Headphones, color: "bg-green-50" },
  { name: "Accessories", href: "/accessories", icon: Plug, color: "bg-gray-50" },
];

export function FeaturedCategories() {
  return (
    <section className="py-16 bg-porcelain">
      <div className="shell">
        <h2 className="font-serif text-display-md mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                href={category.href}
                className="group rounded-lg border border-hairline bg-paper p-6 text-center hover:border-steel transition-colors"
              >
                <div className={`${category.color} mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full`}>
                  <Icon size={28} className="text-graphite group-hover:text-steel transition-colors" />
                </div>
                <h3 className="font-medium text-graphite">{category.name}</h3>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
