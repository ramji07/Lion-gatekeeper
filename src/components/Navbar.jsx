import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import Logo from "./Logo.jsx";
import { navLinks } from "../data/content.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 text-sm font-bold transition hover:bg-white/10 hover:text-gold ${
      isActive ? "text-gold" : "text-white/75"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-2xl">
      <nav className="container-soft flex h-[var(--nav-height)] items-center justify-between" aria-label="Primary navigation">
        <Logo />
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} to={link.href} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/download-extension" className="btn-primary px-5">
            Download Extension
          </Link>
        </div>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/5 text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="border-t border-white/10 bg-black/90 px-4 pb-5 pt-3 backdrop-blur-2xl lg:hidden"
          >
            <div className="container-soft grid gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  className="rounded-lg px-3 py-3 text-sm font-bold text-white/80 hover:bg-white/10 hover:text-gold"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link to="/download-extension" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">
                Download Extension
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
