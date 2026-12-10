import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface OceanicMeshProps extends ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

function getOceanicMeshImage(accentColor?: string) {
  const c1 = accentColor
    ? `color-mix(in srgb, ${accentColor} 48%, transparent)`
    : "rgba(20, 184, 166, 0.45)";
  return `${
    `radial-gradient(circle at 20% 20%, ${c1} 0%, transparent 48%), `
  }radial-gradient(circle at 82% 30%, rgba(59, 130, 246, 0.45) 0%, transparent 48%), radial-gradient(circle at 48% 88%, rgba(98, 93, 232, 0.35) 0%, transparent 55%)`;
}

export function OceanicMesh({
  children,
  className = "",
  accentColor,
  cornerRadius,
}: OceanicMeshProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={{
        backgroundImage: getOceanicMeshImage(accentColor),
        borderRadius: cornerRadius !== undefined ? `${cornerRadius}px` : undefined,
      }}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function OceanicMeshPreview({ accentColor }: ComponentPreviewProps) {
  return (
    <div
      className="absolute inset-0 w-full h-full bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={{
        backgroundImage: getOceanicMeshImage(accentColor),
      }}
    />
  );
}

export const oceanicMesh: ComponentItem = {
  id: "oceanic-mesh",
  title: "Oceanic Mesh",
  category: "gradients",
  description:
    "Cool multi-stop oceanic gradient blending seafoam teal, azure blue, and crisp indigo for cloud dashboards and SaaS heroes.",
  tags: ["gradient", "oceanic", "teal", "mesh"],
  component: OceanicMeshPreview,
  code: {
    html: `<!-- Oceanic Mesh: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div
  class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]"
  style="background-image: radial-gradient(circle at 20% 20%, rgba(20, 184, 166, 0.45) 0%, transparent 48%), radial-gradient(circle at 82% 30%, rgba(59, 130, 246, 0.45) 0%, transparent 48%), radial-gradient(circle at 48% 88%, rgba(98, 93, 232, 0.35) 0%, transparent 55%);"
>
  <!-- Your content goes here -->
</div>`,

    react: `// React + Tailwind CSS
export function OceanicMesh({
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
          "radial-gradient(circle at 20% 20%, rgba(20, 184, 166, 0.45) 0%, transparent 48%), radial-gradient(circle at 82% 30%, rgba(59, 130, 246, 0.45) 0%, transparent 48%), radial-gradient(circle at 48% 88%, rgba(98, 93, 232, 0.35) 0%, transparent 55%)",
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
