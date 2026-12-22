import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { money, moneyText, PAY_LINKS, toGo, EURO } from "@/lib/currency";
import { Check, ExternalLink, Crown, Zap, Star, Briefcase, Gem, Store } from "lucide-react";

const timeline = [
  { quarter: "Now", label: "Real Prototype, Final Assembly", active: true },
  { quarter: "Now", label: "Early Bird Pre-Orders Open", active: true },
  { quarter: "Next", label: "First Batch & Safety Certification", active: false },
  { quarter: "Then", label: "First Drop: LA. Then Everywhere.", active: false },
];

const tiers = [
  {
    name: "Early Bird",
    price: 149,
    icon: Zap,
    badge: "Pre-Order",
    featured: false,
    description: "Lock in the lowest price. Just the machine, nothing extra.",
    perks: [
      "1x JB5 unit from the first production batch",
      "Priority shipping (before regular orders)",
      "1-year standard warranty",
      "Development updates until delivery",
      "Lifetime customer support",
    ],
    note: "Limited early bird pricing",
    url: PAY_LINKS.earlyBird,
    buttonText: "Get on the First Batch",
  },
  {
    name: "Founder's Bundle",
    price: 279,
    icon: Star,
    badge: "Best Value",
    featured: true,
    description: "Your JB5 plus a seat at the table for the whole build.",
    perks: [
      "1x JB5 Pre-Order included ($149 value)",
      "Priority shipping + 2-year extended warranty",
      "Monthly insider build reports",
      "Strategic brand partnership updates (US market launch)",
      "Hollywood production access (RESET Studios)",
      "Quarterly video Q&A with founder",
      "Private Founder's community access",
      "Listed as \"Founding Supporter\" (optional)",
      "Affiliate/Reseller program eligibility",
    ],
    note: "Limited to 100 bundles",
    url: PAY_LINKS.bundle,
    buttonText: "Get the Bundle",
  },
  {
    name: "Insider Pass",
    price: 99,
    icon: Crown,
    badge: "No Device",
    featured: false,
    description: "The whole JB5 story from the inside. No device included.",
    perks: [
      "Monthly insider build reports",
      "Strategic brand partnership updates (US market launch)",
      "Financial & production milestones",
      "Patent strategy & IP roadmap insights",
      "Quarterly video Q&A with founder",
      "Private community channel (Telegram/Discord)",
      "Behind-the-scenes content & prototypes",
      "Affiliate/Reseller program eligibility",
    ],
    note: "Device not included (purchase separately at $149)",
    url: PAY_LINKS.insider,
    buttonText: "Get Insider Access",
  },
];

const premiumTiers = [
  {
    name: "VIP Innovator Pass",
    price: 529,
    icon: Briefcase,
    badge: "Only 10 Spots",
    description: "Partnership-level access. For serious business partners and investors who want deep involvement.",
    perks: [
      "1x JB5 Pre-Order included ($149 value)",
      "VIP priority shipping (first batch) + 3-year warranty",
      "White-glove customer service",
      "Monthly 1-on-1 calls with founder (15 min)",
      "Investor-grade deep dives & full financial transparency",
      "Exclusive Hollywood production updates (RESET Studios)",
      "Mentioned in press releases as Strategic Supporter",
      "Invitation to launch events (LA/Berlin)",
      "Custom branded Limited Edition option (100+ units)",
      "Lifetime affiliate/reseller with premium terms",
    ],
    url: "mailto:info@staracces.com?subject=VIP%20Innovator%20Pass",
    buttonText: "Become a VIP",
  },
  {
    name: "Co-Creator Circle",
    price: 999,
    icon: Gem,
    badge: "Only 5 Spots",
    description: "The ultimate insider experience. Direct founder access, co-branding, and revenue share potential.",
    perks: [
      "2x JB5 Pre-Orders included ($298 value)",
      "Ultra-priority shipping (absolute first) + lifetime warranty",
      "Custom prototype unit with your specs",
      "Direct line to founder (WhatsApp/Signal)",
      "100% transparency: pitch decks, financials, legal agreements",
      "Monthly strategy calls + RESET Studios visits",
      "Co-branding opportunity (your logo on Limited Editions)",
      "Revenue share on reseller success (custom agreement)",
      "Invitation to ALL major events worldwide",
      "Input on product roadmap & features",
    ],
    url: "mailto:info@staracces.com?subject=Co-Creator%20Circle",
    buttonText: "Join the Circle",
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="py-24 lg:py-32 bg-background"
      data-testid="section-pricing"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium mb-4" data-testid="text-pricing-label">
            First Batch
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight" data-testid="text-pricing-title">
            Pick Your Way In.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-sm" data-testid="text-pricing-subtitle">
            First batch, limited units. Grab a JB5, or come along for the whole ride.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs font-medium text-foreground" data-testid="text-batch-status">
            <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" aria-hidden="true" />
            Limited first batch · pre-orders open
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card
                className={`p-8 h-full flex flex-col relative overflow-visible ${
                  tier.featured ? "ring-1 ring-foreground/20" : ""
                }`}
                data-testid={`card-tier-${tier.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="no-default-hover-elevate no-default-active-elevate text-xs" data-testid="badge-best-value">
                      {tier.badge}
                    </Badge>
                  </div>
                )}

                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-md bg-muted">
                      <tier.icon className="w-4 h-4 text-foreground" />
                    </div>
                    {!tier.featured && (
                      <Badge variant="outline" className="no-default-hover-elevate no-default-active-elevate text-xs">
                        {tier.badge}
                      </Badge>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground" data-testid={`text-tier-name-${index}`}>
                    {tier.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {tier.description}
                  </p>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground tracking-tight" data-testid={`text-price-${index}`}>
                    {money(tier.price)}
                  </span>
                </div>

                <div className="space-y-3 mb-8 flex-1">
                  {tier.perks.map((perk) => (
                    <div key={perk} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-muted-foreground">{moneyText(perk)}</span>
                    </div>
                  ))}
                </div>

                {tier.note && (
                  <p className="text-xs text-muted-foreground/60 mb-4">{moneyText(tier.note)}</p>
                )}

                <Button
                  className="w-full h-auto min-h-9 py-2 whitespace-normal text-center leading-snug"
                  variant={tier.featured ? "default" : "outline"}
                  onClick={() => window.open(toGo(tier.url), "_blank", "noopener,noreferrer")}
                  data-testid={`button-buy-${tier.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {tier.buttonText}
                  <ExternalLink className="ml-2 h-3.5 w-3.5" />
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        <details className="group max-w-4xl mx-auto">
          <summary className="cursor-pointer list-none text-center text-sm text-muted-foreground hover:text-foreground mb-8">More packages for partners &amp; investors (VIP, Co-Creator) <span className="inline-block transition-transform group-open:rotate-180">⌄</span></summary>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {premiumTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-8 h-full flex flex-col overflow-visible" data-testid={`card-tier-${tier.name.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-md bg-muted">
                    <tier.icon className="w-4 h-4 text-foreground" />
                  </div>
                  <Badge variant="outline" className="no-default-hover-elevate no-default-active-elevate text-xs">
                    {tier.badge}
                  </Badge>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-1" data-testid={`text-premium-tier-name-${index}`}>
                  {tier.name}
                </h3>
                <p className="text-xs text-muted-foreground mb-4">
                  {tier.description}
                </p>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground tracking-tight" data-testid={`text-premium-price-${index}`}>
                    {money(tier.price)}
                  </span>
                </div>

                <div className="space-y-3 mb-8 flex-1">
                  {tier.perks.map((perk) => (
                    <div key={perk} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-muted-foreground">{moneyText(perk)}</span>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full h-auto min-h-9 py-2 whitespace-normal text-center leading-snug"
                  onClick={() => window.open(toGo(tier.url), "_blank", "noopener,noreferrer")}
                  data-testid={`button-buy-${tier.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {tier.buttonText}
                  <ExternalLink className="ml-2 h-3.5 w-3.5" />
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
        </details>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="text-xs text-muted-foreground/50">
            Secure checkout by Revolut: card, Apple Pay, Google Pay or bank transfer. Refundable until production starts. Prices in {EURO ? "EUR" : "USD"}.
          </p>
        </motion.div>

        {/* B2B / Retailer Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="border border-border rounded-xl p-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="p-2 rounded-md bg-muted">
                <Store className="w-5 h-5 text-foreground" />
              </div>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium mb-3">
              Retailers & Partners
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
              Interested in Carrying the JB5?
            </h3>
            <p className="text-sm text-muted-foreground max-w-lg mx-auto mb-3">
              We're building a California Founding Retail Partner program: a small crew of dispensaries and specialty retailers who get priority first-batch allocation, launch partner pricing, and first access to our co-branded edition.
            </p>
            <p className="text-xs text-muted-foreground/70 mb-6">
              One store per area. 25 units from the first batch at launch partner pricing, reserved with a 20% deposit. Fully refundable until production starts.
            </p>
            <Button
              variant="outline"
              onClick={() => window.open("mailto:info@staracces.com?subject=Retail Partner Inquiry â JB5 Founding Partner Program", "_blank")}
            >
              Contact Us for Wholesale Pricing
              <ExternalLink className="ml-2 h-3.5 w-3.5" />
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-24 max-w-2xl mx-auto"
        >
          <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium mb-10 text-center" data-testid="text-timeline-title">
            Roadmap
          </h3>

          <div className="relative">
            <div className="absolute left-[11px] top-3 bottom-3 w-px bg-border" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.quarter}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative flex items-start gap-6 py-4"
                data-testid={`timeline-${item.quarter.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className={`relative z-10 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                  item.active
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground"
                }`}>
                  {item.active ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground" data-testid={`text-timeline-quarter-${index}`}>
                    {item.quarter}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5">
                    <span className="text-sm text-muted-foreground" data-testid={`text-timeline-label-${index}`}>
                      {item.label}
                    </span>
                    {item.active && (
                      <Badge variant="outline" className="no-default-hover-elevate no-default-active-elevate text-xs" data-testid="badge-now">
                        NOW
                      </Badge>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
