const lifestyleImage = "/images/jb5-lifestyle-la.jpg";

type Props = {
  title: string;
  text: string;
  alt: string;
  note: string;
};

export function LifestyleSection({ title, text, alt, note }: Props) {
  return (
    <section className="py-24" data-testid="section-lifestyle">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative rounded-2xl overflow-hidden border border-border/50">
          <img
            src={lifestyleImage}
            alt={alt}
            loading="lazy"
            className="w-full aspect-[4/5] sm:aspect-[16/9] object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 sm:p-10">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-3">{title}</h2>
            <p className="text-base sm:text-lg text-white/80 max-w-xl">{text}</p>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">{note}</p>
      </div>
    </section>
  );
}
