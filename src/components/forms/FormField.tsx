import type { ReactNode } from "react";

export const inputClass =
  "border-brown/20 bg-cream-light text-ink placeholder:text-ink-muted/60 focus:border-brown w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors aria-invalid:border-red-700";

type Props = {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
};

/** Label + control + error message; give the control `aria-describedby={errorId(id)}` when `error` is set. */
export function FormField({ id, label, optional, error, className = "", children }: Props) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-ink text-sm font-medium">
        {label} {optional && <span className="text-ink-muted font-normal">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={errorId(id)} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export const errorId = (id: string) => `${id}-error`;
