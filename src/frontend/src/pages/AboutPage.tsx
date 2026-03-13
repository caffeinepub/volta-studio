import { Clock, Leaf, Minus, Scissors } from "lucide-react";
import { motion } from "motion/react";

const VALUES = [
  {
    icon: Scissors,
    title: "Craftsmanship",
    description:
      "Every garment is made in small batches by skilled artisans who take pride in their work. We believe the way something is made is inseparable from what it means.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "Natural fibres, ethical suppliers, and production runs sized to demand — not speculation. We would rather make less and make it right than flood the world with excess.",
  },
  {
    icon: Clock,
    title: "Timelessness",
    description:
      "We design for the long term. No seasonal trends, no disposable aesthetics. A VOLTA piece is meant to be worn for a decade, then passed on.",
  },
  {
    icon: Minus,
    title: "Minimalism",
    description:
      "Restraint is a creative act. We strip away the inessential to reveal what matters: quality fabric, precise fit, honest construction, and nothing more.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.65 },
  }),
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero banner */}
      <section className="border-b border-border py-24 px-6 bg-secondary">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-[10px] tracking-ultra uppercase text-muted-foreground mb-4 font-medium">
            About VOLTA
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-none tracking-tight">
            Made with
            <br />
            <em>conviction.</em>
          </h1>
        </motion.div>
      </section>

      {/* Mission */}
      <section className="max-w-3xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-[10px] tracking-ultra uppercase text-muted-foreground mb-6 font-medium">
            Our Mission
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-8 leading-tight">
            To make clothing that outlasts the moment it was bought.
          </h2>
          <div className="space-y-5 text-muted-foreground text-sm md:text-base leading-relaxed">
            <p>
              VOLTA Studio was founded in 2019 with a simple, stubborn idea:
              that clothing should be worth keeping. Not because you can't
              afford to replace it, but because replacing it would be a loss.
            </p>
            <p>
              We work exclusively with natural materials — linen, wool, silk,
              cotton, leather — sourced from mills and tanneries that share our
              values. Our pieces are designed in our London studio and produced
              in small runs by family-owned workshops across Europe.
            </p>
            <p>
              We don't participate in fashion weeks. We don't do seasonal sales.
              We release new pieces when they're ready — not when the calendar
              demands it.
            </p>
          </div>
        </motion.div>
      </section>

      <div className="border-t border-border" />

      {/* Values */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="text-[10px] tracking-ultra uppercase text-muted-foreground mb-2 font-medium">
            What We Stand For
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Our Values
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-border">
          {VALUES.map((value, i) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="p-8 md:p-10 border-b border-r border-border [&:nth-last-child(1)]:border-b-0 [&:nth-last-child(2)]:border-b-0 even:border-r-0"
              >
                <div className="w-10 h-10 border border-border flex items-center justify-center mb-6">
                  <Icon size={16} className="text-muted-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
