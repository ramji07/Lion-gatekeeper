import { BarChart3, Bell, Clock, Gauge, Lock, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader.jsx";

const screens = [
  ["Focus dashboard", Gauge],
  ["Website blocking popup", Lock],
  ["Lion mode warning screen", ShieldAlert],
  ["Pomodoro timer interface", Clock],
  ["Analytics dashboard", BarChart3],
  ["Focus session tracker", Bell]
];

export default function Screenshots() {
  return (
    <section className="section-pad relative z-10 overflow-hidden">
      <div className="container-soft">
        <SectionHeader
          eyebrow="Interface Mockups"
          title="Premium extension surfaces built for fast focus decisions."
          description="Every screen uses a high-contrast dark interface, gold warning states, and focused information hierarchy."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {screens.map(([label, Icon], index) => (
            <motion.article
              key={label}
              initial={{ opacity: 0, y: 24, rotate: index % 2 ? 1 : -1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.48, delay: index * 0.04 }}
              className="glass gradient-border min-h-72 rounded-lg p-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-black text-white">{label}</h3>
                <Icon className="h-5 w-5 text-gold" />
              </div>
              <div className="mt-5 rounded-lg border border-white/10 bg-black/60 p-4">
                <div className="flex gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gold/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-300/80" />
                </div>
                <div className="mt-6 space-y-3">
                  <div className="h-3 w-2/3 rounded bg-white/10" />
                  <div className="h-3 w-full rounded bg-white/10" />
                  <div className="h-3 w-5/5 rounded bg-white/10" />
                </div>
                <div className="mt-7 grid grid-cols-4 gap-2">
                  {[50, 74, 38, 88].map((height, barIndex) => (
                    <div key={barIndex} className="flex h-20 items-end rounded bg-white/5 p-1">
                      <span className="w-full rounded bg-lion-gradient" style={{ height: `${height}%` }} />
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
