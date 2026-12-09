import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface RadialSpotlightProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getRadialSpotlightImage(accentColor?: string) {
  const c1 = accentColor
    ? `color-mix(in srgb, ${accentColor} 65%, transparent)`
    : "rgba(147, 130, 245, 0.65)";
  const c2 = accentColor
    ? `color-mix(in srgb, ${accentColor} 40%, transparent)`
    : "rgba(167, 139, 250, 0.4)";
  const c3 = accentColor
    ? `color-mix(in srgb, ${accentColor} 15%, transparent)`
    : "rgba(98, 93, 232, 0.15)";
  return `radial-gradient(circle at 50% 50%, ${c1} 0%, ${c2} 30%, ${c3} 50%, transparent 70%)`;
}

export function RadialSpotlight({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: RadialSpotlightProps) {
  return (
    <div
      className={`relative flex min-h-[320px] w-full items-center justify-center overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        backgroundImage: getRadialSpotlightImage(accentColor),
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      }}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function RadialSpotlightPreview({ accentColor }: ComponentPreviewProps) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={{
        backgroundImage: getRadialSpotlightImage(accentColor),
      }}
    />
  );
}

export const radialSpotlight: ComponentItem = {
  id: "radial-spotlight",
  title: "Radial Spotlight",
  category: "gradients",
  description:
    "Focused circular radial gradient spotlight crafted for centered card backdrops and hero callouts.",
  tags: ["gradient", "radial", "spotlight", "hero"],
  component: RadialSpotlightPreview,
  code: {
    html: `<!-- Radial Spotlight: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div
  class="relative flex min-h-[320px] w-full items-center justify-center overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]"
  style="background-image: radial-gradient(circle at 50% 50%, rgba(147, 130, 245, 0.65) 0%, rgba(167, 139, 250, 0.4) 30%, rgba(98, 93, 232, 0.15) 50%, transparent 70%);"
>
  <!-- Your content goes here -->
</div>`,

    react: `// React + Tailwind CSS
export function RadialSpotlight({
  children,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={\`relative flex min-h-[320px] w-full items-center justify-center overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] \${className}\`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 50%, rgba(147, 130, 245, 0.65) 0%, rgba(167, 139, 250, 0.4) 30%, rgba(98, 93, 232, 0.15) 50%, transparent 70%)",
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
