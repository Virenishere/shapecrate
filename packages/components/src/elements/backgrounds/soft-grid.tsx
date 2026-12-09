import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface SoftGridProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getSoftGridStyle(accentColor?: string) {
  const line = accentColor
    ? `color-mix(in srgb, ${accentColor} 24%, transparent)`
    : "rgba(99, 102, 241, 0.22)";
  return {
    backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
    backgroundSize: "24px 24px",
  };
}

export function SoftGrid({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: SoftGridProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        ...getSoftGridStyle(accentColor),
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      }}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function SoftGridPreview({ accentColor }: ComponentPreviewProps = {}) {
  return (
    <div
      className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={getSoftGridStyle(accentColor)}
    />
  );
}

export const softGrid: ComponentItem = {
  id: "soft-grid",
  title: "Soft Grid",
  category: "backgrounds",
  description:
    "Subtle mathematical square grid pattern for technical dashboards, hero backdrops, and feature sections.",
  tags: ["background", "grid", "pattern"],
  component: SoftGridPreview,
  code: {
    html: `<!-- Soft Grid: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div
  class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]"
  style="background-image: linear-gradient(to right, rgba(99, 102, 241, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.22) 1px, transparent 1px); background-size: 24px 24px;"
>
  <!-- Your content goes here -->
</div>`,

    react: `// React + Tailwind CSS
export function SoftGrid({
  children,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={\`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] \${className}\`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(99, 102, 241, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.22) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
