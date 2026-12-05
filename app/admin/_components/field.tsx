import { cn } from "@/lib/utils";

export const controlClassName =
  "w-full rounded-[3px] border border-line bg-bg px-3 py-2.5 text-fg transition-colors duration-150 placeholder:text-muted/60 hover:border-line-strong focus:border-fg focus:outline-none";

/** Grows with its content (CSS field-sizing), so long copy is edited without an inner scrollbar. */
export const textareaClassName = cn(controlClassName, "field-sizing-content resize-none leading-relaxed");

type FieldProps = {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
};

export function Field({ label, hint, children, className }: FieldProps) {
  return (
    <label className={cn("flex flex-col gap-2", className)}>
      <span className="flex items-baseline justify-between gap-4 text-sm">
        {label}
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

type PanelProps = {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function Panel({ title, action, children, className }: PanelProps) {
  return (
    <section className={cn("flex flex-col rounded-[4px] border border-line bg-cell", className)}>
      <header className="flex min-h-12 items-center justify-between gap-4 border-b border-line px-5">
        <h2 className="text-sm text-muted">{title}</h2>
        {action}
      </header>
      <div className="flex flex-col gap-5 p-5">{children}</div>
    </section>
  );
}

type SegmentedProps<Value extends string> = {
  label: string;
  options: readonly { value: Value; label: React.ReactNode }[];
  value: Value;
  onChange: (value: Value) => void;
};

export function Segmented<Value extends string>({ label, options, value, onChange }: SegmentedProps<Value>) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-[3px] border border-line bg-bg p-0.5">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-[2px] px-3 py-1.5 text-sm transition-colors duration-150",
            option.value === value ? "bg-cell-raised text-fg" : "text-muted hover:text-fg",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
