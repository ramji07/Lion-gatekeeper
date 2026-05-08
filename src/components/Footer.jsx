import { Github, Linkedin, Mail, Send } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

const quickLinks = [
  ["Features", "/features"],
  ["Blog", "/blog"],
  ["FAQ", "/faq"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Download Extension", "/download-extension"]
];

const legalLinks = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms & Conditions", "/terms-and-conditions"],
  ["Disclaimer", "/disclaimer"]
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-gold/20 bg-black/70">
      <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden="true" />
      <div className="container-soft grid gap-10 py-12 lg:grid-cols-[1.15fr_.7fr_.7fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
            A privacy-first focus platform for blocking distracting websites, building disciplined routines, and protecting deep work.
          </p>
          <div className="mt-6 flex gap-3">
            {[Github, Linkedin, Mail].map((Icon, index) => (
              <a
                key={index}
                href={index === 2 ? "mailto:hello@liongatekeeper.com" : "#"}
                aria-label={index === 0 ? "GitHub" : index === 1 ? "LinkedIn" : "Email"}
                className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition hover:border-gold/40 hover:text-gold"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <FooterColumn title="Quick Links" links={quickLinks} />
        <FooterColumn title="Legal" links={legalLinks} />
        <form className="glass rounded-lg p-4" onSubmit={(event) => event.preventDefault()}>
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gold/80">Focus Notes</h2>
          <p className="mt-3 text-sm leading-6 text-white/60">
            Get occasional productivity notes and extension updates.
          </p>
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <div className="mt-4 flex overflow-hidden rounded-lg border border-white/10 bg-black/40">
            <input
              id="newsletter-email"
              type="email"
              placeholder="you@example.com"
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-white/40"
            />
            <button type="submit" className="grid w-12 place-items-center bg-gold text-black" aria-label="Join newsletter">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        Copyright {new Date().getFullYear()} Lion Gatekeeper. All rights reserved.
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gold/80">{title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link className="text-sm text-white/60 transition hover:text-gold" to={href}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
