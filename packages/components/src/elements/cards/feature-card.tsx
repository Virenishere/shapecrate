import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface FeatureCardProps extends ComponentPreviewProps {
  title?: string;
  description?: string;
  badge?: string;
  className?: string;
}

export function FeatureCard({
  title = "Zero-config builds",
  description = "Copy clean HTML and CSS blocks straight into your project with zero runtime overhead.",
  badge = "Core",
  className = "",
  accentColor,
  cornerRadius,
}: FeatureCardProps) {
  return (
    <div
      className={`group w-full max-w-[300px] rounded-2xl border border-[#dfe2de] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#625de8]/50 hover:shadow-md dark:border-[#303531] dark:bg-[#181b19] ${className}`}
      style={
        cornerRadius !== undefined ? { borderRadius: `${cornerRadius}px` } : undefined
      }
    >
      <div className="flex items-center justify-between gap-3">
        <div
          className="flex size-9 items-center justify-center rounded-xl bg-[#dcdafe] text-[#625de8] transition-transform duration-200 group-hover:scale-105 dark:bg-[#312e65] dark:text-[#918df4]"
          style={
            accentColor
              ? {
                  backgroundColor: `color-mix(in srgb, ${accentColor} 16%, transparent)`,
                  color: accentColor,
                }
              : undefined
          }
        >
          <svg
            className="size-4.5"
            width={18}
            height={18}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>
        <span className="rounded-full bg-[#f3f4f2] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#555a57] dark:bg-[#202421] dark:text-[#b6bcb8]">
          {badge}
        </span>
      </div>

      <h3 className="mt-3.5 text-sm font-bold tracking-tight text-[#171918] dark:text-[#f5f7f4]">
        {title}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-[#555a57] dark:text-[#b6bcb8]">
        {description}
      </p>
    </div>
  );
}

export function FeatureCardPreview(props: ComponentPreviewProps = {}) {
  return <FeatureCard {...props} />;
}

export const featureCard: ComponentItem = {
  id: "feature-card",
  title: "Feature Card",
  category: "cards",
  description:
    "Clean bento feature card with an accent icon badge, category pill, and subtle hover elevation.",
  tags: ["card", "feature", "bento"],
  component: FeatureCardPreview,
  code: {
    html: `<!-- Feature Card: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div class="group w-full max-w-[300px] rounded-2xl border border-[#dfe2de] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#625de8]/50 hover:shadow-md dark:border-[#303531] dark:bg-[#181b19]">
  <div class="flex items-center justify-between gap-3">
    <div class="flex size-9 items-center justify-center rounded-xl bg-[#dcdafe] text-[#625de8] transition-transform duration-200 group-hover:scale-105 dark:bg-[#312e65] dark:text-[#918df4]">
      <svg class="size-4.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    </div>
    <span class="rounded-full bg-[#f3f4f2] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#555a57] dark:bg-[#202421] dark:text-[#b6bcb8]">
      Core
    </span>
  </div>
  <h3 class="mt-3.5 text-sm font-bold tracking-tight text-[#171918] dark:text-[#f5f7f4]">
    Zero-config builds
  </h3>
  <p class="mt-1 text-xs leading-relaxed text-[#555a57] dark:text-[#b6bcb8]">
    Copy clean HTML and CSS blocks straight into your project with zero runtime overhead.
  </p>
</div>`,

    react: `// React + Tailwind CSS
export function FeatureCard({
  title = "Zero-config builds",
  description = "Copy clean HTML and CSS blocks straight into your project with zero runtime overhead.",
  badge = "Core",
  className = "",
}: {
  title?: string;
  description?: string;
  badge?: string;
  className?: string;
}) {
  return (
    <div
      className={\`group w-full max-w-[300px] rounded-2xl border border-[#dfe2de] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#625de8]/50 hover:shadow-md dark:border-[#303531] dark:bg-[#181b19] \${className}\`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex size-9 items-center justify-center rounded-xl bg-[#dcdafe] text-[#625de8] transition-transform duration-200 group-hover:scale-105 dark:bg-[#312e65] dark:text-[#918df4]">
          <svg className="size-4.5" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>
        <span className="rounded-full bg-[#f3f4f2] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#555a57] dark:bg-[#202421] dark:text-[#b6bcb8]">
          {badge}
        </span>
      </div>
      <h3 className="mt-3.5 text-sm font-bold tracking-tight text-[#171918] dark:text-[#f5f7f4]">
        {title}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-[#555a57] dark:text-[#b6bcb8]">
        {description}
      </p>
    </div>
  );
}`,
  },
};
