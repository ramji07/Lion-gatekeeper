export default function AdSlot({ label = "Advertisement placeholder", className = "" }) {
  return (
    <aside className={`ad-slot ${className}`} aria-label="Advertisement">
      {label}
    </aside>
  );
}
