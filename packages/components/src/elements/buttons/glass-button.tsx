import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

export function GlassButton({
  children = "Explore v2.0",
  className = "",
  accentColor,
  cornerRadius,
  style,
  ...props
}: GlassButtonProps) {
  return (
    <button
      type="button"
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#dfe2de] bg-white/75 px-5 py-2.5 text-sm font-semibold text-[#171918] shadow-xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#625de8]/45 hover:bg-white hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#625de8] dark:border-white/15 dark:bg-white/10 dark:text-[#f5f7f4] dark:hover:border-white/30 dark:hover:bg-white/15 ${className}`}
      style={{
        ...(accentColor
          ? { borderColor: `color-mix(in srgb, ${accentColor} 45%, transparent)` }
          : {}),
        ...(cornerRadius !== undefined ? { borderRadius: `${cornerRadius}px` } : {}),
        ...style,
      }}
      {...props}
    >
      <span
        aria-hidden="true"
        className="size-2 rounded-full bg-[#625de8] shadow-[0_0_8px_rgba(98,93,232,0.65)] transition-transform duration-200 group-hover:scale-125"
        style={
          accentColor
            ? {
                backgroundColor: accentColor,
                boxShadow: `0 0 8px ${accentColor}`,
              }
            : undefined
        }
      />
      <span>{children}</span>
      <svg
        className="size-3.5 text-[#555a57] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#b6bcb8]"
        width={14}
        height={14}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
    </button>
  );
}

export function GlassButtonPreview(props: ComponentPreviewProps = {}) {
  return <GlassButton {...props} />;
}

export const glassButton: ComponentItem = {
  id: "glass-button",
  title: "Glass Pill Button",
  category: "buttons",
  description:
    "Frosted translucent glass pill button with backdrop-filter blur, glowing status dot, and subtle hover lift.",
  tags: ["button", "glass", "pill", "backdrop"],
  component: GlassButtonPreview,
  code: {
    html: `<!-- Glass Pill Button: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<button
  type="button"
  class="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#dfe2de] bg-white/75 px-5 py-2.5 text-sm font-semibold text-[#171918] shadow-xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#625de8]/45 hover:bg-white hover:shadow-md active:scale-[0.98] dark:border-white/15 dark:bg-white/10 dark:text-[#f5f7f4] dark:hover:border-white/30 dark:hover:bg-white/15"
>
  <span aria-hidden="true" class="size-2 rounded-full bg-[#625de8] shadow-[0_0_8px_rgba(98,93,232,0.65)] transition-transform duration-200 group-hover:scale-125"></span>
  <span>Explore v2.0</span>
  <svg class="size-3.5 text-[#555a57] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#b6bcb8]" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="m9 18 6-6-6-6" />
  </svg>
</button>`,

    react: `// React + Tailwind CSS
export function GlassButton({
  children = "Explore v2.0",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={\`group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#dfe2de] bg-white/75 px-5 py-2.5 text-sm font-semibold text-[#171918] shadow-xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#625de8]/45 hover:bg-white hover:shadow-md active:scale-[0.98] dark:border-white/15 dark:bg-white/10 dark:text-[#f5f7f4] dark:hover:border-white/30 dark:hover:bg-white/15 \${className}\`}
      {...props}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-[#625de8] shadow-[0_0_8px_rgba(98,93,232,0.65)] transition-transform duration-200 group-hover:scale-125" />
      <span>{children}</span>
      <svg className="size-3.5 text-[#555a57] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#b6bcb8]" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m9 18 6-6-6-6" />
      </svg>
    </button>
  );
}`,
  },
};
