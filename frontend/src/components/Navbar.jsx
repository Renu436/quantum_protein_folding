import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Atom, Menu, X, LayoutDashboard, FlaskConical, Boxes, LineChart, BookOpen, TrendingUp } from "lucide-react";

const LINKS = [
  { href: "#hero", label: "Dashboard", icon: LayoutDashboard },
  { href: "#workspace", label: "Protein Folding", icon: FlaskConical },
  { href: "#classical", label: "Classical", icon: LineChart },
  { href: "#quantum", label: "Quantum", icon: Atom },
  { href: "#visualization", label: "3D Visualization", icon: Boxes },
  { href: "#analysis", label: "Energy Analysis", icon: TrendingUp },
  { href: "#about", label: "About Project", icon: BookOpen },
];

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.3, 0.6] },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(LINKS.map((l) => l.href.slice(1)));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.21, 0.7, 0.25, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-[0_10px_40px_-18px_rgba(2,6,23,0.95)]" : ""
      }`}
    >
      <nav className="glass-panel mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-none px-4 sm:mx-4 sm:rounded-2xl sm:px-5 lg:mx-auto lg:mt-3">
        <a href="#hero" className="focus-ring group flex items-center gap-2.5 rounded-lg">
          <span className="glass-inset rounded-xl p-2 text-cyan-300 transition-colors group-hover:text-violet-300">
            <Atom size={22} strokeWidth={1.7} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-semibold tracking-wide text-slate-50">
              Quantum Protein Folding
            </span>
            <span className="block text-[10px] uppercase tracking-[0.28em] text-slate-500">
              HP · QAOA · 3D Lattice
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {LINKS.map(({ href, label, icon: Icon }) => {
            const isActive = active === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                className={`focus-ring relative flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
                  isActive ? "text-cyan-200" : "text-slate-400 hover:text-slate-100"
                }`}
              >
                <Icon size={15} strokeWidth={1.8} />
                {label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/25 bg-cyan-500/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
              </a>
            );
          })}
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="focus-ring glass-inset rounded-xl p-2.5 text-slate-200 lg:hidden"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="glass-panel mx-4 mt-2 flex flex-col gap-1 rounded-2xl p-3 lg:hidden"
          >
            {LINKS.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="focus-ring flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-cyan-500/10 hover:text-cyan-200"
              >
                <Icon size={16} className="text-slate-500" />
                {label}
              </a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
