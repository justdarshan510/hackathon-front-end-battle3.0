export type BillingCycle = "monthly" | "annual";
export type Currency = "USD" | "EUR" | "INR";

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  highlight?: boolean;
  features: string[];
  cta: string;
  /**
   * Base monthly price expressed per currency.
   * Annual price = monthly * 12 * (1 - ANNUAL_DISCOUNT).
   */
  basePrice: Record<Currency, number>;
}

export const ANNUAL_DISCOUNT = 0.2; // 20%

export const CURRENCY_META: Record<
  Currency,
  { symbol: string; locale: string; code: Currency }
> = {
  USD: { symbol: "$", locale: "en-US", code: "USD" },
  EUR: { symbol: "€", locale: "de-DE", code: "EUR" },
  INR: { symbol: "₹", locale: "en-IN", code: "INR" },
};

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For small teams exploring AI automation.",
    basePrice: { USD: 29, EUR: 27, INR: 2400 },
    features: [
      "Up to 5 pipelines",
      "10 GB data processing / mo",
      "Community support",
      "1 workspace",
    ],
    cta: "Start free",
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For growing teams shipping in production.",
    basePrice: { USD: 99, EUR: 92, INR: 8200 },
    highlight: true,
    features: [
      "Unlimited pipelines",
      "1 TB data processing / mo",
      "Realtime streams",
      "Priority support · 99.9% SLA",
      "Up to 25 seats",
    ],
    cta: "Start 14-day trial",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For organizations operating mission-critical AI.",
    basePrice: { USD: 399, EUR: 369, INR: 32900 },
    features: [
      "Dedicated AI core",
      "SOC 2 · HIPAA · ISO 27001",
      "Custom data residency",
      "24/7 white-glove support",
      "Unlimited everything",
    ],
    cta: "Talk to sales",
  },
];

export function computePrice(
  tier: PricingTier,
  currency: Currency,
  cycle: BillingCycle
): { display: number; suffix: string; rawMonthly: number } {
  const monthly = tier.basePrice[currency];
  if (cycle === "monthly") {
    return { display: monthly, suffix: "/mo", rawMonthly: monthly };
  }
  const discounted = monthly * (1 - ANNUAL_DISCOUNT);
  return { display: discounted, suffix: "/mo, billed annually", rawMonthly: discounted };
}

export function formatCurrency(value: number, currency: Currency) {
  const meta = CURRENCY_META[currency];
  // Round to nearest integer for cleaner cards
  const rounded = Math.round(value);
  return new Intl.NumberFormat(meta.locale, {
    style: "currency",
    currency: meta.code,
    maximumFractionDigits: 0,
  }).format(rounded);
}