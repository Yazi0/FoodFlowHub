import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Categories } from "@/components/Categories";
import { FeaturedRestaurants } from "@/components/FeaturedRestaurants";
import { SpecialOffers } from "@/components/SpecialOffers";
import { HowItWorks } from "@/components/HowItWorks";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />
      <Hero />
      <Categories />
      <FeaturedRestaurants />
      <SpecialOffers />
      <HowItWorks />
      <Footer />
    </div>
  );
}
