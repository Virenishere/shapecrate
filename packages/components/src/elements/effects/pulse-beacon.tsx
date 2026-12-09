import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface PulseBeaconProps extends ComponentPreviewProps {
  label?: string;
  className?: string;
}

export function PulseBeacon({
  label = "Systems Operational",
  className = "",
  accentColor,
  cornerRadius,
}: PulseBeaconProps) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full border border-[#dfe2de] bg-white px-4 py-2 shadow-xs dark:border-[#303531] dark:bg-[#181b19] ${className}`}
      style={
        cornerRadius !== undefined ? { borderRadius: `${cornerRadius}px` } : undefined
      }
    >
      <span className="relative flex size-2.5">
        <span
          className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b981] opacity-75"
          style={accentColor ? { backgroundColor: accentColor } : undefined}
        />
        <span
          className="relative inline-flex size-2.5 rounded-full bg-[#10b981]"
          style={accentColor ? { backgroundColor: accentColor } : undefined}
        />
      </span>
      <span className="text-xs font-semibold text-[#171918] dark:text-[#f5f7f4]">
        {label}
      </span>
    </div>
  );
}

export function PulseBeaconPreview(props: ComponentPreviewProps = {}) {
  return <PulseBeacon {...props} />;
}

export const pulseBeacon: ComponentItem = {
  id: "pulse-beacon",
  title: "Pulse Beacon",
  category: "effects",
  description:
    "Live status indicator pill with an expanding sonar ping ring and crisp core dot for uptime and real-time badges.",
  tags: ["effect", "pulse", "status"],
  component: PulseBeaconPreview,
  code: {
    html: `<!-- Pulse Beacon: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div class="inline-flex items-center gap-2.5 rounded-full border border-[#dfe2de] bg-white px-4 py-2 shadow-xs dark:border-[#303531] dark:bg-[#181b19]">
  <span class="relative flex size-2.5">
    <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b981] opacity-75"></span>
    <span class="relative inline-flex size-2.5 rounded-full bg-[#10b981]"></span>
  </span>
  <span class="text-xs font-semibold text-[#171918] dark:text-[#f5f7f4]">
    Systems Operational
  </span>
</div>`,

    react: `// React + Tailwind CSS
export function PulseBeacon({
  label = "Systems Operational",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={\`inline-flex items-center gap-2.5 rounded-full border border-[#dfe2de] bg-white px-4 py-2 shadow-xs dark:border-[#303531] dark:bg-[#181b19] \${className}\`}
    >
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b981] opacity-75" />
        <span className="relative inline-flex size-2.5 rounded-full bg-[#10b981]" />
      </span>
      <span className="text-xs font-semibold text-[#171918] dark:text-[#f5f7f4]">
        {label}
      </span>
    </div>
  );
}`,
  },
};
