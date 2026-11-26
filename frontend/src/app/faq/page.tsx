import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const faqs = [
  {
    q: "Are your products authentic?",
    a: "Yes, all products sold at LOKYNEX SHOP are 100% genuine Apple products. We source directly from authorized distributors."
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept cash on delivery, LiqPay, and WayForPay. All online payments are secure and encrypted."
  },
  {
    q: "How long does delivery take?",
    a: "Nova Poshta delivery typically takes 1-3 business days. Ukrposhta takes 3-5 business days. Store pickup is available same day."
  },
  {
    q: "Can I return a product if I'm not satisfied?",
    a: "Yes, you can return products within 14 days of delivery if they are in original condition with all packaging."
  },
  {
    q: "Do you offer warranty on your products?",
    a: "Yes, all Apple products come with official Apple warranty coverage, typically 12 months from purchase date."
  },
  {
    q: "Can I track my order?",
    a: "Yes, you will receive a tracking number via email once your order has been shipped. You can also check your order status in your account."
  },
  {
    q: "Do you price match?",
    a: "We strive to offer competitive prices. Contact us if you find a lower price elsewhere, and we'll do our best to match it."
  },
  {
    q: "How do I contact customer support?",
    a: "You can reach our support team via email at support@lokynex.shop or by phone at +380 44 123 4567 during business hours."
  },
];

export default function FAQPage() {
  return (
    <>
      <Header />
      <main className="bg-porcelain min-h-screen">
        <div className="shell py-16">
          <h1 className="font-serif text-display-lg mb-8">Frequently Asked Questions</h1>

          <div className="max-w-3xl space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-paper rounded-lg border border-hairline">
                <details className="group">
                  <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-porcelain transition-colors">
                    <h3 className="font-medium">{faq.q}</h3>
                    <svg
                      className="w-5 h-5 text-slate transition-transform group-open:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-6 text-slate">
                    <p>{faq.a}</p>
                  </div>
                </details>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mt-12 bg-steel/10 border border-steel/30 rounded-lg p-6">
            <h2 className="font-semibold mb-2">Still have questions?</h2>
            <p className="text-slate text-sm mb-4">
              Can't find the answer you're looking for? Please contact our support team.
            </p>
            <a href="/contacts" className="text-steel hover:underline">
              Contact Support →
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
