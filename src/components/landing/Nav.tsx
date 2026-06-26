import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#features", label: "Features" },
  { href: "#platform", label: "Platform" },
  { href: "#workflow", label: "Workflow" },
  { href: "#pricing", label: "Pricing" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{ paddingTop: scrolled ? 12 : 20 }}
    >
      <nav
        className="mx-auto flex items-center justify-between px-5 py-2.5 transition-all duration-300"
        style={{
          maxWidth: scrolled ? 920 : 1180,
          background: scrolled ? "rgba(23,43,54,0.65)" : "transparent",
          backdropFilter: scrolled ? "blur(20px) saturate(160%)" : "none",
          border: scrolled ? "1px solid var(--glass-border)" : "1px solid transparent",
          borderRadius: 999,
        }}
      >
        <a href="#top" className="flex items-center gap-2 font-medium tracking-tight">
          <span
            aria-hidden
            className="inline-block w-7 h-7 rounded-lg"
            style={{ background: "var(--grad-accent)", boxShadow: "0 6px 20px -4px rgba(255,200,1,0.5)" }}
          />
          <span className="text-[15px]">Nexara</span>
        </a>

        <ul className="hidden md:flex items-center gap-7 text-[13.5px]" style={{ color: "var(--text-dim)" }}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-[color:var(--text)] transition-colors duration-200">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2">
          <a href="#signin" className="btn btn-ghost h-9 px-4 text-[13px]">Sign in</a>
          <a href="#cta" className="btn btn-primary h-9 px-4 text-[13px]">Get started</a>
        </div>

        <button
          aria-label="Menu"
          className="md:hidden btn btn-ghost h-9 w-9 p-0 flex items-center justify-center"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden mx-5 mt-2 glass-strong p-4 rounded-2xl">
          <ul className="flex flex-col gap-3 text-sm" style={{ color: "var(--text-dim)" }}>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-2">
            <a href="#signin" className="btn btn-ghost flex-1 h-10 text-[13px]">Sign in</a>
            <a href="#cta" className="btn btn-primary flex-1 h-10 text-[13px]">Get started</a>
          </div>
        </div>
      )}
    </header>
  );
}