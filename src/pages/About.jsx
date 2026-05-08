import { Brain, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import PageHero from "../components/PageHero.jsx";
import Seo from "../components/Seo.jsx";
import SectionHeader from "../components/SectionHeader.jsx";

const values = [
  ["Mission", "Help people create protected digital environments where attention can stay with the work that matters.", Compass],
  ["Focus Philosophy", "Discipline improves when the default path supports the behavior you already decided to practice.", Brain],
  ["Behavioral Design", "Lion Gatekeeper adds timely friction, clear cues, and visible momentum without collecting personal browsing history.", ShieldCheck],
  ["Why It Exists", "Modern work is noisy. Lion Gatekeeper turns focus into a deliberate system instead of a daily negotiation.", Sparkles]
];

export default function About() {
  return (
    <>
      <Seo
        title="About | Lion Gatekeeper"
        description="Learn the mission, focus philosophy, and behavioral design approach behind Lion Gatekeeper."
        path="/about"
      />
      <PageHero
        eyebrow="About"
        title="Built for people who want their attention back."
        description="Lion Gatekeeper exists to make discipline feel concrete: fewer impulse loops, stronger focus sessions, and a workspace that respects your intention."
      />
      <section className="section-pad relative z-10 pt-0">
        <div className="container-soft">
          <SectionHeader
            eyebrow="Our Approach"
            title="Premium productivity without invasive tracking."
            description="The product philosophy is simple: protect the work session, keep data local where possible, and make distraction feel less automatic."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {values.map(([title, description, Icon], index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="glass gradient-border rounded-lg p-6"
              >
                <Icon className="h-9 w-9 text-gold" />
                <h2 className="mt-5 text-2xl font-black text-white">{title}</h2>
                <p className="mt-4 leading-8 text-white/60">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
