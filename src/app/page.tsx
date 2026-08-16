import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CalendarDemo from "@/components/CalendarDemo";
import HowItWorks from "@/components/HowItWorks";
import GiftingCalculator from "@/components/GiftingCalculator";
import FutureCollections from "@/components/FutureCollections";
import SocialProof from "@/components/SocialProof";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col pb-20 lg:pb-0">
      <Header />
      <main className="flex-1">
        <Hero />
        <CalendarDemo />
        <HowItWorks />
        <GiftingCalculator />
        <FutureCollections />
        <SocialProof />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}
