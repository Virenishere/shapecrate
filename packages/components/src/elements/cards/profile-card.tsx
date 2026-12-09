import React from "react";
import type { ComponentItem, ComponentPreviewProps } from "../../types";

export interface ProfileCardProps extends ComponentPreviewProps {
  name?: string;
  role?: string;
  initials?: string;
  status?: string;
  className?: string;
}

export function ProfileCard({
  name = "Alex Rivera",
  role = "Design Engineer",
  initials = "AR",
  status = "Available",
  className = "",
  accentColor,
  cornerRadius,
}: ProfileCardProps) {
  return (
    <div
      className={`w-full max-w-[300px] rounded-2xl border border-[#dfe2de] bg-white p-4 shadow-xs transition-all duration-200 hover:border-[#625de8]/40 hover:shadow-md dark:border-[#303531] dark:bg-[#181b19] ${className}`}
      style={
        cornerRadius !== undefined ? { borderRadius: `${cornerRadius}px` } : undefined
      }
    >
      <div className="flex items-center gap-3">
        <div
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#625de8] to-[#918df4] text-xs font-bold text-white shadow-xs"
          style={
            accentColor
              ? {
                  background: `linear-gradient(135deg, ${accentColor}, color-mix(in srgb, ${accentColor} 65%, #ffffff))`,
                }
              : undefined
          }
        >
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-sm font-bold text-[#171918] dark:text-[#f5f7f4]">
              {name}
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#c7f36b]/35 px-2 py-0.5 text-[10px] font-semibold text-[#171918] dark:bg-[#c7f36b]/20 dark:text-[#c7f36b]">
              <span className="size-1.5 rounded-full bg-[#10b981]" />
              {status}
            </span>
          </div>
          <p className="truncate text-xs text-[#555a57] dark:text-[#b6bcb8]">
            {role}
          </p>
        </div>
      </div>

      <div className="mt-3.5 grid grid-cols-3 gap-2 rounded-xl bg-[#f3f4f2] p-2.5 text-center dark:bg-[#202421]">
        <div>
          <div className="text-xs font-bold text-[#171918] dark:text-[#f5f7f4]">42</div>
          <div className="text-[10px] text-[#7b817d] dark:text-[#818982]">Blocks</div>
        </div>
        <div>
          <div className="text-xs font-bold text-[#171918] dark:text-[#f5f7f4]">1.8k</div>
          <div className="text-[10px] text-[#7b817d] dark:text-[#818982]">Stars</div>
        </div>
        <div>
          <div className="text-xs font-bold text-[#171918] dark:text-[#f5f7f4]">MIT</div>
          <div className="text-[10px] text-[#7b817d] dark:text-[#818982]">License</div>
        </div>
      </div>
    </div>
  );
}

export function ProfileCardPreview(props: ComponentPreviewProps = {}) {
  return <ProfileCard {...props} />;
}

export const profileCard: ComponentItem = {
  id: "profile-card",
  title: "Profile Card",
  category: "cards",
  description:
    "Compact creator and team member card with an avatar badge, live availability pill, and clean metric summary row.",
  tags: ["card", "profile", "user"],
  component: ProfileCardPreview,
  code: {
    html: `<!-- Profile Card: Copy, paste, and use anywhere (Plain HTML & CSS + Tailwind compatible) -->
<div class="w-full max-w-[300px] rounded-2xl border border-[#dfe2de] bg-white p-4 shadow-xs transition-all duration-200 hover:border-[#625de8]/40 hover:shadow-md dark:border-[#303531] dark:bg-[#181b19]">
  <div class="flex items-center gap-3">
    <div class="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#625de8] to-[#918df4] text-xs font-bold text-white shadow-xs">
      AR
    </div>
    <div class="min-w-0 flex-1">
      <div class="flex items-center justify-between gap-2">
        <h3 class="truncate text-sm font-bold text-[#171918] dark:text-[#f5f7f4]">Alex Rivera</h3>
        <span class="inline-flex items-center gap-1 rounded-full bg-[#c7f36b]/35 px-2 py-0.5 text-[10px] font-semibold text-[#171918] dark:bg-[#c7f36b]/20 dark:text-[#c7f36b]">
          <span class="size-1.5 rounded-full bg-[#10b981]"></span>
          Available
        </span>
      </div>
      <p class="truncate text-xs text-[#555a57] dark:text-[#b6bcb8]">Design Engineer</p>
    </div>
  </div>
  <div class="mt-3.5 grid grid-cols-3 gap-2 rounded-xl bg-[#f3f4f2] p-2.5 text-center dark:bg-[#202421]">
    <div>
      <div class="text-xs font-bold text-[#171918] dark:text-[#f5f7f4]">42</div>
      <div class="text-[10px] text-[#7b817d] dark:text-[#818982]">Blocks</div>
    </div>
    <div>
      <div class="text-xs font-bold text-[#171918] dark:text-[#f5f7f4]">1.8k</div>
      <div class="text-[10px] text-[#7b817d] dark:text-[#818982]">Stars</div>
    </div>
    <div>
      <div class="text-xs font-bold text-[#171918] dark:text-[#f5f7f4]">MIT</div>
      <div class="text-[10px] text-[#7b817d] dark:text-[#818982]">License</div>
    </div>
  </div>
</div>`,

    react: `// React + Tailwind CSS
export function ProfileCard({
  name = "Alex Rivera",
  role = "Design Engineer",
  initials = "AR",
  status = "Available",
  className = "",
}: {
  name?: string;
  role?: string;
  initials?: string;
  status?: string;
  className?: string;
}) {
  return (
    <div
      className={\`w-full max-w-[300px] rounded-2xl border border-[#dfe2de] bg-white p-4 shadow-xs transition-all duration-200 hover:border-[#625de8]/40 hover:shadow-md dark:border-[#303531] dark:bg-[#181b19] \${className}\`}
    >
      <div className="flex items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#625de8] to-[#918df4] text-xs font-bold text-white shadow-xs">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-sm font-bold text-[#171918] dark:text-[#f5f7f4]">{name}</h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#c7f36b]/35 px-2 py-0.5 text-[10px] font-semibold text-[#171918] dark:bg-[#c7f36b]/20 dark:text-[#c7f36b]">
              <span className="size-1.5 rounded-full bg-[#10b981]" />
              {status}
            </span>
          </div>
          <p className="truncate text-xs text-[#555a57] dark:text-[#b6bcb8]">{role}</p>
        </div>
      </div>
      <div className="mt-3.5 grid grid-cols-3 gap-2 rounded-xl bg-[#f3f4f2] p-2.5 text-center dark:bg-[#202421]">
        <div>
          <div className="text-xs font-bold text-[#171918] dark:text-[#f5f7f4]">42</div>
          <div className="text-[10px] text-[#7b817d] dark:text-[#818982]">Blocks</div>
        </div>
        <div>
          <div className="text-xs font-bold text-[#171918] dark:text-[#f5f7f4]">1.8k</div>
          <div className="text-[10px] text-[#7b817d] dark:text-[#818982]">Stars</div>
        </div>
        <div>
          <div className="text-xs font-bold text-[#171918] dark:text-[#f5f7f4]">MIT</div>
          <div className="text-[10px] text-[#7b817d] dark:text-[#818982]">License</div>
        </div>
      </div>
    </div>
  );
}`,
  },
};
