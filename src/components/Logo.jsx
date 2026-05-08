import { Shield } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Lion Gatekeeper home">
      <span className="grid h-11 w-11 place-items-center rounded-lg bg-lion-gradient text-black shadow-glow">
        <Shield className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className="block text-base font-black tracking-normal text-white">Lion Gatekeeper</span>
        <span className="block text-xs font-semibold uppercase tracking-[0.24em] text-gold/70">Focus System</span>
      </span>
    </Link>
  );
}
