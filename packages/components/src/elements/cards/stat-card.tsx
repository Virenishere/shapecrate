import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface StatCardProps extends ComponentPreviewProps {
  label?: string;
  value?: string;
  delta?: string;
  subtitle?: string;
  className?: string;
}

const BAR_HEIGHTS = [35, 55, 45, 70, 60, 88, 100];

export function StatCard({
  label = "Monthly Active Users",
  value = "24,890",
  delta = "+18.4%",
  subtitle = "vs. previous 30 days",
  className = "",
  accentColor,
  cornerRadius,
}: StatCardProps) {
  return (
    <div
      className={`w-full max-w-[300px] rounded-2xl border border-[#dfe2de] bg-white p-4 shadow-xs transition-all duration-200 hover:border-[#625de8]/40 hover:shadow-md dark:border-[#303531] dark:bg-[#181b19] ${className}`}
      style={
        cornerRadius !== undefined ? { borderRadius: `${cornerRadius}px` } : undefined
      }
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#555a57] dark:text-[#b6bcb8]">
          {label}
        </span>
        <span className="rounded-full bg-[#c7f36b]/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#171918] dark:bg-[#c7f36b]/20 dark:text-[#c7f36b]">
          {delta}
        </span>
      </div>

      <div className="mt-2 flex items-end justify-between gap-4">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-[#171918] dark:text-[#f5f7f4]">
            {value}
          </div>
          <p className="mt-1 text-[11px] text-[#7b817d] dark:text-[#818982]">
            {subtitle}
          </p>
        </div>

        <div className="flex h-10 items-end gap-1" aria-hidden="true">
          {BAR_HEIGHTS.map((height, idx) => (
            <span
              key={idx}
              className={`w-1.5 rounded-full transition-all ${
                idx === BAR_HEIGHTS.length - 1
                  ? "bg-[#625de8] dark:bg-[#918df4]"
                  : "bg-[#dcdafe] dark:bg-[#312e65]"
              }`}
              style={{
                height: `${height}%`,
                ...(accentColor
                  ? {
                      backgroundColor:
                        idx === BAR_HEIGHTS.length - 1
                          ? accentColor
                          : `color-mix(in srgb, ${accentColor} 25%, transparent)`,
                    }
                  : {}),
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function StatCardPreview(props: ComponentPreviewProps = {}) {
  return <StatCard {...props} />;
}

export const statCard: ComponentItem = {
  id: "stat-card",
  title: "Stat Card",
  category: "cards",
  description:
    "Minimal analytics KPI card displaying a primary metric, positive growth badge, and clean CSS bar sparkline.",
  tags: ["card", "analytics", "kpi"],
  component: StatCardPreview,
  code: {
    html: `<!-- Stat Card: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div class="w-full max-w-[300px] rounded-2xl border border-[#dfe2de] bg-white p-4 shadow-xs transition-all duration-200 hover:border-[#625de8]/40 hover:shadow-md dark:border-[#303531] dark:bg-[#181b19]">
  <div class="flex items-center justify-between gap-2">
    <span class="text-xs font-medium text-[#555a57] dark:text-[#b6bcb8]">Monthly Active Users</span>
    <span class="rounded-full bg-[#c7f36b]/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#171918] dark:bg-[#c7f36b]/20 dark:text-[#c7f36b]">
      +18.4%
    </span>
  </div>
  <div class="mt-2 flex items-end justify-between gap-4">
    <div>
      <div class="text-2xl font-extrabold tracking-tight text-[#171918] dark:text-[#f5f7f4]">24,890</div>
      <p class="mt-1 text-[11px] text-[#7b817d] dark:text-[#818982]">vs. previous 30 days</p>
    </div>
    <div class="flex h-10 items-end gap-1" aria-hidden="true">
      <span class="w-1.5 rounded-full bg-[#dcdafe] dark:bg-[#312e65]" style="height: 35%"></span>
      <span class="w-1.5 rounded-full bg-[#dcdafe] dark:bg-[#312e65]" style="height: 55%"></span>
      <span class="w-1.5 rounded-full bg-[#dcdafe] dark:bg-[#312e65]" style="height: 45%"></span>
      <span class="w-1.5 rounded-full bg-[#dcdafe] dark:bg-[#312e65]" style="height: 70%"></span>
      <span class="w-1.5 rounded-full bg-[#dcdafe] dark:bg-[#312e65]" style="height: 60%"></span>
      <span class="w-1.5 rounded-full bg-[#dcdafe] dark:bg-[#312e65]" style="height: 88%"></span>
      <span class="w-1.5 rounded-full bg-[#625de8] dark:bg-[#918df4]" style="height: 100%"></span>
    </div>
  </div>
</div>`,

    react: `// React + Tailwind CSS
const BAR_HEIGHTS = [35, 55, 45, 70, 60, 88, 100];

export function StatCard({
  label = "Monthly Active Users",
  value = "24,890",
  delta = "+18.4%",
  subtitle = "vs. previous 30 days",
  className = "",
}: {
  label?: string;
  value?: string;
  delta?: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div
      className={\`w-full max-w-[300px] rounded-2xl border border-[#dfe2de] bg-white p-4 shadow-xs transition-all duration-200 hover:border-[#625de8]/40 hover:shadow-md dark:border-[#303531] dark:bg-[#181b19] \${className}\`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#555a57] dark:text-[#b6bcb8]">{label}</span>
        <span className="rounded-full bg-[#c7f36b]/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#171918] dark:bg-[#c7f36b]/20 dark:text-[#c7f36b]">
          {delta}
        </span>
      </div>
      <div className="mt-2 flex items-end justify-between gap-4">
        <div>
          <div className="text-2xl font-extrabold tracking-tight text-[#171918] dark:text-[#f5f7f4]">{value}</div>
          <p className="mt-1 text-[11px] text-[#7b817d] dark:text-[#818982]">{subtitle}</p>
        </div>
        <div className="flex h-10 items-end gap-1" aria-hidden="true">
          {BAR_HEIGHTS.map((height, idx) => (
            <span
              key={idx}
              className={\`w-1.5 rounded-full transition-all \${
                idx === BAR_HEIGHTS.length - 1
                  ? "bg-[#625de8] dark:bg-[#918df4]"
                  : "bg-[#dcdafe] dark:bg-[#312e65]"
              }\`}
              style={{ height: \`\${height}%\` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}`,
  },
};
