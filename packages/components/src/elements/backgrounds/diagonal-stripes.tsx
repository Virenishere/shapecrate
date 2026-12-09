import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface DiagonalStripesProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getStripesStyle(accentColor?: string) {
  const stripe = accentColor
    ? `color-mix(in srgb, ${accentColor} 18%, transparent)`
    : "rgba(98, 93, 232, 0.16)";
  return {
    backgroundImage: `repeating-linear-gradient(-45deg, ${stripe} 0px, ${stripe} 1px, transparent 1px, transparent 12px)`,
  };
}

export function DiagonalStripes({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: DiagonalStripesProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        ...getStripesStyle(accentColor),
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      }}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function DiagonalStripesPreview({
  accentColor,
}: ComponentPreviewProps = {}) {
  return (
    <div
      className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={getStripesStyle(accentColor)}
    />
  );
}

export const diagonalStripes: ComponentItem = {
  id: "diagonal-stripes",
  title: "Diagonal Stripes",
  category: "backgrounds",
  description:
    "Minimal 45-degree repeating hairline diagonal stripes for callout banners, placeholder regions, and editorial layouts.",
  tags: ["background", "stripes", "pattern"],
  component: DiagonalStripesPreview,
  code: {
    html: `<!-- Diagonal Stripes: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div
  class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]"
  style="background-image: repeating-linear-gradient(-45deg, rgba(98, 93, 232, 0.16) 0px, rgba(98, 93, 232, 0.16) 1px, transparent 1px, transparent 12px);"
>
  <!-- Your content goes here -->
</div>`,

    react: `// React + Tailwind CSS
export function DiagonalStripes({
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
          "repeating-linear-gradient(-45deg, rgba(98, 93, 232, 0.16) 0px, rgba(98, 93, 232, 0.16) 1px, transparent 1px, transparent 12px)",
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
