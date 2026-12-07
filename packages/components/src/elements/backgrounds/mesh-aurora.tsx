import React from "react";
import type { ComponentItem } from "../../types";

export interface MeshAuroraProps {
  children?: React.ReactNode;
  className?: string;
}

const MESH_STYLE = {
  backgroundImage: [
    "radial-gradient(circle at 18% 22%, rgba(98, 93, 232, 0.28) 0%, transparent 45%)",
    "radial-gradient(circle at 82% 20%, rgba(199, 243, 107, 0.26) 0%, transparent 42%)",
    "radial-gradient(circle at 52% 85%, rgba(56, 189, 248, 0.2) 0%, transparent 50%)",
  ].join(", "),
};

export function MeshAurora({ children, className = "" }: MeshAuroraProps) {
  return (
    <div
      className={`relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312] transition-colors ${className}`}
      style={MESH_STYLE}
    >
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}

export function MeshAuroraPreview() {
  return (
    <div
      className="absolute inset-0 bg-[#fbfbfa] dark:bg-[#111312] transition-colors"
      style={MESH_STYLE}
    />
  );
}

export const meshAurora: ComponentItem = {
  id: "mesh-aurora",
  title: "Mesh Aurora",
  category: "backgrounds",
  description:
    "Organic multi-point radial gradient mesh blending violet, lime, and sky highlights for modern hero sections.",
  tags: ["background", "mesh", "aurora", "gradient"],
  component: MeshAuroraPreview,
  code: {
    html: `<!-- Mesh Aurora: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div
  class="relative min-h-[320px] w-full overflow-hidden rounded-3xl bg-[#fbfbfa] dark:bg-[#111312]"
  style="background-image: radial-gradient(circle at 18% 22%, rgba(98, 93, 232, 0.28) 0%, transparent 45%), radial-gradient(circle at 82% 20%, rgba(199, 243, 107, 0.26) 0%, transparent 42%), radial-gradient(circle at 52% 85%, rgba(56, 189, 248, 0.2) 0%, transparent 50%);"
>
  <!-- Your content goes here -->
</div>`,

    react: `// React + Tailwind CSS
export function MeshAurora({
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
          "radial-gradient(circle at 18% 22%, rgba(98, 93, 232, 0.28) 0%, transparent 45%), radial-gradient(circle at 82% 20%, rgba(199, 243, 107, 0.26) 0%, transparent 42%), radial-gradient(circle at 52% 85%, rgba(56, 189, 248, 0.2) 0%, transparent 50%)",
      }}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}`,
  },
};
