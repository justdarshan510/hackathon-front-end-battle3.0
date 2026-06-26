import { useState } from "react";
import { SectionHeader } from "./SectionHeader";
import {
  ANNUAL_DISCOUNT,
  CURRENCY_META,
  PRICING_TIERS,
  computePrice,
  formatCurrency,
  type BillingCycle,
  type Currency,
} from "@/lib/pricing";

const CURRENCIES: Currency[] = ["USD", "EUR", "INR"];

export function Pricing() {
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [currency, setCurrency] = useState<Currency>("USD");

  return (
    <section id="pricing" className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Pricing"
          title="Simple, scalable, transparent."
          desc={`Every plan includes the full AI core. Save ${Math.round(ANNUAL_DISCOUNT * 100)}% with annual billing.`}
        />

        {/* Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {/* Billing toggle */}
          <div
            role="tablist"
            aria-label="Billing cycle"
            className="inline-flex p-1 rounded-full"
            style={{ background: "rgba(241,246,244,0.05)", border: "1px solid var(--glass-border)" }}
          >
            {(["monthly", "annual"] as BillingCycle[]).map((c) => {
              const active = cycle === c;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCycle(c)}
                  className="relative px-4 h-9 text-[13px] rounded-full transition-colors duration-200"
                  style={{
                    color: active ? "#172B36" : "var(--text-dim)",
                    background: active ? "var(--grad-accent)" : "transparent",
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  {c === "monthly" ? "Monthly" : "Annual"}
                  {c === "annual" && (
                    <span
                      className="ml-2 text-[10.5px] px-1.5 py-0.5 rounded-full"
                      style={{
                        background: active ? "rgba(23,43,54,0.15)" : "rgba(255,200,1,0.15)",
                        color: active ? "#172B36" : "var(--accent)",
                      }}
                    >
                      −20%
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Currency switch */}
          <div
            role="tablist"
            aria-label="Currency"
            className="inline-flex p-1 rounded-full"
            style={{ background: "rgba(241,246,244,0.05)", border: "1px solid var(--glass-border)" }}
          >
            {CURRENCIES.map((c) => {
              const active = currency === c;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCurrency(c)}
                  className="px-3.5 h-9 text-[13px] rounded-full transition-colors duration-200"
                  style={{
                    color: active ? "var(--text)" : "var(--text-dim)",
                    background: active ? "rgba(241,246,244,0.10)" : "transparent",
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  {CURRENCY_META[c].symbol} {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tiers */}
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {PRICING_TIERS.map((tier) => {
            const { display, suffix } = computePrice(tier, currency, cycle);
            const highlight = tier.highlight;
            return (
              <article
                key={tier.id}
                className="plasma-card relative flex flex-col p-7"
                style={{
                  borderColor: highlight ? "rgba(255,200,1,0.45)" : undefined,
                  background: highlight
                    ? "linear-gradient(180deg, rgba(255,200,1,0.08), rgba(241,246,244,0.02))"
                    : undefined,
                  boxShadow: highlight ? "0 30px 80px -20px rgba(255,200,1,0.25)" : undefined,
                }}
              >
                {highlight && (
                  <span
                    className="absolute top-4 right-4 text-[10.5px] uppercase tracking-[0.16em] px-2 py-1 rounded-full"
                    style={{ background: "var(--grad-accent)", color: "#172B36", fontWeight: 600 }}
                  >
                    Most popular
                  </span>
                )}

                <h3 className="display text-[22px]">{tier.name}</h3>
                <p className="mt-1.5 text-[13.5px]" style={{ color: "var(--text-dim)" }}>{tier.tagline}</p>

                <div className="mt-7">
                  <div className="flex items-baseline gap-1">
                    <span className="display text-[44px] tracking-tight text-gradient">
                      {formatCurrency(display, currency)}
                    </span>
                  </div>
                  <div className="mt-1 text-[12.5px]" style={{ color: "var(--text-mute)" }}>
                    {suffix}
                  </div>
                </div>

                <a
                  href="#cta"
                  className={`btn mt-6 ${highlight ? "btn-primary" : "btn-ghost"}`}
                >
                  {tier.cta}
                </a>

                <ul className="mt-7 flex flex-col gap-3 text-[13.5px]" style={{ color: "var(--text-dim)" }}>
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span
                        aria-hidden
                        className="mt-0.5 w-4 h-4 grid place-items-center rounded-full"
                        style={{ background: "rgba(255,200,1,0.15)", color: "var(--accent)" }}
                      >
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}