import { useId } from 'react'

interface TextFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'tel' | 'email'
  autoComplete?: string
}

/** Free text input (names and contact details of the PDF sheet, D-028). */
export function TextField({ label, value, onChange, type = 'text', autoComplete = 'off' }: TextFieldProps) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold text-tcg-heading">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        maxLength={120}
        onChange={(event) => onChange(event.target.value)}
        className="w-full min-w-0 rounded border border-tcg-border bg-white px-4 py-3 text-tcg-input-text shadow-xs focus:border-tcg-primary focus:outline-2 focus:outline-tcg-primary/30"
      />
    </div>
  )
}
