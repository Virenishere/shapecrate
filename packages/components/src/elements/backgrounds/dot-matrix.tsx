import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface DotMatrixProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getDotMatrixStyle(accentColor?: string) {
  const dot = accentColor
    ? `color-mix(in srgb, ${accentColor} 38%, transparent)`
    : "rgba(98, 93, 232, 0.35)";
  return {
    backgroundImage: `radial-gradient(circle, ${dot} 1.25px, transparent 1.25px)`,
    backgroundSize: "20px 20px",
  };
}

export function DotMatrix({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: DotMatrixProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        ...getDotMatrixStyle(accentColor),
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      }}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function DotMatrixPreview({ accentColor }: ComponentPreviewProps = {}) {
  return (
    <div
      className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={getDotMatrixStyle(accentColor)}
    />
  );
}

export const dotMatrix: ComponentItem = {
  id: "dot-matrix",
  title: "Dot Matrix",
  category: "backgrounds",
  description:
    "Crisp repeating dot-matrix canvas background ideal for interactive playgrounds, SaaS cards, and clean landing sections.",
  tags: ["background", "dots", "matrix"],
  component: DotMatrixPreview,
  code: {
    html: `<!-- Dot Matrix: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div
  class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]"
  style="background-image: radial-gradient(circle, rgba(98, 93, 232, 0.35) 1.25px, transparent 1.25px); background-size: 20px 20px;"
>
  <!-- Your content goes here -->
</div>`,

    react: `// React + Tailwind CSS
export function DotMatrix({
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
          "radial-gradient(circle, rgba(98, 93, 232, 0.35) 1.25px, transparent 1.25px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
