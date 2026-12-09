import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface GlassPanelProps extends ComponentPreviewProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export function GlassPanel({
  title = "Frosted Glass",
  subtitle = "Backdrop blur with crisp translucent border",
  className = "",
  accentColor,
  cornerRadius,
}: GlassPanelProps) {
  return (
    <div className="relative flex items-center justify-center p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-3 -top-2 size-20 rounded-full bg-[#625de8]/45 blur-xl"
        style={
          accentColor
            ? { backgroundColor: `color-mix(in srgb, ${accentColor} 45%, transparent)` }
            : undefined
        }
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -right-3 size-20 rounded-full bg-[#c7f36b]/45 blur-xl"
      />
      <div
        className={`relative w-full max-w-[260px] rounded-2xl border border-white/50 bg-white/60 p-4 shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-white/75 dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/15 ${className}`}
        style={
          cornerRadius !== undefined ? { borderRadius: `${cornerRadius}px` } : undefined
        }
      >
        <div
          className="text-xs font-semibold uppercase tracking-wider text-[#625de8] dark:text-[#c7f36b]"
          style={accentColor ? { color: accentColor } : undefined}
        >
          Glassmorphism
        </div>
        <div className="mt-1 text-sm font-bold text-[#171918] dark:text-[#f5f7f4]">
          {title}
        </div>
        <p className="mt-1 text-xs text-[#555a57] dark:text-[#b6bcb8]">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

export function GlassPanelPreview(props: ComponentPreviewProps = {}) {
  return <GlassPanel {...props} />;
}

export const glassPanel: ComponentItem = {
  id: "glass-panel",
  title: "Frosted Glass",
  category: "effects",
  description:
    "Translucent glassmorphism panel with backdrop-filter blur and soft ambient light refraction.",
  tags: ["effect", "glass", "blur"],
  component: GlassPanelPreview,
  code: {
    html: `<!-- Frosted Glass: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div class="relative flex items-center justify-center p-4">
  <div aria-hidden="true" class="pointer-events-none absolute -left-3 -top-2 size-20 rounded-full bg-[#625de8]/45 blur-xl"></div>
  <div aria-hidden="true" class="pointer-events-none absolute -bottom-2 -right-3 size-20 rounded-full bg-[#c7f36b]/45 blur-xl"></div>
  <div class="relative w-full max-w-[260px] rounded-2xl border border-white/50 bg-white/60 p-4 shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-white/75 dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/15">
    <div class="text-xs font-semibold uppercase tracking-wider text-[#625de8] dark:text-[#c7f36b]">Glassmorphism</div>
    <div class="mt-1 text-sm font-bold text-[#171918] dark:text-[#f5f7f4]">Frosted Glass</div>
    <p class="mt-1 text-xs text-[#555a57] dark:text-[#b6bcb8]">Backdrop blur with crisp translucent border</p>
  </div>
</div>`,

    react: `// React + Tailwind CSS
export function GlassPanel({
  title = "Frosted Glass",
  subtitle = "Backdrop blur with crisp translucent border",
  className = "",
}: {
  title?: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className="relative flex items-center justify-center p-4">
      <div aria-hidden="true" className="pointer-events-none absolute -left-3 -top-2 size-20 rounded-full bg-[#625de8]/45 blur-xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-3 size-20 rounded-full bg-[#c7f36b]/45 blur-xl" />
      <div
        className={\`relative w-full max-w-[260px] rounded-2xl border border-white/50 bg-white/60 p-4 shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-white/75 dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/15 \${className}\`}
      >
        <div className="text-xs font-semibold uppercase tracking-wider text-[#625de8] dark:text-[#c7f36b]">Glassmorphism</div>
        <div className="mt-1 text-sm font-bold text-[#171918] dark:text-[#f5f7f4]">{title}</div>
        <p className="mt-1 text-xs text-[#555a57] dark:text-[#b6bcb8]">{subtitle}</p>
      </div>
    </div>
  );
}`,
  },
};
