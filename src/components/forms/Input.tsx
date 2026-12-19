import React, { forwardRef, useId } from 'react'

type InputSize = 'sm' | 'md' | 'lg'

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Visible label rendered above the input */
  label?: string
  /** Helper text shown below the input (hidden when `error` is set) */
  hint?: string
  /** Error message; also puts the input into an error state */
  error?: string
  /** Size of the input */
  size?: InputSize
  /** Element rendered inside the input on the left (e.g. an icon) */
  leftIcon?: React.ReactNode
  /** Element rendered inside the input on the right (e.g. an icon or button) */
  rightIcon?: React.ReactNode
  /** Make the input stretch to the full width of its container */
  fullWidth?: boolean
  /** Extra classes for the outer wrapper */
  wrapperClassName?: string
}

const sizeClasses: Record<InputSize, string> = {
  sm: 'h-8 px-2.5 text-sm',
  md: 'h-10 px-3 text-sm',
  lg: 'h-12 px-4 text-base',
}

const iconPadding: Record<InputSize, { left: string; right: string }> = {
  sm: { left: 'pl-8', right: 'pr-8' },
  md: { left: 'pl-10', right: 'pr-10' },
  lg: { left: 'pl-12', right: 'pr-12' },
}

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ')

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      hint,
      error,
      size = 'md',
      leftIcon,
      rightIcon,
      fullWidth = true,
      wrapperClassName,
      className,
      id,
      disabled,
      required,
      type = 'text',
      ...rest
    },
    ref
  ) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const messageId = `${inputId}-message`
    const hasError = Boolean(error)
    const message = error ?? hint

    return (
      <div className={cn('flex flex-col gap-1.5', fullWidth ? 'w-full' : 'w-auto', wrapperClassName)}>
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
            {label}
            {required && <span className="ml-0.5 text-red-500">*</span>}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            required={required}
            aria-invalid={hasError}
            aria-describedby={message ? messageId : undefined}
            className={cn(
              'block w-full rounded-md border bg-white text-gray-900 placeholder:text-gray-400',
              'transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0',
              'disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500',
              sizeClasses[size], leftIcon ? iconPadding[size].left : undefined,
              rightIcon ? iconPadding[size].right : undefined,
              hasError
                ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                : 'border-gray-300 focus:border-primary focus:ring-primary/20',
              className
            )}
            {...rest}
          />

          {rightIcon && (
            <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
              {rightIcon}
            </span>
          )}
        </div>

        {message && (
          <p
            id={messageId}
            role={hasError ? 'alert' : undefined}
            className={cn('text-sm', hasError ? 'text-red-600' : 'text-gray-500')}
          >
            {message}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input

