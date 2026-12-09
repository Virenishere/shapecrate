import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface PricingCardProps extends ComponentPreviewProps {
  plan?: string;
  price?: string;
  period?: string;
  badge?: string;
  ctaLabel?: string;
  className?: string;
}

export function PricingCard({
  plan = "Pro Plan",
  price = "$19",
  period = "/mo",
  badge = "Popular",
  ctaLabel = "Get started",
  className = "",
  accentColor,
  cornerRadius,
}: PricingCardProps) {
  return (
    <div
      className={`w-full max-w-[290px] rounded-2xl border border-[#625de8]/35 bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md dark:border-[#918df4]/35 dark:bg-[#181b19] ${className}`}
      style={
        accentColor || cornerRadius !== undefined
          ? {
              ...(accentColor
                ? { borderColor: `color-mix(in srgb, ${accentColor} 38%, transparent)` }
                : {}),
              ...(cornerRadius !== undefined
                ? { borderRadius: `${cornerRadius}px` }
                : {}),
            }
          : undefined
      }
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#555a57] dark:text-[#b6bcb8]">
          {plan}
        </span>
        <span
          className="rounded-full bg-[#dcdafe] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#625de8] dark:bg-[#312e65] dark:text-[#918df4]"
          style={
            accentColor
              ? {
                  backgroundColor: `color-mix(in srgb, ${accentColor} 16%, transparent)`,
                  color: accentColor,
                }
              : undefined
          }
        >
          {badge}
        </span>
      </div>

      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl font-extrabold tracking-tight text-[#171918] dark:text-[#f5f7f4]">
          {price}
        </span>
        <span className="text-xs text-[#7b817d] dark:text-[#818982]">
          {period}
        </span>
      </div>

      <ul className="mt-3 space-y-1.5 text-xs text-[#555a57] dark:text-[#b6bcb8]">
        <li className="flex items-center gap-2">
          <svg
            className="size-3.5 shrink-0 text-[#625de8] dark:text-[#918df4]"
            style={accentColor ? { color: accentColor } : undefined}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <span>Unlimited components &amp; updates</span>
        </li>
        <li className="flex items-center gap-2">
          <svg
            className="size-3.5 shrink-0 text-[#625de8] dark:text-[#918df4]"
            style={accentColor ? { color: accentColor } : undefined}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <span>Commercial MIT license</span>
        </li>
      </ul>

      <button
        type="button"
        className="mt-3.5 w-full rounded-xl bg-[#625de8] px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-[#524dd4] active:scale-[0.98]"
        style={accentColor ? { backgroundColor: accentColor } : undefined}
      >
        {ctaLabel}
      </button>
    </div>
  );
}

export function PricingCardPreview(props: ComponentPreviewProps = {}) {
  return <PricingCard {...props} />;
}

export const pricingCard: ComponentItem = {
  id: "pricing-card",
  title: "Pricing Card",
  category: "cards",
  description:
    "Highlighted SaaS pricing card with a plan badge, bold price display, feature checklist, and full-width CTA button.",
  tags: ["card", "pricing", "saas"],
  component: PricingCardPreview,
  code: {
    html: `<!-- Pricing Card: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div class="w-full max-w-[290px] rounded-2xl border border-[#625de8]/35 bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md dark:border-[#918df4]/35 dark:bg-[#181b19]">
  <div class="flex items-center justify-between gap-2">
    <span class="text-xs font-semibold text-[#555a57] dark:text-[#b6bcb8]">Pro Plan</span>
    <span class="rounded-full bg-[#dcdafe] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#625de8] dark:bg-[#312e65] dark:text-[#918df4]">
      Popular
    </span>
  </div>
  <div class="mt-2 flex items-baseline gap-1">
    <span class="text-2xl font-extrabold tracking-tight text-[#171918] dark:text-[#f5f7f4]">$19</span>
    <span class="text-xs text-[#7b817d] dark:text-[#818982]">/mo</span>
  </div>
  <ul class="mt-3 space-y-1.5 text-xs text-[#555a57] dark:text-[#b6bcb8]">
    <li class="flex items-center gap-2">
      <svg class="size-3.5 shrink-0 text-[#625de8] dark:text-[#918df4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 6L9 17l-5-5" />
      </svg>
      <span>Unlimited components &amp; updates</span>
    </li>
    <li class="flex items-center gap-2">
      <svg class="size-3.5 shrink-0 text-[#625de8] dark:text-[#918df4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 6L9 17l-5-5" />
      </svg>
      <span>Commercial MIT license</span>
    </li>
  </ul>
  <button type="button" class="mt-3.5 w-full rounded-xl bg-[#625de8] px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-[#524dd4] active:scale-[0.98]">
    Get started
  </button>
</div>`,

    react: `// React + Tailwind CSS
export function PricingCard({
  plan = "Pro Plan",
  price = "$19",
  period = "/mo",
  badge = "Popular",
  ctaLabel = "Get started",
  className = "",
}: {
  plan?: string;
  price?: string;
  period?: string;
  badge?: string;
  ctaLabel?: string;
  className?: string;
}) {
  return (
    <div
      className={\`w-full max-w-[290px] rounded-2xl border border-[#625de8]/35 bg-white p-4 shadow-sm transition-all duration-200 hover:shadow-md dark:border-[#918df4]/35 dark:bg-[#181b19] \${className}\`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#555a57] dark:text-[#b6bcb8]">{plan}</span>
        <span className="rounded-full bg-[#dcdafe] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#625de8] dark:bg-[#312e65] dark:text-[#918df4]">
          {badge}
        </span>
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl font-extrabold tracking-tight text-[#171918] dark:text-[#f5f7f4]">{price}</span>
        <span className="text-xs text-[#7b817d] dark:text-[#818982]">{period}</span>
      </div>
      <ul className="mt-3 space-y-1.5 text-xs text-[#555a57] dark:text-[#b6bcb8]">
        <li className="flex items-center gap-2">
          <svg className="size-3.5 shrink-0 text-[#625de8] dark:text-[#918df4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <span>Unlimited components &amp; updates</span>
        </li>
        <li className="flex items-center gap-2">
          <svg className="size-3.5 shrink-0 text-[#625de8] dark:text-[#918df4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <span>Commercial MIT license</span>
        </li>
      </ul>
      <button type="button" className="mt-3.5 w-full rounded-xl bg-[#625de8] px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-[#524dd4] active:scale-[0.98]">
        {ctaLabel}
      </button>
    </div>
  );
}`,
  },
};
