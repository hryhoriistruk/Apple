import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { PopularProducts } from "@/components/home/PopularProducts";
import { NewArrivals } from "@/components/home/NewArrivals";
import { AIAssistant } from "@/components/home/AIAssistant";
import { TradeIn } from "@/components/home/TradeIn";
import { CustomerBenefits } from "@/components/home/CustomerBenefits";
import { Newsletter } from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedCategories />
        <PopularProducts />
        <NewArrivals />
        <AIAssistant />
        <TradeIn />
        <CustomerBenefits />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
