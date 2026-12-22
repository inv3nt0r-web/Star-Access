import { mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import type { Plugin } from "vite";

const SITE = "https://www.staracces.com";

// Eigene HTML-Datei je Unterseite, damit Google im Quelltext den richtigen
// canonical, Titel und die richtige Beschreibung sieht (nicht die der Startseite).
const ROUTES = [
  {
    path: "de",
    lang: "de",
    title: "JB5: Die erste vollautomatische Drehmaschine | STARACCES",
    desc: "JB5 ist die erste vollautomatische Drehmaschine: befüllen, Knopf drücken, fertig. Zerkleinert, mischt und dreht Kräuter und Tabakersatz. Jetzt vorbestellen ab 149 €.",
  },
  {
    path: "about",
    lang: "en",
    title: "About STARACCES: the story behind JB5",
    desc: "STARACCES is a hardware startup from Berlin, founded by Daniel Seyffarth. Read how JB5, the fully automatic rolling machine, came to life.",
  },
  {
    path: "contact",
    lang: "en",
    title: "Contact STARACCES | JB5 rolling machine",
    desc: "Questions about JB5, pre-orders or retail partnerships? Contact the STARACCES team in Berlin.",
  },
  { path: "imprint", lang: "en", title: "Imprint | STARACCES", desc: "Imprint of STARACCES UG (haftungsbeschränkt), Berlin." },
  { path: "privacy", lang: "en", title: "Privacy Policy | STARACCES", desc: "Privacy policy of STARACCES UG (haftungsbeschränkt), Berlin." },
];

function swap(html: string, re: RegExp, to: string) {
  if (!re.test(html)) throw new Error(`static_routes: nicht gefunden: ${re}`);
  return html.replace(re, () => to);
}

export function staticRoutes(outDir: string): Plugin {
  return {
    name: "static-routes",
    apply: "build",
    closeBundle() {
      const base = readFileSync(path.join(outDir, "index.html"), "utf-8");
      for (const r of ROUTES) {
        const url = `${SITE}/${r.path}`;
        let h = base;
        h = swap(h, /<html lang="en">/, `<html lang="${r.lang}">`);
        h = swap(h, /<title>[^<]*<\/title>/, `<title>${r.title}</title>`);
        h = swap(h, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${r.desc}"`);
        h = swap(h, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`);
        h = swap(h, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`);
        for (const p of ['property="og', 'name="twitter']) {
          h = swap(h, new RegExp(`<meta ${p}:title" content="[^"]*"`), `<meta ${p}:title" content="${r.title}"`);
          h = swap(h, new RegExp(`<meta ${p}:description" content="[^"]*"`), `<meta ${p}:description" content="${r.desc}"`);
        }
        // FAQ gehört nur zur Startseite, hreflang nur zum Paar / und /de
        h = swap(h, /<script type="application\/ld\+json">\{"@context": "https:\/\/schema\.org", "@type": "FAQPage"[\s\S]*?<\/script>/, "");
        if (r.path !== "de") h = h.replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>/g, "");
        h = swap(h, /<noscript>[\s\S]*?<\/noscript>/, `<noscript><h1>${r.title}</h1><p>${r.desc}</p></noscript>`);
        mkdirSync(path.join(outDir, r.path), { recursive: true });
        writeFileSync(path.join(outDir, r.path, "index.html"), h);
      }
    },
  };
}
