import { useEffect } from "react";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { LabUpdateSection } from "@/components/lab-update-section";
import { SolutionSection } from "@/components/solution-section";
import { VideoShowcaseSection } from "@/components/video-showcase-section";
import { BenefitsSection } from "@/components/benefits-section";
import { FounderSection } from "@/components/founder-section";
import { PricingSection } from "@/components/pricing-section";
import { LifestyleSection } from "@/components/lifestyle-section";
import { Footer } from "@/components/footer";
import { BuyBar } from "@/components/buy-bar";
import { money, PAY_LINKS, toGo } from "@/lib/currency";
import { FirstRollSection } from "@/components/first-roll-section";
import { PrototypeGallery } from "@/components/prototype-gallery";

export default function Landing() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:text-sm focus:font-medium"
        data-testid="link-skip-nav"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" role="main">
        <HeroSection />
        <FirstRollSection />
        <PrototypeGallery id="real" label="The real thing" heading="It's real. Not a render." note="Real prototype, final assembly in progress. Production design may differ." />
        <div className="la-warm">
        <VideoShowcaseSection />
        <BenefitsSection />
        <LifestyleSection
          title="Made for the moment."
          text="JB5 does the work. You stay in the conversation."
          alt="JB5 on a terrace table in Los Angeles at golden hour, friends talking in the background"
          note="Product visual based on our real prototype. Production design may differ."
        />
        <PricingSection />
        <section id="more" className="py-20 bg-background" data-testid="section-more">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl font-semibold text-center mb-8">Want to know more?</h2>
            {[
              { id: "lab", title: "Latest from the lab", node: <LabUpdateSection /> },
              { id: "solution", title: "How JB5 works in detail", node: <SolutionSection /> },
              { id: "founder", title: "Meet the founder", node: <FounderSection /> },
            ].map((m) => (
              <details key={m.id} className="group border-t border-border/60 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-lg font-medium">
                  {m.title}
                  <span className="transition-transform group-open:rotate-180">⌄</span>
                </summary>
                <div className="-mx-6">{m.node}</div>
              </details>
            ))}
          </div>
        </section>
        </div>
      </main>
      <Footer />
      <BuyBar href={toGo(PAY_LINKS.earlyBird)} label={`Pre-order JB5 · ${money(149)}`} note={`Only 100 units. Early price, going up to ${money(199)}. Refundable until production starts.`} pricingId="pricing" />
    </div>
  );
}
