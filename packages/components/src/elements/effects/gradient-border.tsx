import React from "react";
import type { ComponentItem } from "../../types";

export interface GradientBorderProps {
  title?: string;
  description?: string;
  className?: string;
}

export function GradientBorder({
  title = "Iridescent Frame",
  description = "Crisp multi-stop gradient border with subtle ambient glow.",
  className = "",
}: GradientBorderProps) {
  return (
    <div
      className={`group relative w-full max-w-[270px] rounded-2xl bg-gradient-to-r from-[#625de8] via-[#a855f7] to-[#c7f36b] p-[1.5px] shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#625de8]/20 ${className}`}
    >
      <div className="rounded-[14.5px] bg-white p-4 dark:bg-[#181b19]">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#625de8] dark:text-[#918df4]">
          HIGHLIGHT
        </span>
        <h3 className="mt-1 text-sm font-bold text-[#171918] dark:text-[#f5f7f4]">
          {title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[#555a57] dark:text-[#b6bcb8]">
          {description}
        </p>
      </div>
    </div>
  );
}

export function GradientBorderPreview() {
  return <GradientBorder />;
}

export const gradientBorder: ComponentItem = {
  id: "gradient-border",
  title: "Gradient Border",
  category: "effects",
  description:
    "Sharp 1.5px iridescent gradient border wrapper with subtle hover bloom for featured callouts and cards.",
  tags: ["effect", "border", "gradient"],
  component: GradientBorderPreview,
  code: {
    html: `<!-- Gradient Border: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div class="group relative w-full max-w-[270px] rounded-2xl bg-gradient-to-r from-[#625de8] via-[#a855f7] to-[#c7f36b] p-[1.5px] shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#625de8]/20">
  <div class="rounded-[14.5px] bg-white p-4 dark:bg-[#181b19]">
    <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#625de8] dark:text-[#918df4]">
      HIGHLIGHT
    </span>
    <h3 class="mt-1 text-sm font-bold text-[#171918] dark:text-[#f5f7f4]">
      Iridescent Frame
    </h3>
    <p class="mt-1 text-xs leading-relaxed text-[#555a57] dark:text-[#b6bcb8]">
      Crisp multi-stop gradient border with subtle ambient glow.
    </p>
  </div>
</div>`,

    react: `// React + Tailwind CSS
export function GradientBorder({
  title = "Iridescent Frame",
  description = "Crisp multi-stop gradient border with subtle ambient glow.",
  className = "",
}: {
  title?: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={\`group relative w-full max-w-[270px] rounded-2xl bg-gradient-to-r from-[#625de8] via-[#a855f7] to-[#c7f36b] p-[1.5px] shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#625de8]/20 \${className}\`}
    >
      <div className="rounded-[14.5px] bg-white p-4 dark:bg-[#181b19]">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#625de8] dark:text-[#918df4]">
          HIGHLIGHT
        </span>
        <h3 className="mt-1 text-sm font-bold text-[#171918] dark:text-[#f5f7f4]">
          {title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[#555a57] dark:text-[#b6bcb8]">
          {description}
        </p>
      </div>
    </div>
  );
}`,
  },
};
