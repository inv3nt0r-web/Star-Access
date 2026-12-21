// Euro für Besucher aus DE/AT/CH (Browsersprache Deutsch oder Zeitzone dort), sonst US-Dollar.
// Entscheidung Daniel 16.12.2026: Euro-Preise 1:1.
const EURO_ZONES = ["Europe/Berlin", "Europe/Vienna", "Europe/Zurich", "Europe/Busingen"];

export function isEuroVisitor(): boolean {
  if (typeof window === "undefined") return false;
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  if (langs.some((l) => l?.toLowerCase().startsWith("de"))) return true;
  try {
    return EURO_ZONES.includes(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return false;
  }
}

export const EURO = isEuroVisitor();

export function money(n: number): string {
  return EURO ? `${n} €` : `$${n}`;
}

// Ersetzt "$149" in Texten durch "149 €" für Euro-Besucher.
export function moneyText(text: string): string {
  return EURO ? text.replace(/\$(\d+)/g, "$1 €") : text;
}

export const PAY_LINKS = {
  earlyBird: EURO
    ? "https://checkout.revolut.com/pay/5491f14c-e414-44c5-8909-0b4f0a2c0960"
    : "https://checkout.revolut.com/pay/95b6d37d-97c4-4ffb-8332-063ed8badf2b",
  insider: EURO
    ? "https://checkout.revolut.com/pay/012b7954-ea60-4a61-ace4-cabccc427f2c"
    : "https://checkout.revolut.com/pay/ecfc2d77-d991-4e80-9b35-b3182c078603",
  bundle: EURO
    ? "https://checkout.revolut.com/pay/b3be56aa-5d3f-4fe5-b5e3-759a50bb28f2"
    : "https://checkout.revolut.com/pay/6dc97f1e-4743-4f90-9d25-ddeefb898d6b",
};

// Klickmessung (Vercel Hobby hat keine Custom Events): Kauf-Knöpfe gehen über /go/<key>,
// das zählt als Seitenaufruf und leitet dann zum Revolut-Checkout weiter.
export function toGo(url: string): string {
  const key = (Object.keys(PAY_LINKS) as (keyof typeof PAY_LINKS)[]).find((k) => PAY_LINKS[k] === url);
  return key ? `/go/${key}` : url;
}
