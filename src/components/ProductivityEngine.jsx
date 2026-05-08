import { motion } from "framer-motion";
import { engineItems } from "../data/content.js";
import SectionHeader from "./SectionHeader.jsx";

export default function ProductivityEngine() {
  return (
    <section className="section-pad relative z-10">
      <div className="container-soft grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <SectionHeader
          align="left"
          eyebrow="Productivity Engine"
          title="A focus system designed around cycles, breaks, and reinforcement."
          description="The built-in productivity engine makes distraction blocking part of a complete workflow: timed sessions, scheduled recovery, habit cues, and measurable progress."
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass gradient-border rounded-lg p-5"
        >
          <div className="grid gap-4 sm:grid-cols-[.9fr_1.1fr]">
            <div className="rounded-lg border border-gold/20 bg-black/50 p-5 text-center">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-gold">Pomodoro</p>
              <div className="mx-auto mt-6 grid h-48 w-48 place-items-center rounded-full border-[10px] border-gold/20 bg-black shadow-glow">
                <span className="text-5xl font-black text-white">25:00</span>
              </div>
              <p className="mt-5 text-sm text-white/60">Focus cycle ready</p>
            </div>
            <div className="grid gap-3">
              {engineItems.map(({ label, icon: Icon }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-4"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-gold/10 text-gold">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-bold text-white/80">{label}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="mt-5 grid grid-cols-7 gap-2">
            {[34, 52, 48, 76, 66, 88, 72].map((height, index) => (
              <div key={index} className="flex h-32 items-end rounded bg-white/5 p-1">
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${height}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.04 }}
                  className="w-full rounded bg-lion-gradient"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
