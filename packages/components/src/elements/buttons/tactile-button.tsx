import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface TactileButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

export function TactileButton({
  children = "Launch app",
  className = "",
  accentColor,
  cornerRadius,
  style,
  ...props
}: TactileButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-xl border border-b-4 border-[#4641b8] border-t-[#7d79ef] border-x-[#5651d6] bg-[#625de8] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_14px_rgba(98,93,232,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-150 hover:brightness-105 active:translate-y-[2px] active:border-b-2 active:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#625de8] ${className}`}
      style={{
        ...(accentColor
          ? {
              backgroundColor: accentColor,
              borderColor: `color-mix(in srgb, ${accentColor} 80%, #000000)`,
              borderBottomColor: `color-mix(in srgb, ${accentColor} 68%, #000000)`,
              boxShadow: `0 6px 14px color-mix(in srgb, ${accentColor} 25%, transparent), inset 0 1px 0 rgba(255,255,255,0.2)`,
            }
          : {}),
        ...(cornerRadius !== undefined ? { borderRadius: `${cornerRadius}px` } : {}),
        ...style,
      }}
      {...props}
    >
      <svg
        className="size-4"
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      </svg>
      <span>{children}</span>
    </button>
  );
}

export function TactileButtonPreview(props: ComponentPreviewProps = {}) {
  return <TactileButton {...props} />;
}

export const tactileButton: ComponentItem = {
  id: "tactile-button",
  title: "Tactile 3D Button",
  category: "buttons",
  description:
    "Physical push-down 3D button with crisp bevel lighting and mechanical keycap press response.",
  tags: ["button", "3d", "tactile", "interactive"],
  component: TactileButtonPreview,
  code: {
    html: `<!-- Tactile 3D Button: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<button
  type="button"
  class="inline-flex items-center justify-center gap-2 rounded-xl border border-b-4 border-[#4641b8] border-t-[#7d79ef] border-x-[#5651d6] bg-[#625de8] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_14px_rgba(98,93,232,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-150 hover:brightness-105 active:translate-y-[2px] active:border-b-2 active:shadow-sm"
>
  <svg class="size-4" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
  </svg>
  <span>Launch app</span>
</button>`,

    react: `// React + Tailwind CSS
export function TactileButton({
  children = "Launch app",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={\`inline-flex items-center justify-center gap-2 rounded-xl border border-b-4 border-[#4641b8] border-t-[#7d79ef] border-x-[#5651d6] bg-[#625de8] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_14px_rgba(98,93,232,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-150 hover:brightness-105 active:translate-y-[2px] active:border-b-2 active:shadow-sm \${className}\`}
      {...props}
    >
      <svg className="size-4" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      </svg>
      <span>{children}</span>
    </button>
  );
}`,
  },
};
