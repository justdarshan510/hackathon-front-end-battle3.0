import { memo, useState } from "react";
import { SectionHeader } from "./SectionHeader";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface BentoItem {
  id: string;
  title: string;
  desc: string;
  span: string; // desktop grid span classes
  visual: React.ReactNode;
}

const items: BentoItem[] = [
  {
    id: "ai-core",
    title: "AI Core",
    desc: "A reasoning engine purpose-built for structured enterprise data — fine-tuned on your schemas.",
    span: "md:col-span-2 md:row-span-2",
    visual: (
      <div className="relative h-full min-h-[220px] grid place-items-center">
        <div className="orb" style={{ width: 200, height: 200, animationDuration: "9s" }} />
        <div className="orb-ring" style={{ width: 260, height: 260, animationDuration: "24s" }} />
      </div>
    ),
  },
  {
    id: "realtime",
    title: "Realtime Streams",
    desc: "Ingest millions of events per second with exactly-once guarantees.",
    span: "md:col-span-2",
    visual: <Waveform />,
  },
  {
    id: "lineage",
    title: "End-to-end Lineage",
    desc: "Every column, every transform, every model — fully traceable.",
    span: "",
    visual: <Lineage />,
  },
  {
    id: "agents",
    title: "Agent Fabric",
    desc: "Composable agents that collaborate across your data stack.",
    span: "",
    visual: <NodesGrid />,
  },
  {
    id: "governance",
    title: "Governance & Policies",
    desc: "Row, column and prompt-level policies enforced at query time.",
    span: "md:col-span-2",
    visual: <PolicyVisual />,
  },
];

/* ---------- Visuals (decorative) ---------- */

function Waveform() {
  const bars = Array.from({ length: 28 });
  return (
    <div className="flex items-end justify-between gap-1 h-24 w-full">
      {bars.map((_, i) => {
        const h = 20 + Math.abs(Math.sin(i * 0.7) * 70);
        return (
          <span
            key={i}
            style={{
              width: 4, height: `${h}%`, borderRadius: 4,
              background: "linear-gradient(180deg, #FFC801, #FF9932)",
              opacity: 0.55 + (i % 4) * 0.1,
              animation: `float-y ${2.4 + (i % 5) * 0.3}s ease-in-out ${i * -0.08}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}

function Lineage() {
  return (
    <svg viewBox="0 0 200 120" className="w-full h-24">
      <defs>
        <linearGradient id="lg" x1="0" x2="1">
          <stop offset="0" stopColor="#FFC801" />
          <stop offset="1" stopColor="#FF9932" />
        </linearGradient>
      </defs>
      {[
        "M10 60 C 60 60, 60 20, 110 20",
        "M10 60 C 60 60, 60 60, 110 60",
        "M10 60 C 60 60, 60 100, 110 100",
        "M110 20 C 160 20, 160 60, 190 60",
        "M110 100 C 160 100, 160 60, 190 60",
      ].map((d, i) => (
        <path key={i} d={d} stroke="url(#lg)" strokeWidth="1.5" fill="none" opacity="0.7" />
      ))}
      {[[10,60],[110,20],[110,60],[110,100],[190,60]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r="4" fill="#FFC801" />
      ))}
    </svg>
  );
}

function NodesGrid() {
  return (
    <div className="grid grid-cols-4 gap-2 w-full">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="aspect-square rounded-lg"
          style={{
            background: i % 3 === 0 ? "var(--grad-accent)" : "rgba(241,246,244,0.06)",
            border: "1px solid var(--glass-border)",
            animation: `pulse-glow ${3 + (i % 4)}s ease-in-out ${i * -0.2}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function PolicyVisual() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full text-[11px]" style={{ color: "var(--text-dim)" }}>
      {["role: analyst", "region: EU", "pii: masked", "tier: gold", "scope: read", "model: gpt-x"].map((t) => (
        <div
          key={t}
          className="px-2.5 py-2 rounded-lg font-mono"
          style={{ background: "rgba(241,246,244,0.04)", border: "1px solid var(--glass-border)" }}
        >
          {t}
        </div>
      ))}
    </div>
  );
}

/* ---------- Card (memoized, only re-renders when active flips) ---------- */

interface CardProps {
  item: BentoItem;
  active: boolean;
  onActivate: () => void;
}

const BentoCard = memo(function BentoCard({ item, active, onActivate }: CardProps) {
  return (
    <article
      className={`plasma-card relative overflow-hidden flex flex-col gap-4 ${item.span} transition-all duration-300`}
      style={{
        minHeight: 220,
        borderColor: active ? "rgba(255,200,1,0.45)" : undefined,
        boxShadow: active ? "0 30px 80px -20px rgba(255,200,1,0.25)" : undefined,
      }}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      tabIndex={0}
    >
      <div className="flex-1 grid place-items-center opacity-90">{item.visual}</div>
      <div>
        <h3 className="display text-[18px]" style={{ letterSpacing: "-0.02em" }}>{item.title}</h3>
        <p className="mt-1.5 text-[13.5px]" style={{ color: "var(--text-dim)" }}>{item.desc}</p>
      </div>
    </article>
  );
});

const AccordionItem = memo(function AccordionItem({ item, active, onActivate }: CardProps) {
  return (
    <div
      className="glass overflow-hidden"
      style={{
        borderColor: active ? "rgba(255,200,1,0.45)" : undefined,
      }}
    >
      <button
        type="button"
        onClick={onActivate}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
        aria-expanded={active}
      >
        <span className="display text-[16px]">{item.title}</span>
        <span
          aria-hidden
          className="w-7 h-7 grid place-items-center rounded-full transition-transform duration-300"
          style={{
            background: active ? "var(--grad-accent)" : "rgba(241,246,244,0.08)",
            color: active ? "#172B36" : "var(--text)",
            transform: active ? "rotate(45deg)" : "rotate(0)",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
        </span>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300"
        style={{ gridTemplateRows: active ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5">
            <div className="mb-4">{item.visual}</div>
            <p className="text-[14px]" style={{ color: "var(--text-dim)" }}>{item.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
});

/* ---------- Section ---------- */

export function BentoGrid() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [activeId, setActiveId] = useState<string>(items[0].id);

  return (
    <section id="platform" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="The Platform"
          title="One surface. Infinite leverage."
          desc="Every primitive your team needs to operate data — composed into one calm, coherent product."
        />

        {isMobile ? (
          <div className="mt-12 flex flex-col gap-3">
            {items.map((it) => (
              <AccordionItem
                key={it.id}
                item={it}
                active={activeId === it.id}
                onActivate={() => setActiveId(it.id)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 md:grid-cols-4 gap-5 auto-rows-[220px]">
            {items.map((it) => (
              <BentoCard
                key={it.id}
                item={it}
                active={activeId === it.id}
                onActivate={() => setActiveId(it.id)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}