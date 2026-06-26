import { PlasmaCard } from "./PlasmaCard";
import { SectionHeader } from "./SectionHeader";

const features = [
  {
    title: "Autonomous Pipelines",
    desc: "Self-healing ETL with intent-based orchestration. Describe outcomes, not steps.",
    icon: (
      <path d="M4 6h16M4 12h10M4 18h16" />
    ),
  },
  {
    title: "Semantic Models",
    desc: "A unified context layer the whole company can query in natural language.",
    icon: <path d="M12 2l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 17l9 5 9-5" />,
  },
  {
    title: "Realtime Inference",
    desc: "Sub-100ms decisions at planet scale, fully observable and governed.",
    icon: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  },
  {
    title: "Native Governance",
    desc: "Lineage, policies and audit baked in — never bolted on as an afterthought.",
    icon: <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />,
  },
  {
    title: "Composable Agents",
    desc: "Plug Nexara agents into any stack — Snowflake, Databricks, Kafka, dbt.",
    icon: <path d="M9 3v6H3v6h6v6h6v-6h6V9h-6V3H9z" />,
  },
  {
    title: "Adaptive Cost Engine",
    desc: "Workloads tune themselves to spend less every week, automatically.",
    icon: <path d="M3 3v18h18M7 14l4-4 4 4 5-6" />,
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Platform"
          title="Every layer, intelligent."
          desc="A single AI core touches every part of your data stack — from ingestion to insight — so your team ships outcomes, not infrastructure."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <PlasmaCard key={f.title} style={{ animationDelay: `${i * 60}ms` }}>
              <div
                className="w-11 h-11 grid place-items-center rounded-xl"
                style={{
                  background: "rgba(255,200,1,0.10)",
                  border: "1px solid rgba(255,200,1,0.25)",
                  color: "var(--accent)",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {f.icon}
                </svg>
              </div>
              <h3 className="display mt-5 text-[20px]" style={{ letterSpacing: "-0.02em" }}>{f.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: "var(--text-dim)" }}>
                {f.desc}
              </p>
            </PlasmaCard>
          ))}
        </div>
      </div>
    </section>
  );
}