import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface IsometricGridProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getIsometricStyle(accentColor?: string) {
  const line = accentColor
    ? `color-mix(in srgb, ${accentColor} 18%, transparent)`
    : "rgba(98, 93, 232, 0.16)";
  return {
    backgroundImage: [
      `linear-gradient(30deg, ${line} 1px, transparent 1px)`,
      `linear-gradient(-30deg, ${line} 1px, transparent 1px)`,
    ].join(", "),
    backgroundSize: "32px 32px",
  };
}

export function IsometricGrid({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: IsometricGridProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        ...getIsometricStyle(accentColor),
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      }}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function IsometricGridPreview({
  accentColor,
}: ComponentPreviewProps = {}) {
  return (
    <div
      className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={getIsometricStyle(accentColor)}
    />
  );
}

export const isometricGrid: ComponentItem = {
  id: "isometric-grid",
  title: "Isometric Grid",
  category: "backgrounds",
  description:
    "Crisp 30-degree isometric diamond lattice pattern for architectural diagrams, 3D showcases, and dev tools.",
  tags: ["background", "isometric", "grid", "geometric"],
  component: IsometricGridPreview,
  code: {
    html: `<!-- Isometric Grid: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div
  class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]"
  style="background-image: linear-gradient(30deg, rgba(98, 93, 232, 0.16) 1px, transparent 1px), linear-gradient(-30deg, rgba(98, 93, 232, 0.16) 1px, transparent 1px); background-size: 32px 32px;"
>
  <!-- Your content goes here -->
</div>`,

    react: `// React + Tailwind CSS
export function IsometricGrid({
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
          "linear-gradient(30deg, rgba(98, 93, 232, 0.16) 1px, transparent 1px), linear-gradient(-30deg, rgba(98, 93, 232, 0.16) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
