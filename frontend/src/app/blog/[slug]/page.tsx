import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";

export default function BlogPostPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <nav className="mb-6 text-sm text-slate">
            <Link href="/blog" className="hover:text-steel">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-graphite">iPhone 17 Pro Review</span>
          </nav>

          <article className="max-w-3xl mx-auto">
            <Badge tone="outline" className="mb-4">Reviews</Badge>
            <h1 className="font-serif text-display-xl mb-4">iPhone 17 Pro: A Comprehensive Review</h1>
            <p className="text-slate mb-8">November 20, 2024 • 10 min read</p>

            <div className="aspect-video bg-paper rounded-lg border border-hairline mb-8 flex items-center justify-center">
              <span className="text-slate">Featured Image</span>
            </div>

            <div className="prose prose-lg max-w-none text-slate">
              <p className="mb-4">
                Apple's latest flagship smartphone has arrived, and it's packed with impressive features. 
                The iPhone 17 Pro brings significant improvements in performance, camera capabilities, and design.
              </p>
              <p className="mb-4">
                At the heart of the device is the new A17 Pro chip, which delivers unprecedented performance 
                for mobile gaming and professional applications. The 48MP camera system captures stunning detail 
                in any lighting condition.
              </p>
              <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">Design and Display</h2>
              <p className="mb-4">
                The titanium design makes this the lightest Pro model ever while maintaining durability. 
                The 6.1-inch Super Retina XDR display with ProMotion technology offers incredibly smooth visuals.
              </p>
              <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">Camera System</h2>
              <p className="mb-4">
                The triple-camera system includes a 48MP Main camera, 12MP Ultra Wide, and 12MP Telephoto with 5x optical zoom. 
                Cinematic mode now supports 4K HDR at 30fps.
              </p>
              <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">Battery Life</h2>
              <p className="mb-4">
                With up to 29 hours of video playback, the iPhone 17 Pro offers all-day battery life that easily 
                lasts through even the busiest days.
              </p>
              <h2 className="font-serif text-display-md mt-8 mb-4 text-graphite">Conclusion</h2>
              <p>
                The iPhone 17 Pro represents the pinnacle of smartphone technology. While the price is premium, 
                the features and performance justify the investment for power users and photography enthusiasts.
              </p>
            </div>

            <div className="mt-12 pt-8 border-t border-hairline">
              <p className="text-slate mb-4">Share this article:</p>
              <div className="flex gap-3">
                <button className="px-4 py-2 rounded border border-hairline bg-paper hover:border-steel transition-colors text-sm">
                  Twitter
                </button>
                <button className="px-4 py-2 rounded border border-hairline bg-paper hover:border-steel transition-colors text-sm">
                  Facebook
                </button>
                <button className="px-4 py-2 rounded border border-hairline bg-paper hover:border-steel transition-colors text-sm">
                  LinkedIn
                </button>
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
