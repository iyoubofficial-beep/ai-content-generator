"use client";

interface Option<T extends string> {
  value: T;
  label: string;
}

interface OptionGroupProps<T extends string> {
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
}

export function OptionGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  disabled = false,
}: OptionGroupProps<T>) {
  return (
    <fieldset disabled={disabled} className="space-y-2.5">
      <legend className="text-xs font-medium uppercase tracking-widest text-slate-400">
        {label}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={[
                "rounded-xl border px-3.5 py-2 text-sm font-medium transition-all duration-200",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-glow/70",
                "disabled:cursor-not-allowed disabled:opacity-50",
                active
                  ? "border-accent/70 bg-accent/15 text-white shadow-[0_0_0_1px_rgba(124,92,255,0.4),0_8px_24px_-12px_rgba(124,92,255,0.8)]"
                  : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.06]",
              ].join(" ")}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
