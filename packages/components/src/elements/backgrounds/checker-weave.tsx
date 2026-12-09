import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface CheckerWeaveProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getCheckerStyle(accentColor?: string) {
  const tile = accentColor
    ? `color-mix(in srgb, ${accentColor} 11%, transparent)`
    : "rgba(98, 93, 232, 0.1)";
  return {
    backgroundImage: `conic-gradient(${tile} 90deg, transparent 90deg 180deg, ${tile} 180deg 270deg, transparent 270deg)`,
    backgroundSize: "24px 24px",
  };
}

export function CheckerWeave({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: CheckerWeaveProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        ...getCheckerStyle(accentColor),
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      }}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function CheckerWeavePreview({
  accentColor,
}: ComponentPreviewProps = {}) {
  return (
    <div
      className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={getCheckerStyle(accentColor)}
    />
  );
}

export const checkerWeave: ComponentItem = {
  id: "checker-weave",
  title: "Subtle Checker",
  category: "backgrounds",
  description:
    "Clean alternating micro-checkerboard backdrop using pure CSS conic-gradient for design canvases and previews.",
  tags: ["background", "checker", "canvas", "pattern"],
  component: CheckerWeavePreview,
  code: {
    html: `<!-- Subtle Checker: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div
  class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]"
  style="background-image: conic-gradient(rgba(98, 93, 232, 0.1) 90deg, transparent 90deg 180deg, rgba(98, 93, 232, 0.1) 180deg 270deg, transparent 270deg); background-size: 24px 24px;"
>
  <!-- Your content goes here -->
</div>`,

    react: `// React + Tailwind CSS
export function CheckerWeave({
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
          "conic-gradient(rgba(98, 93, 232, 0.1) 90deg, transparent 90deg 180deg, rgba(98, 93, 232, 0.1) 180deg 270deg, transparent 270deg)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
