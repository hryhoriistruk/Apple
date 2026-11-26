import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";

const posts = [
  {
    id: 1,
    slug: "iphone-17-pro-review",
    title: "iPhone 17 Pro: A Comprehensive Review",
    excerpt: "We take an in-depth look at Apple's latest flagship smartphone and its new features.",
    date: "November 20, 2024",
    category: "Reviews",
    image: "iPhone 17 Pro",
  },
  {
    id: 2,
    slug: "macbook-m4-guide",
    title: "Complete Guide to MacBook with M4 Chip",
    excerpt: "Everything you need to know about Apple's most powerful MacBook lineup yet.",
    date: "November 15, 2024",
    category: "Guides",
    image: "MacBook Pro",
  },
  {
    id: 3,
    slug: "best-apple-watch-2024",
    title: "Which Apple Watch Should You Buy in 2024?",
    excerpt: "A comparison of all Apple Watch models to help you choose the right one.",
    date: "November 10, 2024",
    category: "Buying Guides",
    image: "Apple Watch",
  },
];

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">Blog</h1>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article key={post.id} className="bg-paper rounded-lg border border-hairline overflow-hidden">
                <div className="aspect-video bg-porcelain flex items-center justify-center">
                  <span className="text-slate">{post.image}</span>
                </div>
                <div className="p-6">
                  <Badge tone="outline" className="mb-3">{post.category}</Badge>
                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="font-semibold text-lg mb-2 hover:text-steel transition-colors">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-slate text-sm mb-4">{post.excerpt}</p>
                  <p className="text-xs text-slate">{post.date}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
