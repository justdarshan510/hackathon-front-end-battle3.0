import { SectionHeader } from "./SectionHeader";

const steps = [
  { n: "01", t: "Connect", d: "Drop in 400+ connectors or stream your own. Schemas detected automatically." },
  { n: "02", t: "Reason", d: "The Nexara core builds semantic models, lineage and policies on the fly." },
  { n: "03", t: "Deploy", d: "Ship pipelines, agents and dashboards with one command — production grade." },
  { n: "04", t: "Improve", d: "Adaptive learning loops tune cost, latency and accuracy continuously." },
];

export function Workflow() {
  return (
    <section id="workflow" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Workflow"
          title="From raw data to decision — in minutes."
        />

        <div className="relative mt-16 grid md:grid-cols-4 gap-6">
          {/* connecting line */}
          <div
            aria-hidden
            className="hidden md:block absolute top-7 left-[8%] right-[8%] h-px"
            style={{
              background: "linear-gradient(90deg, transparent, var(--accent), var(--accent-2), transparent)",
              opacity: 0.5,
            }}
          />
          {steps.map((s) => (
            <div key={s.n} className="relative text-center md:text-left flex flex-col items-center md:items-start">
              <div
                className="relative z-10 w-14 h-14 grid place-items-center rounded-2xl mb-5 mx-auto md:mx-0"
                style={{
                  background: "var(--bg)",
                  border: "1px solid var(--glass-border)",
                  color: "var(--accent)",
                  boxShadow: "0 0 30px -10px rgba(255,200,1,0.5)",
                }}
              >
                <span className="display text-[14px]">{s.n}</span>
              </div>
              <h3 className="display text-[20px]">{s.t}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: "var(--text-dim)" }}>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}