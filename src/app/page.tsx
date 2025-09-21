import ScrollUp from "@/components/Common/ScrollUp";
import HomeHero from "@/components/HomeHero";
import AboutSection from "@/components/AboutSection";
import ImpactStats from "@/components/ImpactStats";
import EventHighlights from "@/components/EventHighlights";

export const metadata = {
  title: "Tɛkyerɛma Pa Hackathon - Empowering Communication Through Technology",
  description: "Join us in creating innovative solutions for individuals with disabilities. Participate in our annual hackathon that makes a real difference in Ghana and beyond.",
};

export default function Home() {
  return (
    <main className="bg-white dark:bg-dark-50 transition-colors duration-300">
      <ScrollUp />
      <HomeHero />
      <AboutSection />
      <ImpactStats />
      <EventHighlights />
    </main>
  );
}