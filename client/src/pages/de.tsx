import { LifestyleSection } from "@/components/lifestyle-section";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/footer";
import { BuyBar } from "@/components/buy-bar";
import { PrototypeGallery } from "@/components/prototype-gallery";
import { ChevronDown, Check } from "lucide-react";
const heroBackground = "/images/hero-la.jpg";
const productImage = "/images/jb5-hero.jpg";

const VORBESTELLEN_LINK = "/go/earlyBirdDe"; // zählt als Seitenaufruf, leitet zu Revolut (EUR) weiter

const schritte = [
  { nr: "1", titel: "Befüllen", text: "Kräuter, Filter und Wasser rein. Deckel zu.", bild: "/images/jb5-step-load-v3.jpg", alt: "JB5 mit geöffnetem Glasdeckel beim Befüllen" },
  { nr: "2", titel: "Knopf drücken", text: "JB5 zerkleinert, mischt und dreht von selbst.", bild: "/images/jb5-step-press.jpg", alt: "Finger drückt ROLL auf dem JB5-Display" },
  { nr: "3", titel: "Fertig", text: "Nach wenigen Sekunden liegt alles fertig gedreht bereit.", bild: "/images/jb5-step-done-v2.jpg", alt: "JB5 mit fertig gedrehtem Ergebnis davor" },
];

const vorteile = [
  { titel: "Deine Mischung", text: "Du bestimmst, was reinkommt. Keine Fertigpackung, kein Rätselraten." },
  { titel: "Sauber und diskret", text: "Alles passiert in einem geschlossenen Gerät. Weniger Geruch, kein Krümelchaos." },
  { titel: "Ein Knopf", text: "Befüllen, drücken, fertig. Keine Übung nötig, keine Einstellerei." },
];

const mehr = [
  {
    frage: "Wie weit ist JB5?",
    antwort:
      "Der Prototyp läuft: Display, Lichtring, Mischkammer und Steuerung arbeiten zusammen. Gerade entsteht das Aluminiumgehäuse für die erste Serie. Danach folgen CE-Zertifizierung und Produktion.",
  },
  {
    frage: "Was kann ich damit drehen?",
    antwort: "Kräuter, Tabakersatz und deine eigenen Mischungen. Nur für Erwachsene ab 18 Jahren.",
  },
  {
    frage: "Was bekomme ich bei der Vorbestellung?",
    antwort:
      "Ein JB5 aus der ersten Serie, bevorzugten Versand, 1 Jahr Garantie, Updates zur Entwicklung bis zur Auslieferung und Kundenservice ohne Ablaufdatum. Bezahlt wird sicher über Revolut: Karte, Apple Pay, Google Pay oder Überweisung. Bis zum Produktionsstart bekommst du dein Geld auf Wunsch zurück.",
  },
  {
    frage: "Gibt es noch andere Pakete?",
    antwort: "Ja, zum Beispiel mit Einblicken hinter die Kulissen und direktem Draht zum Gründer. Alle Pakete findest du auf der englischen Seite.",
    link: { text: "Alle Pakete ansehen", href: "/#pricing" },
  },
  {
    frage: "Wer steckt dahinter?",
    antwort: "Die Staracces UG aus Berlin. Gründer Daniel Seyffarth hat JB5 erfunden und entwickelt.",
    link: { text: "Mehr über uns", href: "/about" },
  },
];

function useSeoDe() {
  useEffect(() => {
    const prevTitle = document.title;
    const prevLang = document.documentElement.lang;
    document.title = "JB5: Die erste vollautomatische Drehmaschine | STARACCES";
    document.documentElement.lang = "de";
    const desc = document.querySelector('meta[name="description"]');
    const prevDesc = desc?.getAttribute("content") ?? "";
    desc?.setAttribute(
      "content",
      "JB5 ist die erste vollautomatische Drehmaschine: befüllen, Knopf drücken, fertig. Zerkleinert, mischt und dreht Kräuter und Tabakersatz. Jetzt vorbestellen ab 149 €.",
    );
    const canon = document.querySelector('link[rel="canonical"]');
    const prevCanon = canon?.getAttribute("href") ?? "";
    canon?.setAttribute("href", "https://www.staracces.com/de");
    return () => {
      document.title = prevTitle;
      document.documentElement.lang = prevLang;
      desc?.setAttribute("content", prevDesc);
      canon?.setAttribute("href", prevCanon);
    };
  }, []);
}

export default function De() {
  useSeoDe();
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-2xl border-b border-border/40">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <a href="/de" className="text-base font-semibold tracking-tight text-foreground">STARACCES</a>
          <nav className="flex items-center gap-4 text-sm">
            <button onClick={() => scrollTo("so-gehts")} className="hidden sm:inline text-muted-foreground hover:text-foreground">So geht's</button>
            <button onClick={() => scrollTo("vorbestellen")} className="hidden sm:inline text-muted-foreground hover:text-foreground">Vorbestellen</button>
            <span className="text-muted-foreground">
              <strong className="text-foreground">DE</strong> · <a href="/" className="hover:text-foreground" hrefLang="en">EN</a>
            </span>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img src={heroBackground} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/50" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-32 pb-24 grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-6 font-medium">Entwickelt in Berlin</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05] mb-8">
                Weniger Aufwand.
                <br />
                Mehr du.
              </h1>
              <p className="text-xl lg:text-2xl font-semibold text-white max-w-md mx-auto lg:mx-0 mb-3 leading-snug">
                Die JB5 ist eine Maschine, die für dich dreht.
              </p>
              <p className="text-lg text-white/70 max-w-md mx-auto lg:mx-0 mb-10">
                Mischung, Papers und Filter rein, Knopf drücken. Gebaut, um in echtes Papier zu drehen, statt eine fertige Hülse zu stopfen. Für alle, denen Drehen nie lag.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Button size="lg" asChild><a href={VORBESTELLEN_LINK}>JB5 vorbestellen · 149 €</a></Button>
                <Button size="lg" variant="outline" className="border-white/15 text-white bg-white/5" onClick={() => scrollTo("so-gehts")}>
                  So geht's <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <p className="mt-4 text-xs text-white/60">Bis zum Produktionsstart erstattbar. Erste Serie für 2027 geplant.</p>
            </div>
            <div className="flex flex-col items-center">
              <img src={productImage} alt="JB5 vollautomatische Drehmaschine mit goldenem Lichtring" className="max-h-[480px] w-auto object-contain rounded-2xl shadow-2xl" />
              <p className="mt-3 text-center text-[11px] text-white/50">Das ist unser Prototyp. Bis zur Auslieferung kann sich das Design noch ändern.</p>
            </div>
          </div>
        </section>

        <PrototypeGallery label="Echt" heading="Es ist echt. Kein Rendering." note="Echter Prototyp, gerade in der Endmontage. Das Seriendesign kann noch abweichen." />

        <div className="la-warm">
        {/* So geht's */}
        <section id="so-gehts" className="py-24 bg-card">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-center mb-16">Drei Schritte. Ein Knopf.</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {schritte.map((s) => (
                <div key={s.nr} className="rounded-xl overflow-hidden border border-border/50 bg-background">
                  <img src={s.bild} alt={s.alt} loading="lazy" className="w-full aspect-[4/5] object-cover" />
                  <div className="p-6">
                    <p className="text-xs text-muted-foreground mb-1">Schritt {s.nr}</p>
                    <h3 className="text-xl font-semibold mb-2">{s.titel}</h3>
                    <p className="text-muted-foreground">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-xs text-muted-foreground">Das ist unser Prototyp. Bis zur Auslieferung kann sich das Design noch ändern.</p>
          </div>
        </section>

        {/* Vorteile */}
        <section className="py-24">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
            {vorteile.map((v) => (
              <div key={v.titel}>
                <h3 className="text-2xl font-semibold mb-3">{v.titel}</h3>
                <p className="text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </section>

        <LifestyleSection
          title="Gemacht für den Moment."
          text="JB5 macht die Arbeit. Du bleibst im Gespräch."
          alt="JB5 auf einem Terrassentisch in Los Angeles zur goldenen Stunde, Freunde im Gespräch"
          note="Das ist unser Prototyp. Bis zur Auslieferung kann sich das Design noch ändern."
        />

        {/* Vorbestellen */}
        <section id="vorbestellen" className="py-24 bg-card">
          <div className="max-w-xl mx-auto px-6 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">Early Bird</p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">149 €</h2>
            <p className="text-muted-foreground mb-4">Sicher dir dein JB5 aus der ersten Serie zum Vorbestellpreis.</p>
            <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs font-medium"><span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" aria-hidden="true" />First Edition · nur 100 Geräte · Frühpreis, steigt auf 199 €</p>
            <ul className="text-left inline-block space-y-2 mb-10">
              {["JB5 aus der ersten Serie", "Bevorzugter Versand", "1 Jahr Garantie", "Updates bis zur Auslieferung"].map((p) => (
                <li key={p} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />{p}</li>
              ))}
            </ul>
            <div>
              <Button size="lg" asChild>
                <a href={VORBESTELLEN_LINK} target="_blank" rel="noopener noreferrer">Jetzt vorbestellen</a>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">Begrenzte Stückzahl zum Early-Bird-Preis. Nur ab 18.</p>
          </div>
        </section>

        {/* Mehr erfahren */}
        <section className="py-24">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="text-2xl font-semibold mb-8 text-center">Mehr erfahren</h2>
            <div className="divide-y divide-border/60 border-y border-border/60">
              {mehr.map((m) => (
                <details key={m.frage} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                    {m.frage}
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-muted-foreground">
                    {m.antwort}
                    {m.link && (
                      <>
                        {" "}
                        <a href={m.link.href} className="underline hover:text-foreground">{m.link.text}</a>
                      </>
                    )}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
      </main>
      <Footer />
      <BuyBar href={VORBESTELLEN_LINK} label="JB5 vorbestellen · 149 €" note="Nur 100 Geräte. Frühpreis, steigt auf 199 €. Bis zum Produktionsstart erstattbar." pricingId="vorbestellen" />
    </div>
  );
}
