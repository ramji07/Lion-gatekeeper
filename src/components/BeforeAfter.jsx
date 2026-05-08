import { CheckCircle2, CircleX, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader.jsx";

const before = ["Endless scrolling", "Constant distractions", "Poor productivity", "Wasted time", "Lack of focus"];
const after = ["Deep work", "Structured workflow", "Better discipline", "Productive routines", "Time control"];

export default function BeforeAfter() {
  return (
    <section className="section-pad relative z-10">
      <div className="container-soft">
        <SectionHeader
          eyebrow="Transformation"
          title="Turn scattered attention into controlled output."
          description="Lion Gatekeeper is built for the moment when intention needs structure, friction, and visible progress."
        />
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <CompareCard title="Before" items={before} icon={CircleX} tone="red" />
          <CompareCard title="After" items={after} icon={CheckCircle2} tone="gold" />
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {["Time saved", "Focus consistency", "Session completion"].map((label, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-lg p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-black text-white">{label}</span>
                <TrendingUp className="h-5 w-5 text-teal-300" />
              </div>
              <div className="mt-5 h-3 rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${72 + index * 7}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.1 }}
                  className="h-full rounded-full bg-lion-gradient"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompareCard({ title, items, icon: Icon, tone }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass gradient-border rounded-lg p-6"
    >
      <div className="flex items-center gap-3">
        <span className={`grid h-11 w-11 place-items-center rounded-lg ${tone === "gold" ? "bg-gold/10 text-gold" : "bg-red-500/10 text-red-300"}`}>
          <Icon className="h-6 w-6" />
        </span>
        <h3 className="text-2xl font-black text-white">{title}</h3>
      </div>
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-center justify-between rounded-lg bg-white/5 px-4 py-3 text-white/70">
            <span>{item}</span>
            <span className={`h-2 w-2 rounded-full ${tone === "gold" ? "bg-gold" : "bg-red-300"}`} />
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
