export default function Toggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  size = 'md',
}: {
  checked: boolean
  onChange: (value: boolean) => void
  label?: string
  description?: string
  disabled?: boolean
  size?: 'sm' | 'md'
}) {
  const track = size === 'sm' ? 'h-5 w-9' : 'h-6 w-11'
  const knob = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'
  const shift = size === 'sm' ? 'translate-x-4' : 'translate-x-5'

  const control = (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex shrink-0 items-center rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50 ${track} ${
        checked ? 'border-brand bg-brand' : 'border-line-strong bg-hover-strong'
      }`}
    >
      <span
        className={`pointer-events-none inline-block rounded-full bg-white shadow transition-transform ${knob} ${
          checked ? shift : 'translate-x-0.5'
        }`}
      />
    </button>
  )

  if (!label && !description) return control

  return (
    <label className="flex cursor-pointer items-start justify-between gap-4">
      <span className="min-w-0">
        {label && <span className="block text-sm font-medium text-fg-primary">{label}</span>}
        {description && <span className="mt-0.5 block text-xs text-fg-muted">{description}</span>}
      </span>
      {control}
    </label>
  )
}
