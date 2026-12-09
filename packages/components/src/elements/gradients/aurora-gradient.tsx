import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface AuroraGradientProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getAuroraBackgroundImage(accentColor?: string) {
  const stop = accentColor
    ? `color-mix(in srgb, ${accentColor} 55%, transparent)`
    : "rgba(52, 211, 153, 0.55)";
  return `${
    `radial-gradient(circle at 15% 25%, ${stop} 0%, transparent 48%), `
  }radial-gradient(circle at 85% 25%, rgba(96, 165, 250, 0.55) 0%, transparent 48%), radial-gradient(circle at 50% 85%, rgba(167, 139, 250, 0.45) 0%, transparent 55%)`;
}

export function AuroraGradient({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: AuroraGradientProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        backgroundImage: getAuroraBackgroundImage(accentColor),
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      }}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function AuroraGradientPreview({ accentColor }: ComponentPreviewProps) {
  return (
    <div
      className="absolute inset-0 w-full h-full bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={{
        backgroundImage: getAuroraBackgroundImage(accentColor),
      }}
    />
  );
}

export const auroraGradient: ComponentItem = {
  id: "aurora-gradient",
  title: "Aurora Gradient",
  category: "gradients",
  description:
    "Vibrant, organic multi-color aurora gradient blending emerald, sky blue, and violet for hero banners and featured cards.",
  tags: ["gradient", "aurora", "hero", "colorful"],
  component: AuroraGradientPreview,
  code: {
    html: `<!-- Aurora Gradient: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div
  class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]"
  style="background-image: radial-gradient(circle at 15% 25%, rgba(52, 211, 153, 0.55) 0%, transparent 48%), radial-gradient(circle at 85% 25%, rgba(96, 165, 250, 0.55) 0%, transparent 48%), radial-gradient(circle at 50% 85%, rgba(167, 139, 250, 0.45) 0%, transparent 55%);"
>
  <!-- Your content goes here -->
</div>`,

    react: `// React + Tailwind CSS
export function AuroraGradient({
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
          "radial-gradient(circle at 15% 25%, rgba(52, 211, 153, 0.55) 0%, transparent 48%), radial-gradient(circle at 85% 25%, rgba(96, 165, 250, 0.55) 0%, transparent 48%), radial-gradient(circle at 50% 85%, rgba(167, 139, 250, 0.45) 0%, transparent 55%)",
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
