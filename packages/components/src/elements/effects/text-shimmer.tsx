import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface TextShimmerProps extends ComponentPreviewProps {
  text?: string;
  className?: string;
}

export function TextShimmer({
  text = "Introducing Shapecrate v2",
  className = "",
  accentColor,
  cornerRadius,
}: TextShimmerProps) {
  return (
    <div
      className="inline-flex items-center rounded-full border border-[#dfe2de] bg-white px-4 py-2 shadow-2xs dark:border-[#303531] dark:bg-[#181b19]"
      style={
        cornerRadius !== undefined ? { borderRadius: `${cornerRadius}px` } : undefined
      }
    >
      <span
        className={`bg-[linear-gradient(110deg,#555a57,42%,#625de8,50%,#555a57,58%)] bg-[length:220%_100%] bg-clip-text text-sm font-bold tracking-tight text-transparent dark:bg-[linear-gradient(110deg,#b6bcb8,42%,#ffffff,50%,#b6bcb8,58%)] ${className}`}
        style={{
          animation: "text-shimmer 2.8s linear infinite",
          ...(accentColor
            ? {
                backgroundImage: `linear-gradient(110deg, #6b7280 42%, ${accentColor} 50%, #6b7280 58%)`,
              }
            : {}),
        }}
      >
        {text}
      </span>
    </div>
  );
}

export function TextShimmerPreview(props: ComponentPreviewProps = {}) {
  return <TextShimmer {...props} />;
}

export const textShimmer: ComponentItem = {
  id: "text-shimmer",
  title: "Text Shimmer",
  category: "effects",
  description:
    "Animated metallic light-sweep effect across typography for announcement pills, AI states, and hero badges.",
  tags: ["effect", "shimmer", "text", "animation"],
  component: TextShimmerPreview,
  code: {
    html: `<!-- Text Shimmer: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<style>
  @keyframes text-shimmer {
    0% { background-position: 100% 0; }
    100% { background-position: -100% 0; }
  }
  .text-shimmer {
    background: linear-gradient(110deg, #555a57 42%, #625de8 50%, #555a57 58%);
    background-size: 220% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: text-shimmer 2.8s linear infinite;
  }
</style>

<div class="inline-flex items-center rounded-full border border-[#dfe2de] bg-white px-4 py-2 shadow-2xs dark:border-[#303531] dark:bg-[#181b19]">
  <span class="text-shimmer text-sm font-bold tracking-tight">
    Introducing Shapecrate v2
  </span>
</div>`,

    react: `// React + Tailwind CSS (add @keyframes text-shimmer to your CSS)
export function TextShimmer({
  text = "Introducing Shapecrate v2",
  className = "",
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-[#dfe2de] bg-white px-4 py-2 shadow-2xs dark:border-[#303531] dark:bg-[#181b19]">
      <span
        className={\`bg-[linear-gradient(110deg,#555a57,42%,#625de8,50%,#555a57,58%)] bg-[length:220%_100%] bg-clip-text text-sm font-bold tracking-tight text-transparent dark:bg-[linear-gradient(110deg,#b6bcb8,42%,#ffffff,50%,#b6bcb8,58%)] \${className}\`}
        style={{ animation: "text-shimmer 2.8s linear infinite" }}
      >
        {text}
      </span>
    </div>
  );
}`,
  },
};
