import { AlertTriangle, Flame, LockKeyhole, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader.jsx";

const items = [
  "A fullscreen lion warning screen appears",
  "Focus mode activates instantly",
  "Distractions are blocked",
  "Motivational focus messages appear",
  "Strict productivity enforcement begins"
];

export default function LionMode() {
  return (
    <section className="section-pad relative z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(248,193,74,.12),transparent_36rem)]" aria-hidden="true" />
      <div className="container-soft relative">
        <SectionHeader
          eyebrow="Lion Mode"
          title="A cinematic focus warning when discipline matters."
          description="When users attempt to open blocked websites, Lion Mode interrupts the impulse and turns the moment into a focus reset."
        />
        <div className="mt-12 grid items-center gap-6 lg:grid-cols-[.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass gradient-border relative overflow-hidden rounded-lg p-6"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,122,24,.18),transparent_60%)]" aria-hidden="true" />
            <div className="relative mx-auto grid aspect-square max-w-md place-items-center rounded-full border border-gold/20 bg-black/50 shadow-glow">
              <div className="absolute h-[78%] w-[78%] rounded-full border border-gold/20" />
              <div className="absolute h-[55%] w-[55%] rounded-full border border-ember/20" />
              <ShieldAlert className="h-28 w-28 text-gold drop-shadow-[0_0_30px_rgba(248,193,74,.45)] sm:h-36 sm:w-36" />
              <div className="absolute bottom-12 rounded-full border border-gold/25 bg-black/70 px-4 py-2 text-sm font-black uppercase tracking-[0.25em] text-gold">
                Blocked
              </div>
            </div>
          </motion.div>
          <div className="grid gap-4">
            {items.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="glass rounded-lg p-5"
              >
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-gold/10 text-gold">
                    {index === 0 ? <AlertTriangle /> : index === 1 ? <Flame /> : <LockKeyhole />}
                  </span>
                  <div>
                    <h3 className="text-lg font-black text-white">{item}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/60">
                      The interface uses high-friction behavioral cues to bring attention back to the work session.
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
