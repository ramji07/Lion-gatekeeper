import BlogCards from "../components/BlogCards.jsx";
import PageHero from "../components/PageHero.jsx";
import Seo from "../components/Seo.jsx";

const schema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Lion Gatekeeper Focus Library",
  url: "https://liongatekeeper.com/blog",
  description: "Guides for website blocking, deep work, Pomodoro sessions, and productivity habits."
};

export default function Blog() {
  return (
    <>
      <Seo
        title="Blog | Lion Gatekeeper Focus Library"
        description="Read productivity guides on website blockers, deep work habits, Pomodoro technique, and distraction-free workflows."
        path="/blog"
        schema={schema}
      />
      <PageHero
        eyebrow="Blog"
        title="Practical guides for calmer, stronger focus."
        description="SEO-ready resources for people who want less mindless browsing and more protected deep work."
      />
      <BlogCards />
    </>
  );
}
