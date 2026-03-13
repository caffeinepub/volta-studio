import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const COLLECTIONS = [
  {
    label: "Tops",
    description: "Precisely cut silhouettes for every occasion.",
    image: "/assets/generated/product-tshirt.dim_600x700.jpg",
    category: "Tops",
    ocid: "home.tops.card",
  },
  {
    label: "Bottoms",
    description: "Tailored forms in natural fabrics.",
    image: "/assets/generated/product-trousers.dim_600x700.jpg",
    category: "Bottoms",
    ocid: "home.bottoms.card",
  },
  {
    label: "Outerwear",
    description: "Structured pieces built to endure.",
    image: "/assets/generated/product-overcoat.dim_600x700.jpg",
    category: "Outerwear",
    ocid: "home.outerwear.card",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7 },
  }),
};

export default function HomePage() {
  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative min-h-[90vh] grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        {/* Text side */}
        <div className="relative z-10 flex flex-col justify-end px-8 md:px-16 pb-14 pt-24 md:pt-0 bg-background order-2 md:order-1">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-[10px] tracking-ultra uppercase text-muted-foreground mb-6 font-medium"
          >
            SS 2026 Collection
          </motion.p>
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-display text-[clamp(3rem,7vw,7rem)] font-bold leading-none tracking-tight mb-8 text-foreground"
          >
            Dress
            <br />
            <em className="not-italic" style={{ color: "oklch(0.75 0.06 65)" }}>
              with
            </em>
            <br />
            Intent.
          </motion.h1>
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-sm md:text-base text-muted-foreground max-w-sm leading-relaxed mb-10"
          >
            Slow fashion built on craft, restraint, and the conviction that less
            — chosen carefully — is always more.
          </motion.p>
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <Button
              asChild
              size="lg"
              className="group w-fit text-[11px] tracking-widest uppercase px-8 py-6 h-auto"
              data-ocid="home.shop.primary_button"
            >
              <Link to="/shop" search={{ category: "All" }}>
                Shop Now
                <ArrowRight
                  size={14}
                  className="ml-2 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Image side */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1 }}
          className="relative order-1 md:order-2 min-h-[55vw] md:min-h-0"
        >
          <img
            src="/assets/generated/hero-main.dim_1200x700.jpg"
            alt="VOLTA SS 2026 collection"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/5 mix-blend-multiply" />
        </motion.div>
      </section>

      {/* ── Featured Collections ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-[10px] tracking-ultra uppercase text-muted-foreground mb-2 font-medium">
              Collections
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Shop the Edit
            </h2>
          </div>
          <Link
            to="/shop"
            search={{ category: "All" }}
            className="hidden md:flex items-center gap-1.5 text-[11px] tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="home.shop.link"
          >
            View All <ArrowRight size={12} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {COLLECTIONS.map((col, i) => (
            <motion.div
              key={col.category}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Link
                to="/shop"
                search={{ category: col.category }}
                data-ocid={col.ocid}
                className="group block relative overflow-hidden bg-secondary"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.label}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/60 to-transparent">
                  <p className="text-[10px] tracking-widest uppercase text-background/70 font-medium mb-1">
                    Collection
                  </p>
                  <h3 className="font-display text-2xl font-bold text-background">
                    {col.label}
                  </h3>
                  <p className="text-xs text-background/75 mt-1">
                    {col.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Brand Story ── */}
      <section className="border-t border-b border-border py-24 px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-[10px] tracking-ultra uppercase text-muted-foreground mb-6 font-medium">
            Our Philosophy
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight mb-8">
            Against the noise.
            <br />
            <em>For the considered.</em>
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            VOLTA was born from a rejection of fast fashion's relentless churn.
            We make clothing for people who move through the world with
            intention — who reach for the same coat year after year, not because
            it's all they have, but because nothing else compares.
          </p>
          <div className="mt-10">
            <Link
              to="/about"
              className="text-[11px] tracking-widest uppercase underline underline-offset-4 hover:text-muted-foreground transition-colors"
              data-ocid="home.about.link"
            >
              Read Our Story
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
