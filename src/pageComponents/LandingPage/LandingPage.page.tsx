import { Navbar } from "~/components/Navbar/Navbar";
import { Footer } from "./molecules/Footer";
import { PricingSection } from "./molecules/PricingSection";
import { FAQsSection } from "./molecules/FAQsSection";
import { HowItWorksSection } from "./molecules/HowItWorksSection";
import {
  HeroSection,
  FeaturesSection,
  ShowcaseSection,
  MobileShowcaseSection,
  CTASection,
} from "./molecules/AnimatedSections";

export const LandingPage = async () => {
  return (
    <div className="bg-white">
      <Navbar />

      <main className="flex flex-col overflow-hidden">
        {/* Hero Section */}
        <HeroSection />

        {/* How It Works Section */}
        <HowItWorksSection />

        {/* Features Section */}
        <FeaturesSection />

        {/* Showcase Section */}
        <ShowcaseSection />

        {/* Mobile Showcase Section */}
        <MobileShowcaseSection />

        {/* Pricing Section */}
        <PricingSection />

        {/* FAQs Section */}
        <FAQsSection />

        {/* CTA Section */}
        <CTASection />
      </main>

      <Footer />
    </div>
  );
};
