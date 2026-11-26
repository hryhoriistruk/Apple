"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, User, Heart, ShoppingBag, Sparkles, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MegaMenu } from "@/components/navigation/MegaMenu";

export function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-ink px-4 py-2 text-center text-xs text-white/90">
        <p>Free delivery on orders over 5,000 ₴ • Official warranty • Trade-in available</p>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-paper border-b border-hairline">
        <div className="shell">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>

            {/* Logo */}
            <Logo size="md" className="hidden lg:flex" />
            <Logo size="sm" withWordmark={false} className="lg:hidden" />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <button
                className="text-sm font-medium text-graphite hover:text-steel transition-colors"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
              >
                Catalog
              </button>
              <Link href="/iphone" className="text-sm font-medium text-graphite hover:text-steel transition-colors">
                iPhone
              </Link>
              <Link href="/macbook" className="text-sm font-medium text-graphite hover:text-steel transition-colors">
                MacBook
              </Link>
              <Link href="/ipad" className="text-sm font-medium text-graphite hover:text-steel transition-colors">
                iPad
              </Link>
              <Link href="/apple-watch" className="text-sm font-medium text-graphite hover:text-steel transition-colors">
                Apple Watch
              </Link>
              <Link href="/airpods" className="text-sm font-medium text-graphite hover:text-steel transition-colors">
                AirPods
              </Link>
              <Link href="/accessories" className="text-sm font-medium text-graphite hover:text-steel transition-colors">
                Accessories
              </Link>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="relative hidden sm:block">
                {isSearchOpen ? (
                  <div className="absolute right-0 top-0 flex items-center gap-2">
                    <Input
                      placeholder="Search products..."
                      className="w-64 h-9 text-sm"
                      autoFocus
                      onBlur={() => setIsSearchOpen(false)}
                    />
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsSearchOpen(true)}
                    aria-label="Search"
                  >
                    <Search size={20} />
                  </Button>
                )}
              </div>

              {/* AI Shopping */}
              <Link href="/ai-shopping">
                <Button variant="accent" size="sm" className="hidden sm:flex items-center gap-2">
                  <Sparkles size={16} />
                  <span>AI Shop</span>
                </Button>
              </Link>

              {/* Account */}
              <Link href="/account">
                <Button variant="ghost" size="icon" aria-label="Account">
                  <User size={20} />
                </Button>
              </Link>

              {/* Favorites */}
              <Link href="/favorites">
                <Button variant="ghost" size="icon" aria-label="Favorites">
                  <Heart size={20} />
                </Button>
              </Link>

              {/* Cart */}
              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative" aria-label="Cart">
                  <ShoppingBag size={20} />
                  <Badge tone="sale" className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]">
                    2
                  </Badge>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mega Menu */}
      <MegaMenu isOpen={isMegaMenuOpen} onClose={() => setIsMegaMenuOpen(false)} />

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-paper">
          <div className="flex h-full flex-col">
            {/* Mobile Header */}
            <div className="flex items-center justify-between border-b border-hairline p-4">
              <Logo size="sm" withWordmark={false} />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </Button>
            </div>

            {/* Mobile Search */}
            <div className="p-4 border-b border-hairline">
              <Input placeholder="Search products..." />
            </div>

            {/* Mobile Links */}
            <nav className="flex-1 overflow-y-auto p-4">
              <div className="space-y-1">
                <Link
                  href="/catalog"
                  className="block py-3 text-base font-medium text-graphite hover:text-steel"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Catalog
                </Link>
                <Link
                  href="/iphone"
                  className="block py-3 text-base font-medium text-graphite hover:text-steel"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  iPhone
                </Link>
                <Link
                  href="/macbook"
                  className="block py-3 text-base font-medium text-graphite hover:text-steel"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  MacBook
                </Link>
                <Link
                  href="/ipad"
                  className="block py-3 text-base font-medium text-graphite hover:text-steel"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  iPad
                </Link>
                <Link
                  href="/apple-watch"
                  className="block py-3 text-base font-medium text-graphite hover:text-steel"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Apple Watch
                </Link>
                <Link
                  href="/airpods"
                  className="block py-3 text-base font-medium text-graphite hover:text-steel"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  AirPods
                </Link>
                <Link
                  href="/accessories"
                  className="block py-3 text-base font-medium text-graphite hover:text-steel"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Accessories
                </Link>
              </div>

              <div className="mt-6 pt-6 border-t border-hairline">
                <Link
                  href="/ai-shopping"
                  className="flex items-center gap-2 py-3 text-base font-medium text-steel"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Sparkles size={18} />
                  AI Shopping Assistant
                </Link>
              </div>
            </nav>

            {/* Mobile Footer Actions */}
            <div className="border-t border-hairline p-4">
              <div className="grid grid-cols-3 gap-2">
                <Link href="/account" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    <User size={18} className="mr-2" />
                    Account
                  </Button>
                </Link>
                <Link href="/favorites" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    <Heart size={18} className="mr-2" />
                    Favorites
                  </Button>
                </Link>
                <Link href="/cart" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full relative">
                    <ShoppingBag size={18} className="mr-2" />
                    Cart
                    <Badge tone="sale" className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]">
                      2
                    </Badge>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
