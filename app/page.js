"use client";
import Header from "@/components/header";
import Hero from "@/components/hero";
import LuxuryHighlights from "@/components/luxury-highlights";
import CollectionHighlight from "@/components/collection-highlight";
import ShowroomGallery from "@/components/showroom-gallery";
import DesignerPicks from "@/components/designer-picks";
import Testimonials from "@/components/testimonials";
import BrandValues from "@/components/brand-values";
import Newsletter from "@/components/newsletter";
import Footer from "@/components/footer";
import HeroSlider from "../components/HeroSlider";
import FeaturedCollectionSection from "../components/FeaturedCollectionSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />
      <Hero />
      <FeaturedCollectionSection />
      <LuxuryHighlights />
      <HeroSlider />
      <CollectionHighlight />
      <ShowroomGallery />
      <DesignerPicks />
      <Testimonials />
      <BrandValues />
      <Newsletter />
      <Footer />
    </main>
  );
}
