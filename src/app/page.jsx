

import FeaturedArticles from "@/components/sections/FeaturedArticles";
import TopBlogsSection from "@/components/sections/TopBlogsSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PricingSection from "@/components/sections/PricingSection";
import NewsletterSection from "@/components/sections/NewsletterSection";
import HomeHero from "@/components/sections/HomeHero";
import TrendingBlogsSection from "@/components/sections/TrendingBlogsSection";

export default function Home() {
  return (
    <>
      <HomeHero />
 <TrendingBlogsSection />
      <FeaturedArticles />

      <TopBlogsSection />

   

      <TestimonialsSection />

      <PricingSection />

      <NewsletterSection />
    </>
  );
}

