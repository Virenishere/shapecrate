import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface OutlineButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ComponentPreviewProps {
  children?: React.ReactNode;
  className?: string;
}

export function OutlineButton({
  children = "Read documentation",
  className = "",
  accentColor,
  cornerRadius,
  style,
  ...props
}: OutlineButtonProps) {
  return (
    <button
      type="button"
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border-[1.5px] border-[#625de8] px-5 py-2.5 text-sm font-semibold text-[#625de8] transition-all duration-200 hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#625de8] dark:border-[#918df4] dark:text-[#918df4] dark:hover:border-[#625de8] dark:hover:text-white ${className}`}
      style={{
        ...(accentColor
          ? { borderColor: accentColor, color: accentColor }
          : {}),
        ...(cornerRadius !== undefined ? { borderRadius: `${cornerRadius}px` } : {}),
        ...style,
      }}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#625de8] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={accentColor ? { backgroundColor: accentColor } : undefined}
      />
      <span className="relative z-10 transition-colors duration-200 group-hover:text-white">
        {children}
      </span>
      <svg
        className="relative z-10 size-4 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white"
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
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </button>
  );
}

export function OutlineButtonPreview(props: ComponentPreviewProps = {}) {
  return <OutlineButton {...props} />;
}

export const outlineButton: ComponentItem = {
  id: "outline-button",
  title: "Outline Slide Button",
  category: "buttons",
  description:
    "Clean bordered secondary CTA button that smoothly fills with accent color and slides its arrow icon on hover.",
  tags: ["button", "outline", "secondary", "cta"],
  component: OutlineButtonPreview,
  code: {
    html: `<!-- Outline Slide Button: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<button
  type="button"
  class="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border-[1.5px] border-[#625de8] px-5 py-2.5 text-sm font-semibold text-[#625de8] transition-all duration-200 hover:text-white active:scale-[0.98] dark:border-[#918df4] dark:text-[#918df4] dark:hover:border-[#625de8] dark:hover:text-white"
>
  <span aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[#625de8] opacity-0 transition-opacity duration-200 group-hover:opacity-100"></span>
  <span class="relative z-10 transition-colors duration-200 group-hover:text-white">Read documentation</span>
  <svg class="relative z-10 size-4 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
</button>`,

    react: `// React + Tailwind CSS
export function OutlineButton({
  children = "Read documentation",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={\`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border-[1.5px] border-[#625de8] px-5 py-2.5 text-sm font-semibold text-[#625de8] transition-all duration-200 hover:text-white active:scale-[0.98] dark:border-[#918df4] dark:text-[#918df4] dark:hover:border-[#625de8] dark:hover:text-white \${className}\`}
      {...props}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#625de8] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      <span className="relative z-10 transition-colors duration-200 group-hover:text-white">{children}</span>
      <svg className="relative z-10 size-4 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </button>
  );
}`,
  },
};
