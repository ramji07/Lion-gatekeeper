import PageHero from "./PageHero.jsx";

export default function LegalLayout({ title, description, children }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={description} />
      <section className="relative z-10 pb-20">
        <div className="container-soft">
          <article className="glass mx-auto max-w-4xl rounded-lg p-6 text-white/70 sm:p-8">
            <div className="prose prose-invert max-w-none prose-headings:text-white prose-a:text-gold prose-strong:text-white">
              {children}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
