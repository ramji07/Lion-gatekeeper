import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, description, align = "center" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={align === "left" ? "max-w-2xl" : "mx-auto max-w-3xl text-center"}
    >
      {eyebrow && <p className="text-sm font-black uppercase tracking-[0.28em] text-gold/80">{eyebrow}</p>}
      <h2 className="mt-4 text-3xl font-black tracking-normal text-white sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className="mt-5 text-base leading-8 text-white/60 sm:text-lg">{description}</p>}
    </motion.div>
  );
}
