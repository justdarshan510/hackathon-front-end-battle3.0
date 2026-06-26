import { SectionHeader } from "./SectionHeader";

const quotes = [
  {
    q: "Nexara compressed six months of platform work into a single sprint. It feels like a tool from the next decade.",
    n: "Amelia Chen",
    r: "VP Data · Northwind",
  },
  {
    q: "Our analysts ship pipelines in the morning that used to take a quarter. Cost per query dropped 71%.",
    n: "Marcus Vidal",
    r: "Chief Data Officer · Helios Bank",
  },
  {
    q: "The first AI platform that actually feels designed. Calm, fast, and genuinely intelligent.",
    n: "Priya Anand",
    r: "Head of ML · Lumen Health",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Voices"
          title="Loved by the teams building the future."
        />

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {quotes.map((q) => (
            <figure
              key={q.n}
              className="glass-strong p-7 flex flex-col gap-6"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" style={{ color: "var(--accent)" }}>
                <path d="M7 7h4v4H7zM7 11c0 4 3 6 3 6M13 7h4v4h-4zM13 11c0 4 3 6 3 6"/>
              </svg>
              <blockquote className="text-[16px] leading-relaxed" style={{ color: "var(--text)" }}>
                {q.q}
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <span
                  aria-hidden
                  className="w-9 h-9 rounded-full grid place-items-center display text-[13px]"
                  style={{ background: "var(--grad-accent)", color: "#172B36" }}
                >
                  {q.n.split(" ").map((s) => s[0]).join("")}
                </span>
                <span className="text-[13px]">
                  <div style={{ color: "var(--text)" }}>{q.n}</div>
                  <div style={{ color: "var(--text-mute)" }}>{q.r}</div>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}