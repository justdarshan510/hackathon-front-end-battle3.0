interface Props {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  align?: "left" | "center";
}

export function SectionHeader({ eyebrow, title, desc, align = "center" }: Props) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}>
      <div
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11.5px] uppercase tracking-[0.16em]"
        style={{
          background: "rgba(241,246,244,0.04)",
          border: "1px solid var(--glass-border)",
          color: "var(--accent)",
        }}
      >
        {eyebrow}
      </div>
      <h2 className="display mt-5 text-[clamp(32px,4.5vw,52px)] text-gradient">{title}</h2>
      {desc && (
        <p className="mt-4 text-[16px]" style={{ color: "var(--text-dim)" }}>
          {desc}
        </p>
      )}
    </div>
  );
}