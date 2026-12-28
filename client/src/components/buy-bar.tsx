import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

// Kauf-Leiste unten am Handy: erscheint nach dem ersten Bildschirm, verschwindet im Preisbereich.
export function BuyBar({ href, label, note, pricingId }: { href: string; label: string; note: string; pricingId: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const r = document.getElementById(pricingId)?.getBoundingClientRect();
      const inPricing = !!r && r.top < window.innerHeight * 0.8 && r.bottom > 0;
      setShow(window.scrollY > window.innerHeight * 0.8 && !inPricing);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pricingId]);

  if (!show) return null;
  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-border/40 bg-background/90 backdrop-blur-xl px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
      data-testid="buy-bar"
    >
      <Button size="lg" className="w-full" asChild>
        <a href={href}>{label}</a>
      </Button>
      <p className="mt-1.5 text-center text-[11px] text-muted-foreground">{note}</p>
    </div>
  );
}
