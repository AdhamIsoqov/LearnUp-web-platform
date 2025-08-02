import React from 'react'
import { cn } from '@/utils'
import { Eye, EyeOff, AlertCircle } from 'lucide-react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  required?: boolean
  showPasswordToggle?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      label,
      error,
      helperText,
      icon,
      iconPosition = 'left',
      required,
      showPasswordToggle,
      id,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false)
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
    
    const inputType = type === 'password' && showPassword ? 'text' : type
    
    const baseClasses = 'flex h-10 w-full rounded-lg border bg-white px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors'
    
    const stateClasses = error
      ? 'border-red-300 focus-visible:ring-red-500'
      : 'border-gray-300 focus-visible:ring-primary-500 hover:border-gray-400'
    
    const iconClasses = iconPosition === 'left' ? 'pl-10' : 'pr-10'
    const passwordToggleClasses = type === 'password' ? 'pr-10' : ''
    
    return (
      <div className="w-full space-y-2">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-gray-700 flex items-center gap-1"
          >
            {label}
            {required && <span className="text-red-500">*</span>}
          </label>
        )}
        
        <div className="relative">
          {icon && iconPosition === 'left' && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              {icon}
            </div>
          )}
          
          <input
            id={inputId}
            type={inputType}
            className={cn(
              baseClasses,
              stateClasses,
              (icon && iconPosition === 'left') && iconClasses,
              passwordToggleClasses,
              className
            )}
            ref={ref}
            {...props}
          />
          
          {icon && iconPosition === 'right' && !showPasswordToggle && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              {icon}
            </div>
          )}
          
          {type === 'password' && showPasswordToggle && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          )}
          
          {error && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500">
              <AlertCircle className="h-4 w-4" />
            </div>
          )}
        </div>
        
        {(error || helperText) && (
          <div className="flex items-start gap-1">
            {error && (
              <AlertCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
            )}
            <p
              className={cn(
                'text-sm',
                error ? 'text-red-600' : 'text-gray-500'
              )}
            >
              {error || helperText}
            </p>
          </div>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input 