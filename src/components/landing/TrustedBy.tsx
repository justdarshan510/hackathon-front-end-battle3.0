const logos = [
  "Linear", "Stripe", "Vercel", "Notion", "Ramp", "Arc", "Anthropic", "Figma", "Cursor", "Loom",
];

export function TrustedBy() {
  return (
    <section aria-label="Trusted by" className="relative py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="text-[12.5px] uppercase tracking-[0.18em]" style={{ color: "var(--text-mute)" }}>
          Trusted by data teams at the world's most ambitious companies
        </p>
      </div>
      <div
        className="mt-10 relative"
        style={{
          maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div className="marquee">
          {[...logos, ...logos].map((name, i) => (
            <span
              key={i}
              className="display text-[28px] md:text-[34px] opacity-60 hover:opacity-100 transition-opacity duration-300"
              style={{ color: "var(--text-dim)", letterSpacing: "-0.03em" }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}