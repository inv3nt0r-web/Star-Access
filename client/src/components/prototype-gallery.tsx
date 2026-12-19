import { motion } from "framer-motion";

export const prototypePhotos = [
  { src: "/images/jb5-real-front.jpg", alt: "JB5 prototype front view with display showing READY and golden light ring" },
  { src: "/images/jb5-real-34-top.jpg", alt: "JB5 prototype from above at an angle, round glass funnel in the lid" },
  { src: "/images/jb5-real-top.jpg", alt: "JB5 prototype lid seen from the top with glass funnel and star pattern" },
  { src: "/images/jb5-real-34-side.jpg", alt: "JB5 prototype three-quarter view with light ring and star-pattern side panel" },
];

type Props = { label: string; heading: string; note: string; id?: string };

export function PrototypeGallery({ label, heading, note, id }: Props) {
  return (
    <section id={id} className="py-20 lg:py-24 bg-background" data-testid="section-prototype-gallery">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium mb-4">{label}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">{heading}</h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-4 items-stretch">
          <motion.img
            src="/images/jb5-side-dark.jpg"
            alt="JB5 side panel with star pattern, golden light ring and glass funnel on a dark background"
            loading="lazy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="w-full h-full max-h-[640px] object-cover rounded-2xl border border-border bg-black"
          />
        <div className="grid grid-cols-2 gap-4">
          {prototypePhotos.map((p, i) => (
            <motion.img
              key={p.src}
              src={p.src}
              alt={p.alt}
              loading="lazy"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="w-full aspect-square object-cover rounded-2xl border border-border bg-[#e9e9e9]"
            />
          ))}
        </div>
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">{note}</p>
      </div>
    </section>
  );
}
