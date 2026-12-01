import React from "react";
import type { ComponentItem } from "../../types";

export interface RadialDotsProps {
  children?: React.ReactNode;
  className?: string;
}

const RADIAL_DOTS_MASK = {
  backgroundImage:
    "radial-gradient(circle, rgba(98, 93, 232, 0.42) 1.5px, transparent 1.5px)",
  backgroundSize: "18px 18px",
  maskImage:
    "radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)",
};

export function RadialDots({ children, className = "" }: RadialDotsProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={RADIAL_DOTS_MASK}
      />
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function RadialDotsPreview() {
  return (
    <div className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={RADIAL_DOTS_MASK}
      />
    </div>
  );
}

export const radialDots: ComponentItem = {
  id: "radial-dots",
  title: "Radial Fade Dots",
  category: "backgrounds",
  description:
    "Focused dot-matrix canvas with a smooth radial vignette mask that softly fades outward from the center.",
  tags: ["background", "dots", "radial", "vignette"],
  component: RadialDotsPreview,
  code: {
    html: `<!-- Radial Fade Dots: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]">
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0"
    style="background-image: radial-gradient(circle, rgba(98, 93, 232, 0.42) 1.5px, transparent 1.5px); background-size: 18px 18px; mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%); -webkit-mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%);"
  ></div>
  <div class="relative z-10">
    <!-- Your content goes here -->
  </div>
</div>`,

    react: `// React + Tailwind CSS
export function RadialDots({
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
            "radial-gradient(circle, rgba(98, 93, 232, 0.42) 1.5px, transparent 1.5px)",
          backgroundSize: "18px 18px",
          maskImage:
            "radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
