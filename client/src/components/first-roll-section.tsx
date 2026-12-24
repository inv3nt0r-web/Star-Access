export function FirstRollSection() {
  return (
    <section id="first-roll" className="bg-background py-20" data-testid="section-first-roll">
      <div className="mx-auto max-w-6xl px-6 grid gap-10 lg:grid-cols-2 items-center">
        <video
          src="/videos/jb5-first-roll.mp4"
          poster="/videos/jb5-first-roll.jpg"
          aria-label="JB5 prototype: pressing MIX, pressing ROLL, and the finished roll at the front"
          className="mx-auto w-full max-w-[340px] aspect-[9/16] rounded-2xl object-cover shadow-2xl"
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
        />
        <div className="text-center lg:text-left">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium mb-4">It came out</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-5">
            Rolled like by hand.
            <br />
            Not stuffed.
          </h2>
          <p className="text-base text-muted-foreground max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
            Press MIX. Press ROLL. Regular papers, regular filters.
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
            data-testid="link-first-roll-preorder"
          >
            Get on the First Batch
          </a>
          <p className="mt-6 text-xs text-muted-foreground/70 max-w-md mx-auto lg:mx-0">
            Real prototype, scenes shortened, panel gaps retouched. Auto push out still in the works. City background made with AI.
          </p>
        </div>
      </div>
    </section>
  );
}
