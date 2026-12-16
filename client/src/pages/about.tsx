import { Header } from "@/components/header";
import { ProblemSection } from "@/components/problem-section";
import { JourneySection } from "@/components/journey-section";
import { StoriesSection } from "@/components/stories-section";
import { Footer } from "@/components/footer";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content" role="main" className="pt-14 la-warm" data-testid="page-about">
        <ProblemSection />
        <JourneySection />
        <StoriesSection />
      </main>
      <Footer />
    </div>
  );
}
