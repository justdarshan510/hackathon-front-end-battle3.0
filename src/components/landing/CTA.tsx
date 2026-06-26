export function CTA() {
  return (
    <section id="cta" className="relative py-16 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div
          className="relative overflow-hidden rounded-[28px] px-8 py-20 md:py-28 text-center"
          style={{
            background:
              "radial-gradient(800px 400px at 50% 0%, rgba(255,200,1,0.18), transparent 60%), linear-gradient(180deg, rgba(17,76,90,0.7), rgba(23,43,54,0.7))",
            border: "1px solid var(--glass-border)",
            backdropFilter: "blur(20px)",
          }}
        >
          <div
            aria-hidden
            className="absolute -top-32 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(255,200,1,0.45), transparent 60%)",
              filter: "blur(40px)",
              animation: "pulse-glow 4s ease-in-out infinite",
            }}
          />
          <h2 className="display relative text-[clamp(32px,5vw,60px)] text-gradient">
            Build what's next, today.
          </h2>
          <p className="relative mt-5 max-w-xl mx-auto text-[16px]" style={{ color: "var(--text-dim)" }}>
            Join 4,000+ teams turning their data into decisions with Nexara. Free for 14 days, no card required.
          </p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <a href="#" className="btn btn-primary">
              Start free trial
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
            <a href="#" className="btn btn-ghost">Book a demo</a>
          </div>
        </div>
      </div>
    </section>
  );
}