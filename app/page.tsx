import HeroSection from "@/src/sections/HeroSection";
import TimelineSection from "@/src/sections/TimelineSection";
import ContributionsSection from "@/src/sections/ContributionsSection";
import MovementsSection from "@/src/sections/MovementsSection";
import BuddhismSection from "@/src/sections/BuddhismSection";
import BooksSection from "@/src/sections/BooksSection";
import QuotesSection from "@/src/sections/QuotesSection";
import LegacySection from "@/src/sections/LegacySection";
import MapSection from "@/src/sections/MapSection";
import ReferencesSection from "@/src/sections/ReferencesSection";
import Navbar from "@/src/components/Navbar";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <TimelineSection />
      <ContributionsSection />
      <MovementsSection />
      <BuddhismSection />
      <BooksSection />
      <QuotesSection />
      <LegacySection />
      <MapSection />
      <ReferencesSection />
    </main>
  );
}
