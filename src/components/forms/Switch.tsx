import { forwardRef, useId } from 'react'

export interface SwitchProps {
  label?: string
  hint?: string
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  onChange?: (checked: boolean) => void
  name?: string
}

const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, hint, checked, defaultChecked, disabled, onChange, name }, ref) => {
    const id = useId()

    return (
      <label
        htmlFor={id}
        className={[
          'inline-flex items-center gap-3',
          disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
        ].join(' ')}
      >
        <div className="relative">
          <input
            ref={ref}
            id={id}
            name={name}
            type="checkbox"
            role="switch"
            className="sr-only peer"
            checked={checked}
            defaultChecked={defaultChecked}
            disabled={disabled}
            onChange={(e) => onChange?.(e.target.checked)}
          />
          {/* track */}
          <div className="w-11 h-6 rounded-full border border-gray-300 bg-gray-200 transition-colors peer-checked:bg-primary peer-checked:border-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2" />
          {/* thumb */}
          <div className="absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
        </div>

        {(label || hint) && (
          <div className="flex flex-col">
            {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
            {hint && <span className="text-xs text-gray-500">{hint}</span>}
          </div>
        )}
      </label>
    )
  }
)

Switch.displayName = 'Switch'

export default Switch
