"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const categories = [
  {
    name: "iPhone",
    href: "/iphone",
    subcategories: [
      { name: "iPhone 17 Pro", href: "/iphone?model=17-pro" },
      { name: "iPhone 17", href: "/iphone?model=17" },
      { name: "iPhone 16 Pro", href: "/iphone?model=16-pro" },
      { name: "iPhone 16", href: "/iphone?model=16" },
      { name: "iPhone SE", href: "/iphone?model=se" },
    ],
  },
  {
    name: "MacBook",
    href: "/macbook",
    subcategories: [
      { name: "MacBook Pro", href: "/macbook?model=pro" },
      { name: "MacBook Air", href: "/macbook?model=air" },
      { name: "Mac Studio", href: "/macbook?model=studio" },
    ],
  },
  {
    name: "iPad",
    href: "/ipad",
    subcategories: [
      { name: "iPad Pro", href: "/ipad?model=pro" },
      { name: "iPad Air", href: "/ipad?model=air" },
      { name: "iPad mini", href: "/ipad?model=mini" },
    ],
  },
  {
    name: "Apple Watch",
    href: "/apple-watch",
    subcategories: [
      { name: "Series 10", href: "/apple-watch?model=series-10" },
      { name: "Ultra 2", href: "/apple-watch?model=ultra-2" },
      { name: "SE", href: "/apple-watch?model=se" },
    ],
  },
  {
    name: "AirPods",
    href: "/airpods",
    subcategories: [
      { name: "AirPods Pro", href: "/airpods?model=pro" },
      { name: "AirPods Max", href: "/airpods?model=max" },
      { name: "AirPods", href: "/airpods?model=standard" },
    ],
  },
  {
    name: "Accessories",
    href: "/accessories",
    subcategories: [
      { name: "Chargers", href: "/chargers" },
      { name: "Cases", href: "/accessories?category=cases" },
      { name: "Audio", href: "/audio" },
      { name: "Other", href: "/other" },
    ],
  },
];

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-paper/95 backdrop-blur-sm"
      onMouseLeave={() => {
        setActiveCategory(null);
        onClose();
      }}
    >
      <div className="shell py-8">
        <div className="grid grid-cols-6 gap-8">
          {/* Categories */}
          <div className="col-span-2 border-r border-hairline pr-8">
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-1">
              {categories.map((category) => (
                <li key={category.name}>
                  <Link
                    href={category.href}
                    className="block py-2 text-graphite hover:text-steel transition-colors"
                    onMouseEnter={() => setActiveCategory(category.name)}
                    onClick={onClose}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Subcategories */}
          <div className="col-span-4">
            {activeCategory ? (
              <div>
                <h3 className="font-semibold mb-4">{activeCategory}</h3>
                <ul className="grid grid-cols-2 gap-2">
                  {categories
                    .find((c) => c.name === activeCategory)
                    ?.subcategories.map((sub) => (
                      <li key={sub.name}>
                        <Link
                          href={sub.href}
                          className="flex items-center gap-2 py-2 text-graphite hover:text-steel transition-colors"
                          onClick={onClose}
                        >
                          <ChevronRight size={16} />
                          {sub.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-slate">
                <p>Hover over a category to see subcategories</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
