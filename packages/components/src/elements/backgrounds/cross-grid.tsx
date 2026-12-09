import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface CrossGridProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getBlueprintStyle(accentColor?: string) {
  const major = accentColor
    ? `color-mix(in srgb, ${accentColor} 22%, transparent)`
    : "rgba(98, 93, 232, 0.22)";
  const minor = accentColor
    ? `color-mix(in srgb, ${accentColor} 10%, transparent)`
    : "rgba(98, 93, 232, 0.1)";
  return {
    backgroundImage: [
      `linear-gradient(to right, ${major} 1px, transparent 1px)`,
      `linear-gradient(to bottom, ${major} 1px, transparent 1px)`,
      `linear-gradient(to right, ${minor} 1px, transparent 1px)`,
      `linear-gradient(to bottom, ${minor} 1px, transparent 1px)`,
    ].join(", "),
    backgroundSize: "80px 80px, 80px 80px, 20px 20px, 20px 20px",
  };
}

export function CrossGrid({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: CrossGridProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        ...getBlueprintStyle(accentColor),
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      }}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function CrossGridPreview({ accentColor }: ComponentPreviewProps = {}) {
  return (
    <div
      className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={getBlueprintStyle(accentColor)}
    />
  );
}

export const crossGrid: ComponentItem = {
  id: "cross-grid",
  title: "Blueprint Grid",
  category: "backgrounds",
  description:
    "Layered major and minor architectural graph-paper grid for developer docs, engineering specs, and technical layouts.",
  tags: ["background", "blueprint", "graph"],
  component: CrossGridPreview,
  code: {
    html: `<!-- Blueprint Grid: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div
  class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]"
  style="background-image: linear-gradient(to right, rgba(98, 93, 232, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(98, 93, 232, 0.22) 1px, transparent 1px), linear-gradient(to right, rgba(98, 93, 232, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(98, 93, 232, 0.1) 1px, transparent 1px); background-size: 80px 80px, 80px 80px, 20px 20px, 20px 20px;"
>
  <!-- Your content goes here -->
</div>`,

    react: `// React + Tailwind CSS
export function BlueprintGrid({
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
          "linear-gradient(to right, rgba(98, 93, 232, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(98, 93, 232, 0.22) 1px, transparent 1px), linear-gradient(to right, rgba(98, 93, 232, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(98, 93, 232, 0.1) 1px, transparent 1px)",
        backgroundSize: "80px 80px, 80px 80px, 20px 20px, 20px 20px",
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
