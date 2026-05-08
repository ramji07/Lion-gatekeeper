import { ArrowUpRight, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { blogPosts } from "../data/content.js";
import SectionHeader from "./SectionHeader.jsx";

export default function BlogCards({ limit }) {
  const posts = limit ? blogPosts.slice(0, limit) : blogPosts;

  return (
    <section className="section-pad relative z-10">
      <div className="container-soft">
        <SectionHeader
          eyebrow="Focus Library"
          title="SEO-ready productivity guides for better attention."
          description="Educational articles that help users block distractions, build deep work habits, and use productivity extensions with intention."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.05 }}
              className="glass gradient-border group rounded-lg p-5"
            >
              <div className="grid aspect-[16/9] place-items-center rounded-lg bg-[linear-gradient(135deg,rgba(248,193,74,.18),rgba(255,122,24,.08),rgba(20,184,166,.08))]">
                <BookOpen className="h-10 w-10 text-gold" />
              </div>
              <div className="mt-5 flex items-center gap-3 text-xs font-black uppercase tracking-[0.18em] text-gold/80">
                <span>{post.category}</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span>{post.readTime}</span>
              </div>
              <h3 className="mt-4 text-xl font-black leading-tight text-white">{post.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/60">{post.description}</p>
              <button className="mt-5 inline-flex items-center gap-2 text-sm font-black text-gold" type="button">
                Read guide <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
