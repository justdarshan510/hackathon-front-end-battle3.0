const cols = [
  { t: "Product", l: ["Platform", "Pricing", "Changelog", "Roadmap", "Status"] },
  { t: "Developers", l: ["Docs", "API", "SDKs", "Open source", "Examples"] },
  { t: "Company", l: ["About", "Customers", "Careers", "Press", "Contact"] },
  { t: "Legal", l: ["Privacy", "Terms", "Security", "DPA", "Cookies"] },
];

export function Footer() {
  return (
    <footer className="relative pt-12 md:pt-20 pb-10 border-t" style={{ borderColor: "var(--hairline)" }}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.4fr_repeat(4,1fr)] gap-10">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-2">
              <span
                aria-hidden
                className="inline-block w-7 h-7 rounded-lg"
                style={{ background: "var(--grad-accent)" }}
              />
              <span className="display text-[16px]">Nexara</span>
            </div>
            <p className="mt-4 text-[13.5px] max-w-xs" style={{ color: "var(--text-dim)" }}>
              The intelligent platform for enterprise data automation.
              Designed for the people who build what comes next.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.t}>
              <div className="text-[12px] uppercase tracking-[0.16em]" style={{ color: "var(--text-mute)" }}>{c.t}</div>
              <ul className="mt-4 flex flex-col gap-2.5 text-[13.5px]" style={{ color: "var(--text-dim)" }}>
                {c.l.map((i) => (
                  <li key={i}><a href="#" className="hover:text-[color:var(--text)] transition-colors duration-200">{i}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 flex flex-wrap items-center justify-between gap-4 text-[12.5px] border-t" style={{ borderColor: "var(--hairline)", color: "var(--text-mute)" }}>
          <div>© {new Date().getFullYear()} Nexara Labs, Inc.</div>
          <div className="flex items-center gap-4">
            <span>All systems normal</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "#7CDDA7", boxShadow: "0 0 8px #7CDDA7" }} />
          </div>
        </div>
      </div>
    </footer>
  );
}