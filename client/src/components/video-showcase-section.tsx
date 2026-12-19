import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
const loadingImage = "/images/jb5-step-load-v3.jpg";
const processImage = "/images/jb5-step-press.jpg";
const resultImage = "/images/jb5-step-done-v2.jpg";

const smoothEase = [0.25, 0.1, 0.25, 1];

const videos = [
  {
    id: "load",
    src: loadingImage,
    alt: "JB5 with the glass lid open while herbs are added",
    step: "01",
    title: "Load",
    description: "Add your flower or herbs, filters and a splash of water. Close the lid.",
  },
  {
    id: "process",
    src: processImage,
    alt: "A finger pressing ROLL on the JB5 display",
    step: "02",
    title: "Press",
    description: "One tap on ROLL. JB5 grinds, mixes and rolls on its own.",
  },
  {
    id: "result",
    src: resultImage,
    alt: "JB5 with a finished slim roll in front",
    step: "03",
    title: "Done",
    description: "Rolled. Ready. Pass it on.",
  },
];

function VideoCard({ video, index }: { video: typeof videos[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: smoothEase }}
    >
      <Card className="overflow-visible bg-card border-border/50">
        <div className="relative group overflow-hidden rounded-t-md">
          <img
            src={video.src}
            alt={video.alt}
            loading="lazy"
            className="w-full aspect-[4/5] object-cover"
            data-testid={`img-jb5-${video.id}`}
          />
          <div className="absolute top-3 left-3">
            <span className="text-xs font-mono text-white/70 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-md">
              STEP {video.step}
            </span>
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-lg font-semibold text-foreground mb-1" data-testid={`text-video-title-${video.id}`}>
            {video.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-video-desc-${video.id}`}>
            {video.description}
          </p>
        </div>
      </Card>
    </motion.div>
  );
}

export function VideoShowcaseSection() {
  return (
    <section
      id="demo"
      className="py-24 lg:py-32 bg-background"
      data-testid="section-video-showcase"
      aria-label="How JB5 works in three steps"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium mb-4" data-testid="text-demo-label">
            How It Rolls
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-5" data-testid="text-demo-heading">
            Load. Press. Pass It On.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-demo-subtitle">
            Your flower, your ratio. JB5 grinds, mixes and rolls. You just hang out.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <VideoCard key={video.id} video={video} index={index} />
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground" data-testid="text-steps-image-note">
          Product visuals based on our real prototype. Production design may differ.
        </p>
      </div>
    </section>
  );
}
