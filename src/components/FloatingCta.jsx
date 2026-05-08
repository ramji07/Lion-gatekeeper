import { Download } from "lucide-react";
import { Link } from "react-router-dom";

export default function FloatingCta() {
  return (
    <Link
      to="/download-extension"
      className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full border border-gold/30 bg-black/70 px-4 py-3 text-sm font-black text-gold shadow-glow backdrop-blur-xl transition hover:-translate-y-1 md:flex"
    >
      <Download className="h-4 w-4" />
      Install
    </Link>
  );
}
