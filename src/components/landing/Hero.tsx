import { useEffect, useRef } from "react";

export function Hero() {
  const sceneRef = useRef<HTMLDivElement>(null);

  // Mouse parallax
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    let raf = 0;
    let tx = 0, ty = 0;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      tx = x; ty = y;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--px", `${tx * 18}px`);
        el.style.setProperty("--py", `${ty * 18}px`);
        el.style.setProperty("--rx", `${ty * -6}deg`);
        el.style.setProperty("--ry", `${tx * 6}deg`);
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  // Particles
  const particles = Array.from({ length: 28 }).map((_, i) => {
    const left = (i * 137) % 100;
    const top = (i * 73) % 100;
    const dur = 8 + (i % 7) * 2;
    const delay = (i % 9) * -1.3;
    const size = 1 + (i % 3);
    return (
      <span
        key={i}
        className="particle"
        style={{
          left: `${left}%`,
          top: `${top}%`,
          width: size, height: size,
          animationDuration: `${dur}s`,
          animationDelay: `${delay}s`,
          opacity: 0.35 + ((i % 5) * 0.1),
        }}
      />
    );
  });

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-20">
      {/* Background layers */}
      <div aria-hidden className="absolute inset-0 grid-bg opacity-60" />
      <div aria-hidden className="ray" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,200,1,0.18), rgba(255,153,50,0.08) 30%, transparent 60%)",
          filter: "blur(40px)",
        }}
      />

      {/* Particle field */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">{particles}</div>

      <div className="relative mx-auto w-full max-w-7xl px-6 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
        {/* Copy */}
        <div ref={sceneRef} className="relative">
          <div
            className="anim-enter-1 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px]"
            style={{
              background: "rgba(241,246,244,0.04)",
              border: "1px solid var(--glass-border)",
              color: "var(--text-dim)",
              backdropFilter: "blur(8px)",
            }}
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)", boxShadow: "0 0 10px var(--accent)" }} />
            Nexara 4 · Now in general availability
          </div>

          <h1 className="display anim-enter-2 mt-6 text-[clamp(32px,7vw,84px)]">
            <span className="text-gradient">Data automation,</span>
            <br />
            <span className="text-gradient-accent">reimagined by AI.</span>
          </h1>

          <p
            className="anim-enter-3 mt-6 max-w-xl text-[17px] leading-relaxed"
            style={{ color: "var(--text-dim)" }}
          >
            Nexara is the intelligent platform that turns raw enterprise data into
            decisions — pipelines, models and insights orchestrated by a single AI core.
          </p>

          <div className="anim-enter-4 mt-9 flex flex-wrap items-center gap-3">
            <a href="#cta" className="btn btn-primary">
              Start free trial
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
            <a href="#workflow" className="btn btn-ghost">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              Watch the film
            </a>
          </div>

          <dl className="anim-enter-5 mt-12 grid grid-cols-3 max-w-md gap-4 sm:gap-6">
            {[
              ["12.4×", "Faster pipelines"],
              ["99.99%", "SLA uptime"],
              ["SOC 2", "Type II ready"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="display text-2xl" style={{ color: "var(--text)" }}>{k}</dt>
                <dd className="text-[12.5px] mt-1" style={{ color: "var(--text-mute)" }}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 3D Scene */}
        <div
          className="relative h-[320px] sm:h-[420px] md:h-[520px] anim-enter-3"
          style={{
            perspective: 1200,
            transformStyle: "preserve-3d",
          }}
        >
          <div className="hero-scale-wrapper absolute inset-0">
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                transform: "translate3d(var(--px,0), var(--py,0), 0) rotateX(var(--rx,0)) rotateY(var(--ry,0))",
                transition: "transform 220ms cubic-bezier(0.22,1,0.36,1)",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Rings */}
              <div className="orb-ring" style={{ width: 480, height: 480, animationDuration: "30s" }} />
              <div className="orb-ring" style={{ width: 400, height: 400, animationDuration: "22s", animationDirection: "reverse" }} />

              {/* Main orb */}
              <div className="orb" />

              {/* Orbiting glass spheres */}
              <div className="absolute" style={{ animation: "spin-slow 18s linear infinite" }}>
                <div className="sphere" style={{ ["--r" as any]: "220px", width: 56, height: 56, transform: "translateX(220px)" }} />
              </div>
              <div className="absolute" style={{ animation: "spin-slow 26s linear infinite reverse" }}>
                <div className="sphere" style={{ width: 38, height: 38, transform: "translate(-180px, 80px)" }} />
              </div>
              <div className="absolute" style={{ animation: "spin-slow 22s linear infinite" }}>
                <div className="sphere" style={{ width: 72, height: 72, transform: "translate(170px, -150px)" }} />
              </div>

              {/* Floating glass cards */}
              <div
                className="absolute glass-strong px-3 py-2 text-[11px] float-med"
                style={{ top: "8%", left: "0%", borderRadius: 12 }}
              >
                <div style={{ color: "var(--text-mute)" }}>Throughput</div>
                <div className="display text-base text-gradient-accent">1.2M ops/s</div>
              </div>
              <div
                className="absolute glass-strong px-3 py-2 text-[11px] float-slow"
                style={{ bottom: "10%", right: "0%", borderRadius: 12, animationDelay: "-2s" }}
              >
                <div style={{ color: "var(--text-mute)" }}>Model</div>
                <div className="display text-base">nexara-core-v4</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}