import { ArrowRight, Crosshair, Download, Play, ShieldCheck } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { trustBadges } from "../data/content.js";
import AdSlot from "./AdSlot.jsx";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 96]);

  return (
    <section className="relative z-10 overflow-hidden pb-16 pt-10 sm:pt-14 lg:min-h-[calc(100vh-var(--nav-height))] lg:pb-20">
      <div className="absolute inset-x-0 top-0 h-[40rem] bg-radial-gold opacity-90" aria-hidden="true" />
      <div className="container-soft relative grid items-center gap-12 lg:grid-cols-[1fr_.95fr]">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3 py-2 text-xs font-black uppercase tracking-[0.24em] text-gold"
          >
            <ShieldCheck className="h-4 w-4" />
            Privacy-first focus guard
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.08 }}
            className="mt-7 text-5xl font-black leading-[0.96] tracking-normal text-white sm:text-6xl lg:text-7xl"
          >
            Dominate Distractions Like a <span className="text-gradient">Lion.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.16 }}
            className="mt-7 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl"
          >
            Lion Gatekeeper helps you block distracting websites, activate deep focus mode, and build powerful productivity habits using strict behavioral focus systems.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.24 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link to="/download-extension" className="btn-primary">
              <Download className="h-5 w-5" />
              Install Extension
            </Link>
            <Link to="/features" className="btn-secondary">
              <Play className="h-5 w-5" />
              Start Focus Mode
            </Link>
          </motion.div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {trustBadges.map(({ label, icon: Icon }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.32 + index * 0.05 }}
                className="glass rounded-lg px-3 py-3 text-sm font-bold text-white/80"
              >
                <Icon className="mb-2 h-4 w-4 text-gold" />
                {label}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div style={{ y }} className="relative min-h-[520px]">
          <div className="lion-aura absolute inset-0 rounded-full blur-2xl" aria-hidden="true" />
          <motion.img
            src="/assets/lion-gatekeeper-hero.png"
            alt="Lion Gatekeeper productivity dashboard guarded by a golden lion mascot"
            width="1024"
            height="1024"
            loading="eager"
            decoding="async"
            className="relative mx-auto aspect-square w-full max-w-[610px] object-contain drop-shadow-[0_0_50px_rgba(248,193,74,.18)]"
            initial={{ opacity: 0, scale: 0.94, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
          />
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="glass gradient-border absolute left-0 top-12 w-60 rounded-lg p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-gold">Focus Session</span>
              <Crosshair className="h-5 w-5 text-gold" />
            </div>
            <div className="mt-5 text-4xl font-black text-white">42:18</div>
            <div className="mt-4 h-2 rounded-full bg-white/10">
              <div className="h-full w-[72%] rounded-full bg-lion-gradient" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="glass gradient-border absolute bottom-12 right-0 w-64 rounded-lg p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-gold">Blocked Today</span>
              <ArrowRight className="h-5 w-5 text-gold" />
            </div>
            <div className="mt-5 grid grid-cols-4 gap-2">
              {[78, 46, 92, 61].map((height, index) => (
                <span key={index} className="flex h-24 items-end rounded bg-white/5 p-1">
                  <span className="w-full rounded bg-lion-gradient" style={{ height: `${height}%` }} />
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
      <div className="container-soft relative mt-8">
        <AdSlot label="Header ad placeholder" />
      </div>
    </section>
  );
}
