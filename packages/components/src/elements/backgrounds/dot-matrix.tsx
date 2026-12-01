import React from "react";
import type { ComponentItem } from "../../types";

export interface DotMatrixProps {
  children?: React.ReactNode;
  className?: string;
}

export function DotMatrix({ children, className = "" }: DotMatrixProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(circle, rgba(98, 93, 232, 0.35) 1.25px, transparent 1.25px)",
        backgroundSize: "20px 20px",
      }}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function DotMatrixPreview() {
  return (
    <div
      className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={{
        backgroundImage:
          "radial-gradient(circle, rgba(98, 93, 232, 0.35) 1.25px, transparent 1.25px)",
        backgroundSize: "20px 20px",
      }}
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
