import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface HorizonGlowProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getHorizonStyle(accentColor?: string) {
  const c1 = accentColor
    ? `color-mix(in srgb, ${accentColor} 36%, transparent)`
    : "rgba(98, 93, 232, 0.34)";
  const c2 = accentColor
    ? `color-mix(in srgb, ${accentColor} 14%, transparent)`
    : "rgba(145, 141, 244, 0.14)";
  return {
    backgroundImage: `radial-gradient(110% 75% at 50% 100%, ${c1} 0%, ${c2} 42%, transparent 72%)`,
  };
}

export function HorizonGlow({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: HorizonGlowProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        ...getHorizonStyle(accentColor),
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      }}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function HorizonGlowPreview({
  accentColor,
}: ComponentPreviewProps = {}) {
  return (
    <div
      className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={getHorizonStyle(accentColor)}
    />
  );
}

export const horizonGlow: ComponentItem = {
  id: "horizon-glow",
  title: "Horizon Glow",
  category: "backgrounds",
  description:
    "Atmospheric bottom-up radial horizon glow built for product launch banners, footers, and hero callouts.",
  tags: ["background", "glow", "horizon", "hero"],
  component: HorizonGlowPreview,
  code: {
    html: `<!-- Horizon Glow: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div
  class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]"
  style="background-image: radial-gradient(110% 75% at 50% 100%, rgba(98, 93, 232, 0.34) 0%, rgba(145, 141, 244, 0.14) 42%, transparent 72%);"
>
  <!-- Your content goes here -->
</div>`,

    react: `// React + Tailwind CSS
export function HorizonGlow({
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
          "radial-gradient(110% 75% at 50% 100%, rgba(98, 93, 232, 0.34) 0%, rgba(145, 141, 244, 0.14) 42%, transparent 72%)",
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
