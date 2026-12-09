import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface SunsetGlowProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getSunsetBackgroundImage(accentColor?: string) {
  const c1 = accentColor
    ? `color-mix(in srgb, ${accentColor} 50%, transparent)`
    : "rgba(251, 113, 133, 0.48)";
  return `${
    `radial-gradient(circle at 20% 25%, ${c1} 0%, transparent 48%), `
  }radial-gradient(circle at 80% 35%, rgba(251, 146, 60, 0.45) 0%, transparent 48%), radial-gradient(circle at 50% 90%, rgba(250, 204, 21, 0.35) 0%, transparent 52%)`;
}

export function SunsetGlow({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: SunsetGlowProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        backgroundImage: getSunsetBackgroundImage(accentColor),
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      }}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function SunsetGlowPreview({ accentColor }: ComponentPreviewProps) {
  return (
    <div
      className="absolute inset-0 w-full h-full bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={{
        backgroundImage: getSunsetBackgroundImage(accentColor),
      }}
    />
  );
}

export const sunsetGlow: ComponentItem = {
  id: "sunset-glow",
  title: "Warm Sunset Glow",
  category: "gradients",
  description:
    "Smooth warm coral, tangerine, and soft amber radial gradient blend designed for expressive hero headers and launch cards.",
  tags: ["gradient", "sunset", "warm", "hero"],
  component: SunsetGlowPreview,
  code: {
    html: `<!-- Warm Sunset Glow: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div
  class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]"
  style="background-image: radial-gradient(circle at 20% 25%, rgba(251, 113, 133, 0.48) 0%, transparent 48%), radial-gradient(circle at 80% 35%, rgba(251, 146, 60, 0.45) 0%, transparent 48%), radial-gradient(circle at 50% 90%, rgba(250, 204, 21, 0.35) 0%, transparent 52%);"
>
  <!-- Your content goes here -->
</div>`,

    react: `// React + Tailwind CSS
export function SunsetGlow({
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
          "radial-gradient(circle at 20% 25%, rgba(251, 113, 133, 0.48) 0%, transparent 48%), radial-gradient(circle at 80% 35%, rgba(251, 146, 60, 0.45) 0%, transparent 48%), radial-gradient(circle at 50% 90%, rgba(250, 204, 21, 0.35) 0%, transparent 52%)",
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
