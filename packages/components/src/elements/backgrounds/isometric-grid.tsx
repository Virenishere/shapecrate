import React from "react";
import type { ComponentItem } from "../../types";

export interface IsometricGridProps {
  children?: React.ReactNode;
  className?: string;
}

const ISOMETRIC_STYLE = {
  backgroundImage: [
    "linear-gradient(30deg, rgba(98, 93, 232, 0.16) 1px, transparent 1px)",
    "linear-gradient(-30deg, rgba(98, 93, 232, 0.16) 1px, transparent 1px)",
  ].join(", "),
  backgroundSize: "32px 32px",
};

export function IsometricGrid({
  children,
  className = "",
}: IsometricGridProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={ISOMETRIC_STYLE}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function IsometricGridPreview() {
  return (
    <div
      className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={ISOMETRIC_STYLE}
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
