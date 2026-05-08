export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="relative z-10 overflow-hidden pt-16">
      <div className="absolute inset-x-0 top-0 h-96 bg-radial-gold" aria-hidden="true" />
      <div className="container-soft relative py-16 text-center">
        {eyebrow && <p className="text-sm font-black uppercase tracking-[0.28em] text-gold/80">{eyebrow}</p>}
        <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-black tracking-normal text-white sm:text-5xl lg:text-6xl">{title}</h1>
        {description && <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/60">{description}</p>}
      </div>
    </section>
  );
}
