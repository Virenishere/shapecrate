import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface SpotlightGridProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getSpotlightGridStyles(accentColor?: string) {
  const line = accentColor
    ? `color-mix(in srgb, ${accentColor} 24%, transparent)`
    : "rgba(98, 93, 232, 0.24)";
  const glow = accentColor
    ? `color-mix(in srgb, ${accentColor} 22%, transparent)`
    : "rgba(98, 93, 232, 0.22)";
  return {
    grid: {
      backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
      backgroundSize: "28px 28px",
      maskImage:
        "radial-gradient(ellipse 75% 65% at 50% 35%, #000 35%, transparent 100%)",
      WebkitMaskImage:
        "radial-gradient(ellipse 75% 65% at 50% 35%, #000 35%, transparent 100%)",
    },
    glow: {
      background: `radial-gradient(circle at 50% 0%, ${glow} 0%, transparent 60%)`,
    },
  };
}

export function SpotlightGrid({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: SpotlightGridProps) {
  const styles = getSpotlightGridStyles(accentColor);
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={
        cornerRadius !== undefined ? { borderRadius: `${cornerRadius}px` } : undefined
      }
    >
      {/* Masked Grid Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={styles.grid}
      />
      {/* Top Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={styles.glow}
      />
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function SpotlightGridPreview({
  accentColor,
}: ComponentPreviewProps = {}) {
  const styles = getSpotlightGridStyles(accentColor);
  return (
    <div className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={styles.grid}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={styles.glow}
      />
    </div>
  );
}

export const spotlightGrid: ComponentItem = {
  id: "spotlight-grid",
  title: "Spotlight Grid",
  category: "backgrounds",
  description:
    "Radial-masked grid background with a soft top ambient glow that fades naturally at the edges, built for hero sections.",
  tags: ["background", "grid", "spotlight", "hero"],
  component: SpotlightGridPreview,
  code: {
    html: `<!-- Spotlight Grid: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]">
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0"
    style="background-image: linear-gradient(to right, rgba(98, 93, 232, 0.24) 1px, transparent 1px), linear-gradient(to bottom, rgba(98, 93, 232, 0.24) 1px, transparent 1px); background-size: 28px 28px; mask-image: radial-gradient(ellipse 75% 65% at 50% 35%, #000 35%, transparent 100%); -webkit-mask-image: radial-gradient(ellipse 75% 65% at 50% 35%, #000 35%, transparent 100%);"
  ></div>
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0"
    style="background: radial-gradient(circle at 50% 0%, rgba(98, 93, 232, 0.22) 0%, transparent 60%);"
  ></div>
  <div class="relative z-10">
    <!-- Your content goes here -->
  </div>
</div>`,

    react: `// React + Tailwind CSS
export function SpotlightGrid({
  children,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={\`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] \${className}\`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(98, 93, 232, 0.24) 1px, transparent 1px), linear-gradient(to bottom, rgba(98, 93, 232, 0.24) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 35%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 35%, #000 35%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(98, 93, 232, 0.22) 0%, transparent 60%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
