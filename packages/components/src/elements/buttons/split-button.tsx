import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface SplitButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ComponentPreviewProps {
  children?: React.ReactNode;
  badge?: string;
  className?: string;
}

export function SplitButton({
  children = "Quick search",
  badge = "⌘K",
  className = "",
  accentColor,
  cornerRadius,
  style,
  ...props
}: SplitButtonProps) {
  return (
    <button
      type="button"
      className={`group inline-flex items-center justify-center gap-3 rounded-xl border border-[#dfe2de] bg-white py-2 pl-4 pr-2.5 text-sm font-semibold text-[#171918] shadow-xs transition-all duration-200 hover:border-[#625de8]/50 hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#625de8] dark:border-[#303531] dark:bg-[#181b19] dark:text-[#f5f7f4] dark:hover:border-[#918df4]/50 ${className}`}
      style={{
        ...(accentColor
          ? { borderColor: `color-mix(in srgb, ${accentColor} 40%, transparent)` }
          : {}),
        ...(cornerRadius !== undefined ? { borderRadius: `${cornerRadius}px` } : {}),
        ...style,
      }}
      {...props}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="h-4 w-px bg-[#dfe2de] dark:bg-[#303531]"
      />
      <span
        className="rounded-lg bg-[#625de8] px-2 py-0.5 font-mono text-xs font-semibold text-white transition-transform duration-200 group-hover:scale-105"
        style={accentColor ? { backgroundColor: accentColor } : undefined}
      >
        {badge}
      </span>
    </button>
  );
}

export function SplitButtonPreview(props: ComponentPreviewProps = {}) {
  return <SplitButton {...props} />;
}

export const splitButton: ComponentItem = {
  id: "split-button",
  title: "Badge Split Button",
  category: "buttons",
  description:
    "Clean split command button combining an action label, vertical divider, and high-contrast monospace shortcut badge.",
  tags: ["button", "split", "badge", "shortcut"],
  component: SplitButtonPreview,
  code: {
    html: `<!-- Badge Split Button: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<button
  type="button"
  class="group inline-flex items-center justify-center gap-3 rounded-xl border border-[#dfe2de] bg-white py-2 pl-4 pr-2.5 text-sm font-semibold text-[#171918] shadow-xs transition-all duration-200 hover:border-[#625de8]/50 hover:shadow-md active:scale-[0.98] dark:border-[#303531] dark:bg-[#181b19] dark:text-[#f5f7f4] dark:hover:border-[#918df4]/50"
>
  <span>Quick search</span>
  <span aria-hidden="true" class="h-4 w-px bg-[#dfe2de] dark:bg-[#303531]"></span>
  <span class="rounded-lg bg-[#625de8] px-2 py-0.5 font-mono text-xs font-semibold text-white transition-transform duration-200 group-hover:scale-105">
    ⌘K
  </span>
</button>`,

    react: `// React + Tailwind CSS
export function SplitButton({
  children = "Quick search",
  badge = "⌘K",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { badge?: string }) {
  return (
    <button
      type="button"
      className={\`group inline-flex items-center justify-center gap-3 rounded-xl border border-[#dfe2de] bg-white py-2 pl-4 pr-2.5 text-sm font-semibold text-[#171918] shadow-xs transition-all duration-200 hover:border-[#625de8]/50 hover:shadow-md active:scale-[0.98] dark:border-[#303531] dark:bg-[#181b19] dark:text-[#f5f7f4] dark:hover:border-[#918df4]/50 \${className}\`}
      {...props}
    >
      <span>{children}</span>
      <span aria-hidden="true" className="h-4 w-px bg-[#dfe2de] dark:bg-[#303531]" />
      <span className="rounded-lg bg-[#625de8] px-2 py-0.5 font-mono text-xs font-semibold text-white transition-transform duration-200 group-hover:scale-105">
        {badge}
      </span>
    </button>
  );
}`,
  },
};
