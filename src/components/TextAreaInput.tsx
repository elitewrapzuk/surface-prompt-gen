interface TextAreaInputProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}

/** Reusable textarea with label */
export function TextAreaInput({
  id,
  label,
  placeholder,
  value,
  onChange,
  rows = 3,
}: TextAreaInputProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-zinc-300 mb-1.5"
      >
        {label}
        <span className="ml-2 text-xs text-zinc-500 font-normal">optional</span>
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition resize-y focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      />
    </div>
  );
}
