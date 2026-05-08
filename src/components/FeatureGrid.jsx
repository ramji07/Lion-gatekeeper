import { motion } from "framer-motion";
import { features } from "../data/content.js";
import SectionHeader from "./SectionHeader.jsx";

export default function FeatureGrid({ header = true }) {
  return (
    <section className="section-pad relative z-10">
      <div className="container-soft">
        {header && (
          <SectionHeader
            eyebrow="Focus Arsenal"
            title="Everything you need to block distraction and protect deep work."
            description="Lion Gatekeeper combines blocking, sessions, scheduling, Pomodoro rhythms, and strict mode into one disciplined productivity layer."
          />
        )}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {features.map(({ title, description, icon: Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (index % 5) * 0.04 }}
              whileHover={{ y: -6 }}
              className="glass gradient-border group rounded-lg p-5 transition hover:shadow-ember"
            >
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-black">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-black text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/60">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
