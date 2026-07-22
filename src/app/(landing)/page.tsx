import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import SearchBar from "@/components/landing/SearchBar";
import FeaturedCars from "@/components/landing/FeaturedCars";
import Brands from "@/components/landing/Brands";
import PromotionBanner from "@/components/landing/PromotionBanner";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import About from "@/components/landing/About";
import Branches from "@/components/landing/Branches";
import Testimonials from "@/components/landing/Testimonials";
import FAQ from "@/components/landing/FAQ";
import CTAWhatsApp from "@/components/landing/CTAWhatsApp";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <main>
      <Header />
      <Hero />
      <SearchBar />
      <FeaturedCars />
      <Brands />
      <PromotionBanner />
      <WhyChooseUs />
      <About />
      <Branches />
      <Testimonials />
      <FAQ />
      <CTAWhatsApp />
      <Footer />
    </main>
  );
}
