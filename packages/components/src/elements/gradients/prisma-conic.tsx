import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface PrismaConicProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getPrismaConicImage(accentColor?: string) {
  const primary = accentColor
    ? `color-mix(in srgb, ${accentColor} 45%, transparent)`
    : "rgba(98, 93, 232, 0.45)";
  return `conic-gradient(from 135deg at 50% 50%, ${primary} 0deg, rgba(56, 189, 248, 0.38) 110deg, rgba(199, 243, 107, 0.42) 220deg, ${primary} 360deg)`;
}

export function PrismaConic({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: PrismaConicProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 blur-3xl opacity-85"
        style={{ backgroundImage: getPrismaConicImage(accentColor) }}
      />
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function PrismaConicPreview({ accentColor }: ComponentPreviewProps) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#fbfbfa] dark:bg-[#111312] transition-colors">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 blur-3xl opacity-85"
        style={{ backgroundImage: getPrismaConicImage(accentColor) }}
      />
    </div>
  );
}

export const prismaConic: ComponentItem = {
  id: "prisma-conic",
  title: "Prisma Conic",
  category: "gradients",
  description:
    "Diffused architectural conic-gradient sweep combining indigo, cyan, and lime highlights for modern showcase surfaces.",
  tags: ["gradient", "conic", "prism", "blur"],
  component: PrismaConicPreview,
  code: {
    html: `<!-- Prisma Conic: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]">
  <div
    aria-hidden="true"
    class="pointer-events-none absolute -inset-12 blur-3xl opacity-85"
    style="background-image: conic-gradient(from 135deg at 50% 50%, rgba(98, 93, 232, 0.45) 0deg, rgba(56, 189, 248, 0.38) 110deg, rgba(199, 243, 107, 0.42) 220deg, rgba(98, 93, 232, 0.45) 360deg);"
  ></div>
  <div class="relative z-10">
    <!-- Your content goes here -->
  </div>
</div>`,

    react: `// React + Tailwind CSS
export function PrismaConic({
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
        className="pointer-events-none absolute -inset-12 blur-3xl opacity-85"
        style={{
          backgroundImage:
            "conic-gradient(from 135deg at 50% 50%, rgba(98, 93, 232, 0.45) 0deg, rgba(56, 189, 248, 0.38) 110deg, rgba(199, 243, 107, 0.42) 220deg, rgba(98, 93, 232, 0.45) 360deg)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
