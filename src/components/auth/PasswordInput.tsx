import { useState } from 'react'
import { Eye, EyeSlash } from '@phosphor-icons/react'

export default function PasswordInput({
  id,
  value,
  onChange,
  autoComplete = 'current-password',
  placeholder = '••••••••',
  invalid = false,
  describedBy,
  inputRef,
}: {
  id: string
  value: string
  onChange: (value: string) => void
  autoComplete?: string
  placeholder?: string
  invalid?: boolean
  describedBy?: string
  inputRef?: React.Ref<HTMLInputElement>
}) {
  const [show, setShow] = useState(false)

  return (
    <div className="relative">
      <input
        id={id}
        ref={inputRef}
        type={show ? 'text' : 'password'}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        required
        className={`field pr-11 ${invalid ? 'border-danger focus:border-danger' : ''}`}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? 'Sembunyikan password' : 'Tampilkan password'}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-fg-muted transition-colors hover:bg-hover-strong hover:text-fg-primary"
      >
        {show ? <EyeSlash size={16} /> : <Eye size={16} />}
      </button>
    </div>
  )
}
