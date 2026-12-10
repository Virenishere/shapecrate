"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Copy,
  Check,
  Code,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sun,
  Moon,
} from "lucide-react";
import {
  componentsRegistry,
  type ComponentItem,
} from "@shapecrate/components";

interface ComponentDetailProps {
  id?: string;
  item?: ComponentItem;
  onBack?: () => void;
  onSelectRelated?: (item: ComponentItem) => void;
}

interface BackgroundPatternConfig {
  backgroundImage: string;
  backgroundSize?: string;
  maskImage?: string;
  glowBackground?: string;
}

function getBackgroundPattern(id: string, accentColor: string): BackgroundPatternConfig {
  const line = `color-mix(in srgb, ${accentColor} 24%, transparent)`;
  const lineSoft = `color-mix(in srgb, ${accentColor} 11%, transparent)`;
  const dot = `color-mix(in srgb, ${accentColor} 38%, transparent)`;
  const stripe = `color-mix(in srgb, ${accentColor} 18%, transparent)`;

  switch (id) {
    case "dot-matrix":
      return {
        backgroundImage: `radial-gradient(circle, ${dot} 1.25px, transparent 1.25px)`,
        backgroundSize: "20px 20px",
      };
    case "spotlight-grid":
      return {
        backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
        maskImage: "radial-gradient(ellipse 75% 65% at 50% 35%, #000 35%, transparent 100%)",
        glowBackground: `radial-gradient(circle at 50% 0%, color-mix(in srgb, ${accentColor} 22%, transparent) 0%, transparent 60%)`,
      };
    case "cross-grid":
      return {
        backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px), linear-gradient(to right, ${lineSoft} 1px, transparent 1px), linear-gradient(to bottom, ${lineSoft} 1px, transparent 1px)`,
        backgroundSize: "80px 80px, 80px 80px, 20px 20px, 20px 20px",
      };
    case "diagonal-stripes":
      return {
        backgroundImage: `repeating-linear-gradient(-45deg, ${stripe} 0px, ${stripe} 1px, transparent 1px, transparent 12px)`,
      };
    case "radial-dots":
      return {
        backgroundImage: `radial-gradient(circle, ${dot} 1.5px, transparent 1.5px)`,
        backgroundSize: "18px 18px",
        maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, #000 35%, transparent 100%)",
      };
    case "mesh-aurora":
      return {
        backgroundImage: [
          `radial-gradient(circle at 18% 22%, color-mix(in srgb, ${accentColor} 32%, transparent) 0%, transparent 45%)`,
          `radial-gradient(circle at 82% 20%, rgba(199, 243, 107, 0.28) 0%, transparent 42%)`,
          `radial-gradient(circle at 52% 85%, rgba(56, 189, 248, 0.22) 0%, transparent 50%)`,
        ].join(", "),
      };
    case "horizon-glow":
      return {
        backgroundImage: `radial-gradient(110% 75% at 50% 100%, color-mix(in srgb, ${accentColor} 36%, transparent) 0%, color-mix(in srgb, ${accentColor} 14%, transparent) 42%, transparent 72%)`,
      };
    case "isometric-grid":
      return {
        backgroundImage: `linear-gradient(30deg, ${stripe} 1px, transparent 1px), linear-gradient(-30deg, ${stripe} 1px, transparent 1px)`,
        backgroundSize: "32px 32px",
      };
    case "concentric-rings":
      return {
        backgroundImage: `repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 22px, color-mix(in srgb, ${accentColor} 22%, transparent) 23px, transparent 24px)`,
        maskImage: "radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%)",
      };
    case "checker-weave":
      return {
        backgroundImage: `conic-gradient(${lineSoft} 90deg, transparent 90deg 180deg, ${lineSoft} 180deg 270deg, transparent 270deg)`,
        backgroundSize: "24px 24px",
      };
    case "soft-grid":
    default:
      return {
        backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
        backgroundSize: "24px 24px",
      };
  }
}

function getGradientCssImage(id: string, accentColor: string): string {
  switch (id) {
    case "radial-spotlight":
      return `radial-gradient(circle at 50% 50%, color-mix(in srgb, ${accentColor} 65%, transparent) 0%, color-mix(in srgb, ${accentColor} 40%, transparent) 30%, color-mix(in srgb, ${accentColor} 15%, transparent) 50%, transparent 70%)`;
    case "sunset-glow":
      return `radial-gradient(circle at 20% 25%, color-mix(in srgb, ${accentColor} 50%, transparent) 0%, transparent 48%), radial-gradient(circle at 80% 35%, rgba(251, 146, 60, 0.45) 0%, transparent 48%), radial-gradient(circle at 50% 90%, rgba(250, 204, 21, 0.35) 0%, transparent 52%)`;
    case "prisma-conic":
      return `conic-gradient(from 135deg at 50% 50%, color-mix(in srgb, ${accentColor} 45%, transparent) 0deg, rgba(56, 189, 248, 0.38) 110deg, rgba(199, 243, 107, 0.42) 220deg, color-mix(in srgb, ${accentColor} 45%, transparent) 360deg)`;
    case "oceanic-mesh":
      return `radial-gradient(circle at 20% 20%, color-mix(in srgb, ${accentColor} 48%, transparent) 0%, transparent 48%), radial-gradient(circle at 82% 30%, rgba(59, 130, 246, 0.45) 0%, transparent 48%), radial-gradient(circle at 48% 88%, rgba(98, 93, 232, 0.35) 0%, transparent 55%)`;
    case "aurora-gradient":
    default:
      return `radial-gradient(circle at 15% 25%, color-mix(in srgb, ${accentColor} 55%, transparent) 0%, transparent 48%), radial-gradient(circle at 85% 25%, rgba(96, 165, 250, 0.55) 0%, transparent 48%), radial-gradient(circle at 50% 85%, rgba(167, 139, 250, 0.45) 0%, transparent 55%)`;
  }
}

export function ComponentDetail({ id, item: propItem, onBack }: ComponentDetailProps) {
  const item =
    propItem ||
    componentsRegistry.find((c) => c.id === id) ||
    (id === "popup-button"
      ? componentsRegistry.find((c) => c.id === "popover-button")
      : undefined);

  const isButton = item?.category === "buttons";
  const isCard = item?.category === "cards";
  const isEffect = item?.category === "effects";
  const isFullCanvas =
    item?.category === "backgrounds" || item?.category === "gradients";
  const isPopover = item?.id === "popover-button" || item?.id === "popup-button";
  const isShimmer = item?.id === "shimmer-button";
  const isGlow = item?.id === "glow-button";
  const isHover = item?.id === "hover-button";
  const defaultColor =
    isPopover || isShimmer
      ? "#171918"
      : item?.id === "pulse-beacon"
      ? "#10b981"
      : item?.id === "aurora-gradient"
      ? "#34d399"
      : item?.id === "sunset-glow"
      ? "#fb7185"
      : item?.id === "oceanic-mesh"
      ? "#14b8a6"
      : isGlow || isHover || isButton || isCard || isEffect || isFullCanvas
      ? "#625de8"
      : "#625de8";
  const defaultRadius =
    item?.id === "glass-button"
      ? 24
      : isButton
      ? 12
      : isCard || item?.id === "glass-panel" || item?.id === "gradient-border"
      ? 16
      : 24;

  const [accentColor, setAccentColor] = useState(defaultColor);
  const [cornerRadius, setCornerRadius] = useState(defaultRadius);
  const [codeTab, setCodeTab] = useState<"css" | "html">("css");
  const [codePreviewDark, setCodePreviewDark] = useState(false);
  const [copiedGeneral, setCopiedGeneral] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCustomCss, setCopiedCustomCss] = useState(false);

  if (!item) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-16 text-center">
        <p className="text-lg font-semibold text-(--ink)">Component not found</p>
        <Link
          href="/components"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-(--accent) px-4 py-2 text-sm font-semibold text-white shadow-md transition-all hover:bg-(--accent)/90"
        >
          <ArrowLeft className="size-4" />
          <span>Back to components</span>
        </Link>
      </div>
    );
  }

  const resetDefaults = () => {
    setAccentColor(defaultColor);
    setCornerRadius(defaultRadius);
  };

  // Generate dynamic customized CSS based on component type and playground controls
  const customizedCss =
    isPopover
      ? `/* Wrapper */
.popover-btn-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* Floating Tooltip Card */
.popover-tooltip {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) translateY(6px) scale(0.96);
  opacity: 0;
  pointer-events: none;
  z-index: 50;
  transition: opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1), transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  white-space: nowrap;
}

.popover-btn-wrapper:hover .popover-tooltip,
.popover-btn-wrapper:focus-within .popover-tooltip {
  opacity: 1;
  transform: translateX(-50%) translateY(0) scale(1);
}

.popover-card {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: #171918;
  color: #ffffff;
  padding: 6px 14px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.25);
}

.popover-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background-color: #10b981;
}

.popover-badge {
  background-color: rgba(255, 255, 255, 0.2);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.9);
}

.popover-arrow {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(-2px);
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid #171918;
}

/* Button */
.popover-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: ${accentColor};
  border-radius: ${cornerRadius}px;
  color: #ffffff;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 14px 0 rgba(0, 0, 0, 0.18);
  transition: all 0.2s ease;
}

.popover-button:hover {
  filter: brightness(1.08);
  box-shadow: 0 8px 20px 0 rgba(0, 0, 0, 0.24);
}

.popover-button:active {
  transform: scale(0.98);
}`
      : isShimmer
      ? `/* Shimmer Button */
.shimmer-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  overflow: hidden;
  border-radius: ${cornerRadius}px;
  background-color: ${accentColor};
  color: #ffffff;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 4px 16px -2px color-mix(in srgb, ${accentColor} 30%, transparent);
  cursor: pointer;
  transition: all 0.25s ease;
}

.shimmer-btn:hover {
  filter: brightness(1.1);
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 24px -2px color-mix(in srgb, ${accentColor} 45%, transparent);
  transform: translateY(-1px);
}

.shimmer-btn:active {
  transform: translateY(0) scale(0.98);
}

.shimmer-sweep {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transform: translateX(-100%);
  background: linear-gradient(
    110deg,
    transparent 20%,
    rgba(255, 255, 255, 0.22) 50%,
    transparent 80%
  );
  animation: shimmer-sweep 3s infinite ease-in-out;
}

@keyframes shimmer-sweep {
  0% {
    transform: translateX(-100%);
  }
  50%, 100% {
    transform: translateX(100%);
  }
}`
      : isGlow
      ? `/* Glow Button */
.glow-btn-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.glow-backdrop {
  position: absolute;
  inset: -2px;
  border-radius: ${cornerRadius + 2}px;
  background: linear-gradient(90deg, ${accentColor}, #a855f7, #c7f36b);
  opacity: 0.6;
  filter: blur(8px);
  transition: all 0.3s ease;
  pointer-events: none;
}

.glow-btn-wrapper:hover .glow-backdrop {
  opacity: 1;
  filter: blur(14px);
}

.glow-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: ${cornerRadius}px;
  background-color: #171918;
  color: #ffffff;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.12);
  cursor: pointer;
  transition: all 0.2s ease;
}

.glow-btn:hover {
  background-color: #202421;
  border-color: rgba(255, 255, 255, 0.25);
}

.glow-btn:active {
  transform: scale(0.98);
}
`
      : isHover
      ? `/* Hover Button */
.hover-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  overflow: hidden;
  border-radius: ${cornerRadius}px;
  background-color: #171918;
  color: #ffffff;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 4px 16px -2px rgba(0, 0, 0, 0.25);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.hover-btn:hover {
  border-color: rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 24px -2px rgba(98, 93, 232, 0.35);
}

.hover-btn:active {
  transform: scale(0.98);
}

.hover-btn-fill {
  position: absolute;
  inset: 0;
  background: ${accentColor === "#625de8" ? "linear-gradient(90deg, #625de8, #8584c2)" : `linear-gradient(90deg, ${accentColor}, color-mix(in srgb, ${accentColor} 65%, #ffffff))`};
  transform: translateY(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
  border-radius: ${cornerRadius}px;
}

.hover-btn:hover .hover-btn-fill {
  transform: translateY(0);
}

.hover-btn-content {
  position: relative;
  z-index: 10;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.hover-btn-icon-leading {
  transition: transform 0.3s ease;
}

.hover-btn:hover .hover-btn-icon-leading {
  transform: scale(1.1);
}

.hover-btn-icon-trailing {
  transition: transform 0.3s ease, color 0.3s ease;
  color: rgba(255, 255, 255, 0.7);
}

.hover-btn:hover .hover-btn-icon-trailing {
  transform: translateX(4px);
  color: #ffffff;
}`
      : isButton
      ? item.id === "outline-button"
        ? `.outline-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: ${cornerRadius}px;
  border: 1.5px solid ${accentColor};
  background-color: transparent;
  color: ${accentColor};
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.outline-btn:hover {
  background-color: ${accentColor};
  color: #ffffff;
}

.outline-btn:active {
  transform: scale(0.98);
}`
        : item.id === "tactile-button"
        ? `.tactile-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: ${cornerRadius}px;
  background-color: ${accentColor};
  border: 1px solid color-mix(in srgb, ${accentColor} 80%, #000000);
  border-bottom: 4px solid color-mix(in srgb, ${accentColor} 68%, #000000);
  color: #ffffff;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 6px 14px color-mix(in srgb, ${accentColor} 25%, transparent), inset 0 1px 0 rgba(255, 255, 255, 0.2);
  transition: all 0.15s ease;
}

.tactile-btn:hover {
  filter: brightness(1.06);
}

.tactile-btn:active {
  transform: translateY(2px);
  border-bottom-width: 2px;
}`
        : item.id === "glass-button"
        ? `.glass-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: ${cornerRadius}px;
  border: 1px solid color-mix(in srgb, ${accentColor} 45%, #dfe2de);
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: #171918;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.glass-btn:hover {
  transform: translateY(-2px);
  background: #ffffff;
  border-color: ${accentColor};
}

.glass-btn-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background-color: ${accentColor};
  box-shadow: 0 0 8px ${accentColor};
}`
        : item.id === "split-button"
        ? `.split-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border-radius: ${cornerRadius}px;
  border: 1px solid color-mix(in srgb, ${accentColor} 40%, #dfe2de);
  background-color: #ffffff;
  color: #171918;
  padding: 8px 10px 8px 16px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.split-btn:hover {
  border-color: ${accentColor};
  box-shadow: 0 4px 12px rgba(23, 25, 24, 0.08);
}

.split-btn-divider {
  width: 1px;
  height: 16px;
  background-color: #dfe2de;
}

.split-btn-badge {
  border-radius: ${Math.max(cornerRadius - 4, 4)}px;
  background-color: ${accentColor};
  color: #ffffff;
  padding: 2px 8px;
  font-family: ui-monospace, monospace;
  font-size: 12px;
  font-weight: 600;
}`
        : `.${item.id} {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: ${accentColor};
  border-radius: ${cornerRadius}px;
  color: #ffffff;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 4px 14px 0 rgba(98, 93, 232, 0.25);
  transition: all 0.2s ease;
}

.${item.id}:hover {
  filter: brightness(1.08);
  box-shadow: 0 10px 20px 0 rgba(98, 93, 232, 0.30);
}

.${item.id}:active {
  transform: scale(0.98);
}`
    : isCard
    ? `.${item.id} {
  width: 100%;
  max-width: 300px;
  padding: 20px;
  border-radius: ${cornerRadius}px;
  border: 1px solid color-mix(in srgb, ${accentColor} 30%, #dfe2de);
  background-color: #ffffff;
  box-shadow: 0 2px 10px rgba(23, 25, 24, 0.04);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.${item.id}:hover {
  transform: translateY(-2px);
  border-color: ${accentColor};
  box-shadow: 0 12px 24px -8px color-mix(in srgb, ${accentColor} 22%, transparent);
}

.${item.id}-accent {
  background-color: ${accentColor};
  color: #ffffff;
}`
    : isEffect
    ? item.id === "pulse-beacon"
      ? `.pulse-beacon {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  border-radius: ${cornerRadius}px;
  border: 1px solid #dfe2de;
  background-color: #ffffff;
}

.pulse-beacon-dot {
  position: relative;
  width: 10px;
  height: 10px;
  border-radius: 9999px;
  background-color: ${accentColor};
}`
      : item.id === "text-shimmer"
      ? `@keyframes text-shimmer {
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}

.text-shimmer {
  background: linear-gradient(110deg, #555a57 42%, ${accentColor} 50%, #555a57 58%);
  background-size: 220% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: text-shimmer 2.8s linear infinite;
}`
      : item.id === "gradient-border"
      ? `.gradient-border {
  padding: 1.5px;
  border-radius: ${cornerRadius}px;
  background: linear-gradient(90deg, ${accentColor}, #a855f7, #c7f36b);
}

.gradient-border-inner {
  padding: 16px;
  border-radius: ${Math.max(cornerRadius - 1.5, 0)}px;
  background-color: #ffffff;
}`
      : `.glass-panel {
  padding: 16px;
  border-radius: ${cornerRadius}px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  background: color-mix(in srgb, ${accentColor} 12%, rgba(255, 255, 255, 0.6));
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}`
    : item.category === "backgrounds"
    ? (() => {
        const bg = getBackgroundPattern(item.id, accentColor);
        const lines = [
          `.${item.id} {`,
          `  position: relative;`,
          `  min-height: 320px;`,
          `  border-radius: ${cornerRadius}px;`,
          `  background-color: #fbfbfa;`,
          !bg.maskImage ? `  background-image: ${bg.backgroundImage};` : "",
          !bg.maskImage && bg.backgroundSize ? `  background-size: ${bg.backgroundSize};` : "",
          `  overflow: hidden;`,
          `}`,
        ].filter(Boolean);

        if (bg.maskImage) {
          lines.push(
            ``,
            `.${item.id}::before {`,
            `  content: "";`,
            `  position: absolute;`,
            `  inset: 0;`,
            `  pointer-events: none;`,
            `  background-image: ${bg.backgroundImage};`,
            bg.backgroundSize ? `  background-size: ${bg.backgroundSize};` : "",
            `  mask-image: ${bg.maskImage};`,
            `  -webkit-mask-image: ${bg.maskImage};`,
            `}`
          );
        }
        if (bg.glowBackground) {
          lines.push(
            ``,
            `.${item.id}::after {`,
            `  content: "";`,
            `  position: absolute;`,
            `  inset: 0;`,
            `  pointer-events: none;`,
            `  background: ${bg.glowBackground};`,
            `}`
          );
        }
        return lines.filter((l) => l !== undefined).join("\n");
      })()
    : item.id === "prisma-conic"
    ? `.${item.id} {
  position: relative;
  min-height: 320px;
  border-radius: ${cornerRadius}px;
  background-color: #fbfbfa;
  overflow: hidden;
}

.${item.id}::before {
  content: "";
  position: absolute;
  inset: -48px;
  filter: blur(64px);
  opacity: 0.85;
  background-image: ${getGradientCssImage(item.id, accentColor)};
}`
    : `.${item.id} {
  min-height: 320px;
  background-color: #fbfbfa;
  background-image: ${getGradientCssImage(item.id, accentColor)};
  border-radius: ${cornerRadius}px;
}`;

  const customizedHtml =
    isPopover
      ? `<!-- HTML + Tailwind CSS (with clean CSS fallback) -->
<div class="popover-btn-wrapper group relative inline-flex items-center justify-center">
  <!-- Floating Hover Popover -->
  <div
    role="tooltip"
    id="popover-tooltip"
    class="popover-tooltip pointer-events-none absolute bottom-full left-1/2 z-50 mb-2.5 -translate-x-1/2 translate-y-1.5 scale-95 opacity-0 transition-all duration-200 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100"
  >
    <div
      class="popover-card flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#171918] px-3.5 py-1.5 text-xs font-medium text-white shadow-xl shadow-black/20 dark:bg-white dark:text-[#171918]"
    >
      <span class="popover-dot size-2 rounded-full bg-[#10b981] animate-pulse"></span>
      <span>Instant preview ready</span>
      <span class="popover-badge rounded bg-white/20 px-1.5 py-0.5 font-mono text-[10px] text-white/90 dark:bg-black/10 dark:text-black/80">⌘P</span>
    </div>
    <div
      class="popover-arrow absolute left-1/2 top-full -translate-x-1/2 -translate-y-0.5 border-4 border-transparent border-t-[#171918] dark:border-t-white"
    ></div>
  </div>

  <!-- Action Button -->
  <button
    type="button"
    aria-describedby="popover-tooltip"
    class="popover-button inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:brightness-105 hover:shadow-lg active:scale-[0.98]"
    style="border-radius: ${cornerRadius}px; background-color: ${accentColor}; box-shadow: 0 4px 14px 0 color-mix(in srgb, ${accentColor} 25%, transparent);"
  >
    <svg
      class="size-4"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      aria-hidden="true"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    </svg>
    <span>Deploy project</span>
  </button>
</div>`
      : isShimmer
      ? `<!-- HTML + Tailwind CSS -->
<button
  type="button"
  class="shimmer-btn group relative inline-flex items-center justify-center gap-2 overflow-hidden px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2"
  style="border-radius: ${cornerRadius}px; background-color: ${accentColor}; border: 1px solid rgba(255, 255, 255, 0.15); box-shadow: 0 4px 16px -2px color-mix(in srgb, ${accentColor} 30%, transparent);"
>
  <!-- Animated Sweeping Shimmer Sheen -->
  <span
    aria-hidden="true"
    class="shimmer-sweep pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
    style="animation: shimmer-sweep 3s infinite ease-in-out;"
  ></span>

  <!-- Sparkle Icon -->
  <svg
    class="size-4 text-[#c7f36b] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z" />
  </svg>

  <span>Explore features</span>

  <!-- Trailing Arrow -->
  <svg
    class="size-4 text-white/70 transition-transform duration-300 group-hover:translate-x-0.5"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
</button>`
      : isGlow
      ? `<!-- HTML + Tailwind CSS -->
<div class="glow-btn-wrapper group relative inline-flex items-center justify-center">
  <!-- Ambient Diffuse Glow Backdrop -->
  <div
    aria-hidden="true"
    class="glow-backdrop absolute -inset-0.5 opacity-60 blur-md transition-all duration-300 group-hover:opacity-100 group-hover:blur-lg"
    style="border-radius: ${cornerRadius + 2}px; background: linear-gradient(90deg, ${accentColor}, #a855f7, #c7f36b);"
  ></div>

  <!-- Core Action Button -->
  <button
    type="button"
    class="glow-btn relative inline-flex items-center justify-center gap-2 bg-[#171918] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#202421] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#625de8] dark:bg-[#111312] dark:hover:bg-[#181b19]"
    style="border-radius: ${cornerRadius}px; border: 1px solid rgba(255, 255, 255, 0.12);"
  >
    <!-- Lightning Bolt Icon -->
    <svg
      class="size-4 text-[#c7f36b] transition-transform duration-200 group-hover:scale-110"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>

    <span>Get started now</span>

    <!-- Trailing Arrow -->
    <svg
      class="size-4 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </button>
</div>`
      : isHover
      ? `<!-- HTML + Tailwind CSS -->
<button
  type="button"
  class="hover-btn group relative inline-flex items-center justify-center gap-2.5 overflow-hidden bg-[#171918] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:border-white/30 hover:shadow-lg active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#625de8] dark:bg-[#111312]"
  style="border-radius: ${cornerRadius}px; border: 1px solid rgba(255, 255, 255, 0.15);"
>
  <span
    aria-hidden="true"
    class="hover-btn-fill pointer-events-none absolute inset-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
    style="border-radius: ${cornerRadius}px; background: ${accentColor === "#625de8" ? "linear-gradient(90deg, #625de8, #8584c2)" : `linear-gradient(90deg, ${accentColor}, color-mix(in srgb, ${accentColor} 65%, #ffffff))`};"
  ></span>
  <span class="hover-btn-content relative z-10 flex items-center gap-2.5">
    <svg
      class="hover-btn-icon-leading size-4 text-[#c7f36b] transition-transform duration-300 group-hover:scale-110 group-hover:text-white"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M15 15l6 6m-6-6v4.5m0-4.5h4.5M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0z" />
    </svg>
    <span>Explore components</span>
    <svg
      class="hover-btn-icon-trailing size-4 text-white/70 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </span>
</button>`
      : isButton
      ? item.id === "outline-button"
        ? `<!-- HTML + Tailwind CSS -->
<button
  type="button"
  class="group relative inline-flex items-center justify-center gap-2 overflow-hidden border-[1.5px] px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:text-white active:scale-[0.98]"
  style="border-radius: ${cornerRadius}px; border-color: ${accentColor}; color: ${accentColor};"
>
  <span aria-hidden="true" class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100" style="background-color: ${accentColor};"></span>
  <span class="relative z-10 transition-colors duration-200 group-hover:text-white">Read documentation</span>
  <svg class="relative z-10 size-4 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
</button>`
        : item.id === "tactile-button"
        ? `<!-- HTML + Tailwind CSS -->
<button
  type="button"
  class="inline-flex items-center justify-center gap-2 border border-b-4 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:brightness-105 active:translate-y-[2px] active:border-b-2"
  style="border-radius: ${cornerRadius}px; background-color: ${accentColor}; border-color: color-mix(in srgb, ${accentColor} 80%, #000000); border-bottom-color: color-mix(in srgb, ${accentColor} 68%, #000000); box-shadow: 0 6px 14px color-mix(in srgb, ${accentColor} 25%, transparent), inset 0 1px 0 rgba(255,255,255,0.2);"
>
  <svg class="size-4" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
  </svg>
  <span>Launch app</span>
</button>`
        : item.id === "glass-button"
        ? `<!-- HTML + Tailwind CSS -->
<button
  type="button"
  class="group inline-flex items-center justify-center gap-2.5 border bg-white/75 px-5 py-2.5 text-sm font-semibold text-[#171918] shadow-xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md active:scale-[0.98] dark:bg-white/10 dark:text-[#f5f7f4]"
  style="border-radius: ${cornerRadius}px; border-color: color-mix(in srgb, ${accentColor} 45%, transparent);"
>
  <span aria-hidden="true" class="size-2 rounded-full transition-transform duration-200 group-hover:scale-125" style="background-color: ${accentColor}; box-shadow: 0 0 8px ${accentColor};"></span>
  <span>Explore v2.0</span>
  <svg class="size-3.5 text-[#555a57] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#b6bcb8]" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="m9 18 6-6-6-6" />
  </svg>
</button>`
        : item.id === "split-button"
        ? `<!-- HTML + Tailwind CSS -->
<button
  type="button"
  class="group inline-flex items-center justify-center gap-3 border bg-white py-2 pl-4 pr-2.5 text-sm font-semibold text-[#171918] shadow-xs transition-all duration-200 hover:shadow-md active:scale-[0.98] dark:bg-[#181b19] dark:text-[#f5f7f4]"
  style="border-radius: ${cornerRadius}px; border-color: color-mix(in srgb, ${accentColor} 40%, transparent);"
>
  <span>Quick search</span>
  <span aria-hidden="true" class="h-4 w-px bg-[#dfe2de] dark:bg-[#303531]"></span>
  <span class="rounded-lg px-2 py-0.5 font-mono text-xs font-semibold text-white transition-transform duration-200 group-hover:scale-105" style="background-color: ${accentColor};">
    ⌘K
  </span>
</button>`
        : `<button
  type="button"
  class="inline-flex items-center justify-center gap-2 rounded-xl bg-[#625de8] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#625de8]/25 transition-all hover:bg-[#524dd4] hover:shadow-lg hover:shadow-[#625de8]/30 active:scale-[0.98]"
  style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; border-radius: ${cornerRadius}px; background-color: ${accentColor}; padding: 10px 20px; font-size: 14px; font-weight: 600; color: #ffffff; border: none; cursor: pointer; box-shadow: 0 4px 14px 0 color-mix(in srgb, ${accentColor} 25%, transparent); transition: all 0.2s ease;"
>
  <span>Start building</span>
  <svg
    class="size-4"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
</button>`
    : isCard
    ? item.code.html
        .replace(/rounded-2xl/g, "")
        .replace(/bg-\[#625de8\]/g, "")
        .replace(/style="[^"]*"/g, "")
        .replace(
          /<div\n?\s*class="/,
          `<div\n  style="border-radius: ${cornerRadius}px; border-color: color-mix(in srgb, ${accentColor} 35%, transparent);"\n  class="`
        )
    : isEffect
    ? item.code.html
    : item.category === "backgrounds"
    ? (() => {
        const bg = getBackgroundPattern(item.id, accentColor);
        if (bg.maskImage) {
          const maskStyle = [
            `background-image: ${bg.backgroundImage};`,
            bg.backgroundSize ? `background-size: ${bg.backgroundSize};` : "",
            `mask-image: ${bg.maskImage};`,
            `-webkit-mask-image: ${bg.maskImage};`,
          ]
            .filter(Boolean)
            .join(" ");

          return `<!-- HTML + Tailwind CSS -->
<div
  class="relative min-h-[320px] w-full overflow-hidden bg-[#fbfbfa] dark:bg-[#111312]"
  style="border-radius: ${cornerRadius}px;"
>
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0"
    style="${maskStyle}"
  ></div>${
    bg.glowBackground
      ? `
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0"
    style="background: ${bg.glowBackground};"
  ></div>`
      : ""
  }
  <div class="relative z-10">
    <!-- Content goes here -->
  </div>
</div>`;
        }

        const inlineStyle = [
          `border-radius: ${cornerRadius}px;`,
          `background-image: ${bg.backgroundImage};`,
          bg.backgroundSize ? `background-size: ${bg.backgroundSize};` : "",
        ]
          .filter(Boolean)
          .join(" ");

        return `<!-- HTML + Tailwind CSS -->
<div
  class="relative min-h-[320px] w-full overflow-hidden bg-[#fbfbfa] dark:bg-[#111312]"
  style="${inlineStyle}"
>
  <!-- Content goes here -->
</div>`;
      })()
    : item.id === "prisma-conic"
    ? `<!-- HTML + Tailwind CSS -->
<div
  class="relative min-h-[320px] w-full overflow-hidden bg-[#fbfbfa] dark:bg-[#111312]"
  style="border-radius: ${cornerRadius}px;"
>
  <div
    aria-hidden="true"
    class="pointer-events-none absolute -inset-12 blur-3xl opacity-85"
    style="background-image: ${getGradientCssImage(item.id, accentColor)};"
  ></div>
  <div class="relative z-10">
    <!-- Content goes here -->
  </div>
</div>`
    : `<!-- HTML + Tailwind CSS -->
<div
  class="relative min-h-[320px] w-full overflow-hidden bg-[#fbfbfa] dark:bg-[#111312]"
  style="border-radius: ${cornerRadius}px; background-image: ${getGradientCssImage(item.id, accentColor)};"
>
  <!-- Content goes here -->
</div>`;

  const displayedCode = codeTab === "css" ? customizedCss : customizedHtml;

  const handleCopyGeneral = async () => {
    try {
      await navigator.clipboard.writeText(customizedHtml);
      setCopiedGeneral(true);
      setTimeout(() => setCopiedGeneral(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleCopyCodeBox = async () => {
    try {
      await navigator.clipboard.writeText(displayedCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleCopyCustomCss = async () => {
    try {
      await navigator.clipboard.writeText(customizedCss);
      setCopiedCustomCss(true);
      setTimeout(() => setCopiedCustomCss(false), 2000);
    } catch {
      // fallback
    }
  };

  // Related components (exclude current item)
  const relatedComponents = componentsRegistry.filter((c) => c.id !== item.id);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 transition-colors">
      {/* Back to components navigation */}
      <div className="mb-6">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-(--line) bg-(--surface) px-4 py-2 text-xs sm:text-sm font-semibold text-(--ink-2) shadow-2xs transition-colors hover:border-(--ink-3) hover:text-(--ink)"
          >
            <ArrowLeft className="size-4" />
            <span>Back to components</span>
          </button>
        ) : (
          <Link
            href="/components"
            className="inline-flex items-center gap-2 rounded-xl border border-(--line) bg-(--surface) px-4 py-2 text-xs sm:text-sm font-semibold text-(--ink-2) shadow-2xs transition-colors hover:border-(--ink-3) hover:text-(--ink)"
          >
            <ArrowLeft className="size-4" />
            <span>Back to components</span>
          </Link>
        )}
      </div>

      {/* 1. Top Section: Header, Description, Tags, Copy Button */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-(--accent)">
            {item.category}
          </p>
          <h1 className="mt-2 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-(--ink)">
            {item.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-(--ink-2)">
            {item.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-(--line) bg-(--surface) px-2.5 py-1 font-mono text-xs text-(--ink-2)"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyGeneral}
          className="inline-flex items-center gap-2 self-start rounded-xl bg-(--ink) px-5 py-3 text-sm font-semibold text-(--surface) shadow-sm transition hover:opacity-90 active:scale-[0.98]"
        >
          {copiedGeneral ? (
            <>
              <Check className="size-4 text-(--lime)" />
              <span>Copied component</span>
            </>
          ) : (
            <>
              <Copy className="size-4" />
              <span>Copy component</span>
            </>
          )}
        </button>
      </div>

      {/* 2. Full Live Interactive Canvas */}
      {(() => {
        const Preview = item.component;
        const isColorCustomized = accentColor !== defaultColor;
        const isRadiusCustomized = cornerRadius !== defaultRadius;

        return (
          <div
            className="relative mt-8 flex min-h-[380px] sm:min-h-[460px] w-full items-center justify-center overflow-hidden rounded-3xl border border-(--line) bg-(--surface-2) p-6 transition-all shadow-sm"
            style={
              isFullCanvas && isRadiusCustomized
                ? { borderRadius: `${cornerRadius}px` }
                : undefined
            }
          >
            <Preview
              accentColor={isColorCustomized ? accentColor : undefined}
              cornerRadius={isRadiusCustomized ? cornerRadius : undefined}
            />
          </div>
        );
      })()}

      {/* 3. Middle Section: Code Viewer (Left) & Playground (Right) */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left Column: Code Box */}
        <div className="lg:col-span-8 overflow-hidden rounded-3xl border border-(--line) bg-(--surface) shadow-sm">
          {/* Header tabs + tools */}
          <div className="flex items-center justify-between border-b border-(--line) px-6 py-4">
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setCodeTab("css")}
                className={`relative pb-1 text-sm font-bold transition-colors ${
                  codeTab === "css"
                    ? "text-(--ink) after:absolute after:bottom-[-16px] after:left-0 after:h-0.5 after:w-full after:bg-(--accent)"
                    : "text-(--ink-3) hover:text-(--ink)"
                }`}
              >
                CSS
              </button>
              <button
                type="button"
                onClick={() => setCodeTab("html")}
                className={`relative pb-1 text-sm font-bold transition-colors ${
                  codeTab === "html"
                    ? "text-(--ink) after:absolute after:bottom-[-16px] after:left-0 after:h-0.5 after:w-full after:bg-(--accent)"
                    : "text-(--ink-3) hover:text-(--ink)"
                }`}
              >
                HTML
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCodePreviewDark(!codePreviewDark)}
                aria-label="Toggle code viewer theme"
                className="flex size-9 items-center justify-center rounded-xl border border-(--line) bg-(--surface) text-(--ink-2) hover:text-(--ink) shadow-2xs transition-colors"
              >
                {codePreviewDark ? (
                  <Sun className="size-4" />
                ) : (
                  <Moon className="size-4" />
                )}
              </button>
              <button
                type="button"
                onClick={handleCopyCodeBox}
                aria-label="Copy snippet"
                className="flex size-9 items-center justify-center rounded-xl border border-(--line) bg-(--surface) text-(--ink-2) hover:text-(--ink) shadow-2xs transition-colors"
              >
                {copiedCode ? (
                  <Check className="size-4 text-(--accent)" />
                ) : (
                  <Copy className="size-4" />
                )}
              </button>
            </div>
          </div>

          {/* Code display */}
          <div
            className={`p-6 transition-colors ${
              codePreviewDark ? "bg-[#161817] text-neutral-200" : "bg-(--surface) text-(--ink)"
            }`}
          >
            <pre className="overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed">
              <code>{displayedCode}</code>
            </pre>
          </div>
        </div>

        {/* Right Column: Playground Customize Box */}
        <div className="lg:col-span-4 rounded-3xl border border-(--line) bg-(--surface) p-6 sm:p-7 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-(--accent)">
              PLAYGROUND
            </span>
            <button
              type="button"
              onClick={resetDefaults}
              className="inline-flex items-center gap-1 text-xs text-(--ink-2) hover:text-(--ink) transition-colors"
            >
              <RotateCcw className="size-3" />
              <span>Reset defaults</span>
            </button>
          </div>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-(--ink)">
            Customize
          </h2>

          <div className="mt-6 flex flex-col gap-6">
            {/* Accent color control */}
            <div>
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="font-medium text-(--ink)">
                  {isButton ? "Button color" : "Accent color"}
                </span>
                <span className="font-mono text-xs text-(--ink-3)">{accentColor}</span>
              </div>
              <div className="relative mt-2 h-9 w-full overflow-hidden rounded-xl border border-(--line) shadow-2xs">
                <div
                  className="h-full w-full"
                  style={{ backgroundColor: accentColor }}
                />
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
                  aria-label="Pick color"
                />
              </div>
            </div>

            {/* Corner radius control */}
            <div>
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="font-medium text-(--ink)">Corner radius</span>
                <span className="font-mono text-xs text-(--ink-3)">{cornerRadius}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="36"
                value={cornerRadius}
                onChange={(e) => setCornerRadius(Number(e.target.value))}
                className="mt-3 w-full accent-(--accent) cursor-pointer"
                aria-label="Corner radius slider"
              />
            </div>

            {/* Copy customized CSS button */}
            <button
              type="button"
              onClick={handleCopyCustomCss}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-(--ink) py-3.5 px-4 text-sm font-semibold text-(--surface) shadow-sm transition hover:opacity-90 active:scale-[0.98]"
            >
              {copiedCustomCss ? (
                <>
                  <Check className="size-4 text-(--lime)" />
                  <span>Copied customized CSS</span>
                </>
              ) : (
                <>
                  <Copy className="size-4" />
                  <span>Copy customized CSS</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 4. Three Feature Information Cards */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Card 1: Accessibility */}
        <div className="flex flex-col rounded-3xl border border-(--line) bg-(--surface) p-6 sm:p-7 shadow-sm">
          <div className="flex size-10 items-center justify-center rounded-xl bg-(--accent-2) text-(--accent)">
            <Check className="size-5" />
          </div>
          <span className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-wider text-(--accent)">
            ACCESSIBILITY
          </span>
          <h3 className="mt-1 text-lg font-bold text-(--ink)">
            Built for real interfaces
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-(--ink-2)">
            Decorative elements should not be the only way important information is communicated.
          </p>
        </div>

        {/* Card 2: Responsive Usage */}
        <div className="flex flex-col rounded-3xl border border-(--line) bg-(--surface) p-6 sm:p-7 shadow-sm">
          <div className="flex size-10 items-center justify-center rounded-xl bg-(--accent-2) text-(--accent)">
            <Code className="size-5" />
          </div>
          <span className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-wider text-(--accent)">
            RESPONSIVE USAGE
          </span>
          <h3 className="mt-1 text-lg font-bold text-(--ink)">
            Works at every width
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-(--ink-2)">
            Use flexible sizing and sensible boundaries so components adapt smoothly across screens.
          </p>
        </div>

        {/* Card 3: Quick Start */}
        <div className="flex flex-col justify-between rounded-3xl border border-(--line) bg-(--surface) p-6 sm:p-7 shadow-sm">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-(--accent)">
              QUICK START
            </span>
            <ol className="mt-3 space-y-2 text-xs sm:text-sm text-(--ink-2)">
              <li className="flex items-start gap-2">
                <span className="font-mono font-semibold text-(--ink-3)">1</span>
                <span>Copy the HTML into your page.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono font-semibold text-(--ink-3)">2</span>
                <span>Add the CSS to your stylesheet.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono font-semibold text-(--ink-3)">3</span>
                <span>Adjust the values to match your design.</span>
              </li>
            </ol>
          </div>
          <span className="mt-5 font-mono text-xs text-(--ink-3)">
            No dependencies required.
          </span>
        </div>
      </div>

      {/* 5. Related Components Section */}
      {relatedComponents.length > 0 && (
        <div className="mt-20">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-(--accent)">
            KEEP EXPLORING
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-(--ink)">
            Related components
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
            {relatedComponents.map((rel) => {
              const RelPreview = rel.component;
              return (
                <article
                  key={rel.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-(--line) bg-(--surface) shadow-sm transition-all hover:shadow-md hover:border-(--ink-3)/30"
                >
                  <Link
                    href={`/components/${rel.id}`}
                    className="relative flex h-52 w-full cursor-pointer flex-col items-center justify-center overflow-hidden border-b border-(--line) bg-(--surface-2) p-6 transition-colors"
                  >
                    <RelPreview />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <Link href={`/components/${rel.id}`}>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-(--accent)">
                        {rel.category}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-(--ink) group-hover:text-(--accent) transition-colors">
                        {rel.title}
                      </h3>
                    </Link>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {rel.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-(--surface-2) px-2 py-0.5 font-mono text-[11px] text-(--ink-2)"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <Link
                          href={`/components/${rel.id}`}
                          aria-label={`View ${rel.title} details`}
                          className="flex size-8 items-center justify-center rounded-xl border border-(--line) bg-(--surface) text-(--ink-2) shadow-2xs hover:border-(--ink-3) hover:text-(--ink) transition-colors"
                        >
                          <ArrowRight className="size-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
