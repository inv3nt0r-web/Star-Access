import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import { money, PAY_LINKS, toGo } from "@/lib/currency";
const heroBackground = "/images/hero-la.jpg";
const productImage = "/images/jb5-hero.jpg";

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      data-testid="section-hero"
    >
      <div className="absolute inset-0">
        <img
          src={heroBackground}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-32 pb-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-center lg:text-left order-1"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-6 font-medium" data-testid="badge-engineering">
              Engineered in Berlin. Made for LA.
            </p>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-white leading-[1.05] mb-8" data-testid="text-hero-heading">
              Less effort.
              <br />
              More you.
            </h1>

            <p className="text-xl lg:text-2xl font-semibold text-white max-w-md mx-auto lg:mx-0 mb-3 leading-snug" data-testid="text-hero-what">
              JB5 is a machine that rolls for you.
            </p>
            <p className="text-base lg:text-lg text-white/70 max-w-md mx-auto lg:mx-0 mb-10 leading-relaxed" data-testid="text-hero-description">
              Add your flower or tobacco, papers and filters, press the button. Built to roll in real paper, not stuff a ready-made tube. For everyone who never got the hang of rolling.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button size="lg" asChild data-testid="button-hero-waitlist">
                <a href={toGo(PAY_LINKS.earlyBird)}>Pre-order JB5 · {money(149)}</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/15 text-white bg-white/5 backdrop-blur-md"
                onClick={() => scrollTo("demo")}
                data-testid="button-hero-how"
              >
                See How It Works
                <ArrowDown className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <p className="mt-4 text-sm font-semibold text-white" data-testid="text-hero-price">
              First Edition. Only 100 units. Early price {money(149)}, going up to {money(199)}.
            </p>
            <p className="mt-1 text-xs text-white/60" data-testid="text-hero-terms">
              Refundable until production starts. First batch planned for 2027.{" "}
              <button onClick={() => scrollTo("pricing")} className="underline underline-offset-2 hover:text-white">
                See all options
              </button>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
            className="relative flex items-center justify-center order-2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/3 rounded-full blur-[100px]" />
            <div className="relative">
              <img
                src={productImage}
                alt="JB5 automatic rolling machine with its golden light ring"
                className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                data-testid="img-hero-product"
              />
              <p className="mt-3 text-center text-[11px] text-white/50" data-testid="text-hero-image-note">
                This is our prototype. The final design may still change before delivery.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <button
          onClick={() => scrollTo("problems")}
          aria-label="Scroll to next section"
          className="flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
          data-testid="button-scroll-down"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-5 w-5" />
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
}
