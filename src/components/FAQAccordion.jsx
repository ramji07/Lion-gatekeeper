import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { faqs } from "../data/content.js";
import SectionHeader from "./SectionHeader.jsx";

export default function FAQAccordion({ header = true }) {
  const [active, setActive] = useState(0);

  return (
    <section className="section-pad relative z-10">
      <div className="container-soft">
        {header && (
          <SectionHeader
            eyebrow="FAQ"
            title="Answers for privacy-first focus workflows."
            description="Clear answers about data, blocking, offline use, Lion Mode, and Pomodoro sessions."
          />
        )}
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((faq, index) => (
            <article key={faq.question} className="glass rounded-lg">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                aria-expanded={active === index}
                onClick={() => setActive(active === index ? -1 : index)}
              >
                <span className="font-black text-white">{faq.question}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 text-gold transition ${active === index ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {active === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm leading-7 text-white/60">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
