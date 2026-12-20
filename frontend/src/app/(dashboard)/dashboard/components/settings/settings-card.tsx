import type { SettingsCardProps } from "@/types/settings";

export function SettingsCard({
  title,
  description,
  icon,
  children,
  action,
}: SettingsCardProps) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-[#0A0A0A] p-6 shadow-sm">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h3 className="text-base font-semibold text-neutral-100">{title}</h3>
          {description && (
            <p className="mt-1 text-xs text-neutral-400">{description}</p>
          )}
        </div>
        {icon && <div className="text-neutral-500">{icon}</div>}
        {action && <div>{action}</div>}
      </div>
      {children}
    </div>
  );
}