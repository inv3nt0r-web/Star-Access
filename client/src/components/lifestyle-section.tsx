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
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3">{title}</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">{text}</p>
        </div>
        <div className="rounded-2xl overflow-hidden border border-border/50">
          <img
            src={lifestyleImage}
            alt={alt}
            loading="lazy"
            className="w-full aspect-[4/5] sm:aspect-[16/9] object-cover object-[30%_50%] sm:object-center"
          />
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">{note}</p>
      </div>
    </section>
  );
}
