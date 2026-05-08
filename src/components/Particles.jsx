export default function Particles() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 24 }).map((_, index) => (
        <span
          key={index}
          className="absolute h-1 w-1 rounded-full bg-gold/50 shadow-[0_0_18px_rgba(248,193,74,.7)]"
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 19) % 100}%`,
            animation: `floatParticle ${9 + (index % 7)}s ease-in-out ${index * 0.3}s infinite`
          }}
        />
      ))}
      <style>{`
        @keyframes floatParticle {
          0%, 100% { transform: translate3d(0, 0, 0); opacity: .18; }
          50% { transform: translate3d(18px, -34px, 0); opacity: .65; }
        }
      `}</style>
    </div>
  );
}
