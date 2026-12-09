import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface ConcentricRingsProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getRingsStyle(accentColor?: string) {
  const ring = accentColor
    ? `color-mix(in srgb, ${accentColor} 22%, transparent)`
    : "rgba(98, 93, 232, 0.2)";
  return {
    backgroundImage: `repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 22px, ${ring} 23px, transparent 24px)`,
    maskImage:
      "radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%)",
    WebkitMaskImage:
      "radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%)",
  };
}

export function ConcentricRings({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: ConcentricRingsProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={
        cornerRadius !== undefined ? { borderRadius: `${cornerRadius}px` } : undefined
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={getRingsStyle(accentColor)}
      />
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function ConcentricRingsPreview({
  accentColor,
}: ComponentPreviewProps = {}) {
  return (
    <div className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={getRingsStyle(accentColor)}
      />
    </div>
  );
}

export const concentricRings: ComponentItem = {
  id: "concentric-rings",
  title: "Concentric Rings",
  category: "backgrounds",
  description:
    "Repeating orbital radar rings radiating from the center with a smooth vignette fade at the outer edges.",
  tags: ["background", "rings", "radar", "orbital"],
  component: ConcentricRingsPreview,
  code: {
    html: `<!-- Concentric Rings: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]">
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0"
    style="background-image: repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 22px, rgba(98, 93, 232, 0.2) 23px, transparent 24px); mask-image: radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%); -webkit-mask-image: radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%);"
  ></div>
  <div class="relative z-10">
    <!-- Your content goes here -->
  </div>
</div>`,

    react: `// React + Tailwind CSS
export function ConcentricRings({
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
            "repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 22px, rgba(98, 93, 232, 0.2) 23px, transparent 24px)",
          maskImage:
            "radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
