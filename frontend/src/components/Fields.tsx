import { useId } from "react";
export function Input({
  label,
  value,
  onChange,
  type = "text",
  hint,
  maxLength,
  required = false,
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  type?: string;
  hint?: string;
  maxLength?: number;
  required?: boolean;
}) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {hint && <small id={id + "-hint"}>{hint}</small>}
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        required={required}
        aria-describedby={hint ? id + "-hint" : undefined}
      />
    </div>
  );
}
export function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
export function Multi({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <fieldset className="field choices">
      <legend>{label}</legend>
      <div className="options">
        {options.map((o) => (
          <label
            key={o}
            className={value.includes(o) ? "choice selected" : "choice"}
          >
            <input
              type="checkbox"
              checked={value.includes(o)}
              onChange={() =>
                onChange(
                  value.includes(o)
                    ? value.filter((v) => v !== o)
                    : [...value, o],
                )
              }
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
export function Check({
  label,
  checked,
  onChange,
  error,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
}) {
  return (
    <label className="check">
      <input
        type="checkbox"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "form-error" : undefined}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}
