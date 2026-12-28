#!/usr/bin/env python3
"""Erzeugt statische SEO-Seiten (reines HTML, ohne JS lesbar) unter client/public/<slug>/index.html.
Fakten NUR aus client/public/llms.txt. Keine Gedankenstriche, keine Konkurrenz-Namen.
Aufruf: python3 script/seo_pages.py
"""
from pathlib import Path
import json, html

ROOT = Path(__file__).resolve().parent.parent / "client" / "public"
SITE = "https://www.staracces.com"

CSS = """
*{box-sizing:border-box}body{margin:0;background:#0c0c0e;color:#e8e6e1;font:17px/1.65 -apple-system,BlinkMacSystemFont,Inter,Segoe UI,sans-serif}
a{color:#e9b63c}header,main,footer{max-width:760px;margin:0 auto;padding:24px}
header a.brand{font-weight:700;letter-spacing:.12em;text-decoration:none;color:#e8e6e1}
h1{font-size:2.1rem;line-height:1.2;margin:.4em 0}h2{font-size:1.35rem;margin-top:2em;color:#fff}
img{width:100%;height:auto;border-radius:14px;margin:12px 0}
.cta{display:inline-block;background:#e9b63c;color:#0c0c0e;font-weight:700;padding:14px 26px;border-radius:999px;text-decoration:none;margin:10px 10px 10px 0}
.ghost{display:inline-block;border:1px solid #e9b63c;padding:13px 24px;border-radius:999px;text-decoration:none}
table{width:100%;border-collapse:collapse;margin:16px 0}th,td{border-bottom:1px solid #2a2a2e;padding:10px 8px;text-align:left;vertical-align:top}
th{color:#fff}.small{font-size:.85rem;color:#9a978f}footer{border-top:1px solid #2a2a2e;margin-top:48px}
footer a{margin-right:16px}
"""

def page(slug, lang, title, desc, h1, body, faq, related, cta_href, cta_text, image):
    url = f"{SITE}/{slug}"
    ld = [
        {"@context": "https://schema.org", "@type": "Product", "name": "JB5", "brand": {"@type": "Brand", "name": "STARACCES"},
         "description": desc, "image": f"{SITE}/images/{image}", "url": url,
         "offers": {"@type": "Offer", "price": "149", "priceCurrency": "USD" if lang == "en" else "EUR",
                    "availability": "https://schema.org/PreOrder", "url": url}},
        {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq]},
        {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "STARACCES", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": h1, "item": url}]},
    ]
    faq_html = "".join(f"<h3>{html.escape(q)}</h3><p>{html.escape(a)}</p>" for q, a in faq)
    rel = "".join(f'<a href="/{s}">{html.escape(t)}</a>' for s, t in related)
    home = "/de" if lang == "de" else "/"
    alt = {"en": "/automatic-rolling-machine", "de": "/de/automatische-drehmaschine"}
    hreflang = ""
    if slug in ("automatic-rolling-machine", "de/automatische-drehmaschine"):
        hreflang = (f'<link rel="alternate" hreflang="en" href="{SITE}{alt["en"]}">'
                    f'<link rel="alternate" hreflang="de" href="{SITE}{alt["de"]}">')
    doc = f"""<!DOCTYPE html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title><meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{url}">{hreflang}
<meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{html.escape(desc)}">
<meta property="og:image" content="{SITE}/og-image.jpg"><meta property="og:url" content="{url}"><meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.png">
<style>{CSS}</style>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head><body>
<header><a class="brand" href="{home}">STARACCES · JB5</a></header>
<main>
<h1>{html.escape(h1)}</h1>
{body}
<p><a class="cta" href="{cta_href}">{cta_text}</a><a class="ghost" href="{home}">{'Zur Startseite' if lang=='de' else 'See the full story'}</a></p>
<h2>{'Häufige Fragen' if lang=='de' else 'FAQ'}</h2>
{faq_html}
<h2>{'Mehr' if lang=='de' else 'More'}</h2><p>{rel}</p>
</main>
<footer><p class="small">STARACCES UG (haftungsbeschränkt), Berlin. {'Nur für Erwachsene ab 21.' if lang=='de' else 'For adults 21+.'}
<a href="/imprint">Imprint</a><a href="/privacy">Privacy</a><a href="mailto:info@staracces.com">info@staracces.com</a></p></footer>
</body></html>
"""
    out = ROOT / slug / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(doc, encoding="utf-8")
    return url


VIDEO_EN = '<p><a href="https://youtu.be/qPb8SJmKeG8">Watch the JB5 film on YouTube</a></p>'
VIDEO_DE = '<p><a href="https://youtu.be/5UrszMuq8Zs">Den JB5 Film auf YouTube ansehen</a></p>'

PAGES = []

PAGES.append(dict(
    slug="automatic-rolling-machine", lang="en", image="jb5-real-34-side.jpg",
    title="Automatic Rolling Machine: JB5 grinds, mixes and rolls | STARACCES",
    desc="JB5 is a fully automatic rolling machine. It grinds, mixes and rolls in one closed device with regular papers and filters. Early bird pre-order $149.",
    h1="The fully automatic rolling machine",
    body="""<img src="/images/jb5-real-34-side.jpg" alt="JB5 automatic rolling machine, real prototype" loading="eager">
<p><strong>JB5 by STARACCES</strong> is a fully automatic rolling machine. You add your blend, press one button, and JB5 grinds, mixes and rolls inside one closed device. No hand rolling, no separate grinder, no mess on the table.</p>
<h2>What makes a rolling machine "automatic"?</h2>
<p>Most rolling machines are manual: you fill them, turn a crank or pull a belt, and still do the grinding and filling yourself. Electric filling machines push material into a tube, but you still prepare everything by hand. A fully automatic machine takes over every step. That is what JB5 does: grind, mix and roll, one button, start to finish.</p>
<h2>Regular papers, regular filters</h2>
<p>JB5 uses the papers and filters you already buy. There are no proprietary capsules or special consumables, so the running cost stays where it is today.</p>
<h2>Where JB5 stands today</h2>
<p>JB5 is designed in Berlin and made for the US market, with launch in Los Angeles. The real prototype is in final assembly; the production design may differ. The first production batch is planned for 2027.</p>
""" + VIDEO_EN + """
<h2>Early bird pre-order</h2>
<p>The early bird price is <strong>$149</strong>. You can pay by card, Apple Pay, Google Pay or bank transfer through a Revolut checkout. Your pre-order is refundable until production starts.</p>""",
    faq=[("Is JB5 really fully automatic?", "Yes, that's what JB5 is built for: it grinds, mixes and rolls in one closed device after you press one button. On today's prototype, we're still finishing the last step, the automatic push out."),
         ("Do I need special papers or filters?", "No. JB5 works with regular papers and regular filters."),
         ("How much does JB5 cost?", "The early bird pre-order price is $149. It is refundable until production starts."),
         ("When will JB5 ship?", "The first production batch is planned for 2027. The real prototype is in final assembly.")],
    related=[("rolling-machine-types", "Manual vs electric vs automatic"), ("retail", "For stores and dispensaries"), ("de/automatische-drehmaschine", "Deutsch")],
    cta_href="/go/earlyBird", cta_text="Pre-order for $149",
))

PAGES.append(dict(
    slug="rolling-machine-types", lang="en", image="jb5-step-press.jpg",
    title="Manual vs Electric vs Automatic Rolling Machine: which one fits you?",
    desc="A clear comparison of manual, electric and fully automatic rolling machines: what each does, how much work is left for you, and who each type is for.",
    h1="Manual, electric or automatic rolling machine?",
    body="""<p>Not every rolling machine saves the same amount of work. Here is what each type actually does, so you can pick the right one.</p>
<table><tr><th></th><th>Manual roller</th><th>Electric filler</th><th>Fully automatic (JB5)</th></tr>
<tr><td>Grinding</td><td>by hand, separate grinder</td><td>by hand, separate grinder</td><td>built in</td></tr>
<tr><td>Mixing</td><td>by hand</td><td>by hand</td><td>built in</td></tr>
<tr><td>Rolling or filling</td><td>crank or belt by hand</td><td>motor fills a tube</td><td>built in, one button</td></tr>
<tr><td>Papers and filters</td><td>regular</td><td>often special tubes</td><td>regular papers and filters</td></tr>
<tr><td>Best for</td><td>occasional use, low budget</td><td>people who use pre-made tubes</td><td>people who want it done for them</td></tr></table>
<h2>Manual rolling machines</h2><p>Cheap and simple. You still grind, fill and roll yourself, and results depend on practice.</p>
<h2>Electric filling machines</h2><p>A motor pushes material into a pre-made tube. It is faster than by hand, but preparation is still your job and you are tied to the tube format.</p>
<h2>Fully automatic rolling machines</h2>
<p>An automatic machine does the full job. <a href="/automatic-rolling-machine">JB5</a> grinds, mixes and rolls in one closed device with regular papers and filters. It is made for people who want consistent results without the hand work.</p>
<img src="/images/jb5-step-press.jpg" alt="Pressing the one button on JB5" loading="lazy">""",
    faq=[("What is the difference between an electric and an automatic rolling machine?", "An electric filler only fills a tube with a motor. A fully automatic machine like JB5 also grinds and mixes, so you do not prepare anything by hand."),
         ("Which rolling machine is easiest to use?", "A fully automatic machine, because it handles every step after one button press."),
         ("Can I use my normal papers?", "With JB5, yes. It uses regular papers and regular filters.")],
    related=[("automatic-rolling-machine", "JB5 automatic rolling machine"), ("retail", "For stores and dispensaries")],
    cta_href="/automatic-rolling-machine", cta_text="See JB5",
))

PAGES.append(dict(
    slug="retail", lang="en", image="jb5-lifestyle-la.jpg",
    title="JB5 for Smoke Shops and Dispensaries: Founding Retail Partner | STARACCES",
    desc="Carry JB5, the first fully automatic rolling machine, in your California smoke shop or dispensary. Founding Retail Partner program, launch in Los Angeles.",
    h1="JB5 for smoke shops and dispensaries",
    body="""<img src="/images/jb5-lifestyle-la.jpg" alt="JB5 in Los Angeles" loading="eager">
<p>JB5 launches in <strong>Los Angeles</strong>. We are looking for a small group of California stores and dispensaries to become <strong>Founding Retail Partners</strong>.</p>
<h2>Why JB5 on your counter</h2>
<p>JB5 is the first fully automatic rolling machine: grind, mix and roll in one closed device, one button. It uses regular papers and filters, so it also sells the papers and filters you already stock.</p>
<h2>What Founding Retail Partners get</h2>
<p>Early access to the first production batch planned for 2027, partner pricing, and a direct line to the founder. Terms depend on volume, so we talk them through with each store personally.</p>
<h2>Talk to us</h2>
<p>Write to <a href="mailto:info@staracces.com?subject=Founding%20Retail%20Partner">info@staracces.com</a> with your store name and city. Daniel Seyffarth, founder, answers personally.</p>""" + VIDEO_EN,
    faq=[("Where does JB5 launch?", "In Los Angeles, California."),
         ("Can any store apply?", "Yes. Smoke shops, head shops and dispensaries in California can apply as Founding Retail Partners."),
         ("Do customers need special consumables?", "No. JB5 uses regular papers and regular filters.")],
    related=[("automatic-rolling-machine", "JB5 automatic rolling machine"), ("rolling-machine-types", "Manual vs electric vs automatic")],
    cta_href="mailto:info@staracces.com?subject=Founding%20Retail%20Partner", cta_text="Become a partner",
))

PAGES.append(dict(
    slug="de/automatische-drehmaschine", lang="de", image="jb5-real-front.jpg",
    title="Automatische Drehmaschine JB5: mahlt, mischt und dreht | STARACCES",
    desc="JB5 ist die erste vollautomatische Drehmaschine aus Berlin. Mahlen, mischen und drehen in einem Gerät, mit normalen Papers und Filtern. Vorbestellung 149 €.",
    h1="Die vollautomatische Drehmaschine aus Berlin",
    body="""<img src="/images/jb5-real-front.jpg" alt="JB5 vollautomatische Drehmaschine, echter Prototyp" loading="eager">
<p><strong>JB5 von STARACCES</strong> ist eine vollautomatische Drehmaschine. Mischung rein, ein Knopf, und JB5 mahlt, mischt und dreht in einem geschlossenen Gerät. Kein Grinder, kein Krümeln, kein Üben.</p>
<h2>Was heißt vollautomatisch?</h2>
<p>Normale Drehmaschinen und Stopfmaschinen nehmen dir nur einen Teil ab. Mahlen und Füllen machst du weiter selbst. JB5 übernimmt jeden Schritt: mahlen, mischen, drehen.</p>
<h2>Normale Papers, normale Filter</h2>
<p>Keine teuren Spezial-Kapseln. JB5 nimmt die Papers und Filter, die du sowieso kaufst.</p>
<h2>Stand heute</h2>
<p>Entwickelt in Berlin, Marktstart in Los Angeles. Der echte Prototyp ist in der Endmontage, das Seriendesign kann abweichen. Die erste Produktionscharge ist für 2027 geplant.</p>
""" + VIDEO_DE + """
<h2>Vorbestellen</h2>
<p>Early-Bird-Preis <strong>149 €</strong>, zahlbar per Karte, Apple Pay, Google Pay oder Überweisung über Revolut. Bis zum Produktionsstart erstattbar.</p>""",
    faq=[("Ist JB5 wirklich vollautomatisch?", "Ja. JB5 mahlt, mischt und dreht in einem geschlossenen Gerät auf Knopfdruck."),
         ("Brauche ich spezielle Papers?", "Nein. JB5 funktioniert mit normalen Papers und normalen Filtern."),
         ("Was kostet JB5?", "Der Early-Bird-Preis ist 149 €. Bis zum Produktionsstart erstattbar."),
         ("Wann wird geliefert?", "Die erste Produktionscharge ist für 2027 geplant.")],
    related=[("automatic-rolling-machine", "English"), ("de", "Deutsche Startseite")],
    cta_href="/go/earlyBirdDe", cta_text="Für 149 € vorbestellen",
))

PAGES.append(dict(
    slug="pre-roll-machine-for-home", lang="en", image="jb5-step-load-v3.jpg",
    title="Pre-Roll Machine for Home: one button, regular papers | JB5 by STARACCES",
    desc="Looking for a pre-roll machine for home use? JB5 grinds, mixes and rolls in one small closed device, with regular papers and filters. Early bird $149.",
    h1="A pre-roll machine for your home",
    body="""<img src="/images/jb5-step-load-v3.jpg" alt="Filling JB5 at home" loading="eager">
<p>Pre-roll machines used to be big, loud and made for production floors. <strong>JB5</strong> brings the idea home: a compact, fully automatic machine that grinds, mixes and rolls in one closed device. Add your blend, press once, done.</p>
<h2>Why a home pre-roll machine</h2>
<p>Rolling by hand takes practice, time and a clean table. Results change every time. With a machine at home you get the same roll for every session with friends, and nobody has to be the one who rolls.</p>
<h2>What to look for</h2>
<p><strong>Steps it takes over:</strong> many devices only fill a pre-made cone, so you still grind and prepare by hand. JB5 does grinding, mixing and rolling.<br>
<strong>Consumables:</strong> some machines need special cones or capsules. JB5 uses regular papers and regular filters.<br>
<strong>Size and mess:</strong> JB5 works in one closed device, so the table stays clean.</p>
<h2>Where JB5 stands</h2>
<p>Designed in Berlin, launching in Los Angeles. The real prototype is in final assembly; the production design may differ. The first production batch is planned for 2027.</p>""" + VIDEO_EN + """
<h2>Early bird pre-order</h2>
<p><strong>$149</strong>, refundable until production starts. Card, Apple Pay, Google Pay or bank transfer through a Revolut checkout.</p>""",
    faq=[("Is there a pre-roll machine for home use?", "Yes. JB5 is a compact, fully automatic machine for home that grinds, mixes and rolls after one button press."),
         ("Do I need pre-made cones?", "No. JB5 rolls with regular papers and regular filters."),
         ("How much does JB5 cost?", "The early bird pre-order price is $149, refundable until production starts."),
         ("Who is JB5 for?", "Adults 21+ who want consistent rolls at home without doing it by hand.")],
    related=[("automatic-rolling-machine", "JB5 automatic rolling machine"), ("electric-rolling-machine", "Electric rolling machines explained"), ("rolling-machine-types", "Manual vs electric vs automatic")],
    cta_href="/go/earlyBird", cta_text="Pre-order for $149",
))

PAGES.append(dict(
    slug="electric-rolling-machine", lang="en", image="jb5-real-34-top.jpg",
    title="Electric Rolling Machine: what it does and what JB5 does more | STARACCES",
    desc="Electric rolling machines fill a tube with a motor. JB5 goes further: it grinds, mixes and rolls automatically with regular papers and filters. Pre-order $149.",
    h1="Electric rolling machine or fully automatic?",
    body="""<img src="/images/jb5-real-34-top.jpg" alt="JB5 real prototype from above" loading="eager">
<p>If you search for an electric rolling machine, you probably want less hand work. Good idea. But "electric" can mean very different things.</p>
<h2>What a typical electric rolling machine does</h2>
<p>Most electric machines are fillers. A small motor pushes prepared material into a pre-made tube or cone. Grinding, mixing and filling the hopper are still your job, and you are tied to the tube format the machine accepts.</p>
<h2>What a fully automatic machine does</h2>
<p><a href="/automatic-rolling-machine">JB5</a> is electric too, but it takes over every step: it grinds, mixes and rolls in one closed device after one button press. It uses regular papers and regular filters, no special tubes.</p>
<table><tr><th></th><th>Electric filler</th><th>JB5</th></tr>
<tr><td>Grinding</td><td>you, separate grinder</td><td>built in</td></tr>
<tr><td>Mixing</td><td>you</td><td>built in</td></tr>
<tr><td>Rolling</td><td>fills a pre-made tube</td><td>rolls with regular papers</td></tr>
<tr><td>Buttons</td><td>usually several steps</td><td>one button</td></tr></table>""" + VIDEO_EN,
    faq=[("Is JB5 an electric rolling machine?", "Yes, and more: it is fully automatic. It grinds, mixes and rolls in one closed device."),
         ("Do electric rolling machines need special tubes?", "Many fillers do. JB5 uses regular papers and regular filters."),
         ("When can I get JB5?", "The first production batch is planned for 2027. Early bird pre-order is $149, refundable until production starts.")],
    related=[("automatic-rolling-machine", "JB5 automatic rolling machine"), ("pre-roll-machine-for-home", "Pre-roll machine for home"), ("rolling-machine-types", "Manual vs electric vs automatic")],
    cta_href="/go/earlyBird", cta_text="Pre-order for $149",
))

PAGES.append(dict(
    slug="de/elektrische-drehmaschine", lang="de", image="jb5-real-34-side.jpg",
    title="Elektrische Drehmaschine oder vollautomatisch? JB5 | STARACCES",
    desc="Elektrische Drehmaschinen stopfen meist nur Hülsen. JB5 mahlt, mischt und dreht vollautomatisch mit normalen Papers und Filtern. Vorbestellung 149 €.",
    h1="Elektrische Drehmaschine: was sie kann und was JB5 mehr kann",
    body="""<img src="/images/jb5-real-34-side.jpg" alt="JB5 echter Prototyp" loading="eager">
<p>Wer eine elektrische Drehmaschine sucht, will weniger Handarbeit. Aber elektrisch heißt meistens nur: Ein Motor stopft vorbereitetes Material in eine fertige Hülse.</p>
<h2>Elektrische Stopfmaschine</h2>
<p>Mahlen, mischen und einfüllen machst du weiter selbst. Und du brauchst die passenden Hülsen.</p>
<h2>Vollautomatisch: JB5</h2>
<p><a href="/de/automatische-drehmaschine">JB5</a> übernimmt jeden Schritt: mahlen, mischen, drehen in einem geschlossenen Gerät, ein Knopf. Mit normalen Papers und normalen Filtern.</p>
<table><tr><th></th><th>Elektrische Stopfmaschine</th><th>JB5</th></tr>
<tr><td>Mahlen</td><td>du, extra Grinder</td><td>eingebaut</td></tr>
<tr><td>Mischen</td><td>du</td><td>eingebaut</td></tr>
<tr><td>Drehen</td><td>stopft fertige Hülse</td><td>dreht mit normalen Papers</td></tr></table>""" + VIDEO_DE + """
<h2>Vorbestellen</h2>
<p>Early-Bird-Preis <strong>149 €</strong>, bis zum Produktionsstart erstattbar. Erste Produktionscharge für 2027 geplant.</p>""",
    faq=[("Ist JB5 eine elektrische Drehmaschine?", "Ja, und vollautomatisch: JB5 mahlt, mischt und dreht in einem Gerät auf Knopfdruck."),
         ("Brauche ich Hülsen?", "Nein. JB5 nimmt normale Papers und normale Filter."),
         ("Was kostet JB5?", "Der Early-Bird-Preis ist 149 €, bis zum Produktionsstart erstattbar.")],
    related=[("de/automatische-drehmaschine", "Die vollautomatische Drehmaschine"), ("de", "Deutsche Startseite"), ("electric-rolling-machine", "English")],
    cta_href="/go/earlyBirdDe", cta_text="Für 149 € vorbestellen",
))

PAGES.append(dict(
    slug="what-is-a-rolling-machine", lang="en", image="jb5-real-front.jpg",
    title="What Is a Rolling Machine? How It Works, Types and Tips | STARACCES",
    desc="A rolling machine turns loose blend, a paper and a filter into an even roll. How it works, which types exist and what to look for before you buy.",
    h1="What is a rolling machine?",
    body="""<p><strong>A rolling machine is a device that turns loose blend, a paper and a filter into an even roll, so you do not have to roll by hand.</strong> Some are small and manual, some use a motor, and some take over the preparation too.</p>
<p><a class="cta" href="/go/earlyBird">Pre-order JB5 for $149</a></p>
<img src="/images/jb5-real-front.jpg" alt="JB5 rolling machine by STARACCES, real prototype" loading="eager">
<h2>How does a rolling machine work?</h2>
<ol><li><strong>Prepare:</strong> the blend is ground so it packs evenly.</li>
<li><strong>Load:</strong> blend, paper and filter go into the machine.</li>
<li><strong>Roll:</strong> the machine shapes the blend and wraps the paper around it.</li>
<li><strong>Take it out:</strong> your roll is ready.</li></ol>
<p>On most machines you do the first two steps yourself. The difference between the types is how much of the work is left for you.</p>
<h2>Which types are there?</h2>
<p><strong>Manual rollers</strong> are small and cheap. You grind, fill and turn them by hand. <strong>Electric fillers</strong> use a motor to push blend into a ready-made tube. <strong>Automatic rolling machines</strong> also take over grinding and mixing. Here is the full <a href="/rolling-machine-types">comparison of manual, electric and automatic machines</a>.</p>
<h2>Rolling or stuffing: what is the difference?</h2>
<p>A filler stuffs a tube that is already glued. A rolling machine wraps a flat paper around the blend, the way you would by hand. If you like your regular papers, look for a machine that really rolls.</p>
<h2>What to look for before you buy</h2>
<ul><li>Does it use regular papers and filters, or only special tubes?</li>
<li>Do you still need a separate grinder?</li>
<li>How many steps are left for you?</li>
<li>Can you see the real device working?</li></ul>
<h2>Where JB5 fits in</h2>
<p><a href="/automatic-rolling-machine">JB5 by STARACCES</a> is built to grind, mix and roll in one closed device, with regular papers and regular filters. It is a real prototype today, and we are still finishing the last step, the automatic push out. The first production batch is planned for 2027. The early bird price is $149, refundable until production starts.</p>
""" + VIDEO_EN,
    faq=[("What does a rolling machine do?", "It turns loose blend, a paper and a filter into an even roll, so you do not have to roll by hand."),
         ("Is a rolling machine easier than rolling by hand?", "For most beginners, yes. The machine does the shaping, which is the part that takes the most practice."),
         ("Do rolling machines work with regular papers?", "Many do, but electric fillers often need ready-made tubes. JB5 is built for regular papers and regular filters."),
         ("How much does JB5 cost?", "The early bird pre-order price is $149. It is refundable until production starts.")],
    related=[("rolling-machine-types", "Manual vs electric vs automatic"), ("automatic-rolling-machine", "JB5 automatic rolling machine"), ("electric-rolling-machine", "Electric rolling machine"), ("pre-roll-machine-for-home", "Pre-roll machine for home")],
    cta_href="/go/earlyBird", cta_text="Pre-order for $149",
))

# interne Links von den alten Seiten auf die neuen
for p in PAGES:
    if p["slug"] in ("automatic-rolling-machine", "rolling-machine-types"):
        p["related"] = p["related"] + [("pre-roll-machine-for-home", "Pre-roll machine for home"), ("electric-rolling-machine", "Electric rolling machine"), ("what-is-a-rolling-machine", "What is a rolling machine?")]
    if p["slug"] == "de/automatische-drehmaschine":
        p["related"] = p["related"] + [("de/elektrische-drehmaschine", "Elektrische Drehmaschine")]

if __name__ == "__main__":
    for p in PAGES:
        print(page(**p))
