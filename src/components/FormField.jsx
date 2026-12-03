/**
 * Accessible form field supporting input, select, and textarea with inline error messaging.
 */
export function FormField({
  id,
  label,
  type = 'text',
  as = 'input',
  error,
  required = false,
  options = [],
  className = '',
  ...props
}) {
  const errorId = `${id}-error`;
  const baseInputClasses =
    'w-full bg-transparent border-b border-charcoal/30 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-bronze focus:outline-none transition-colors duration-200 rounded-none';
  const errorBorder = error ? 'border-red-700 focus:border-red-700' : '';

  return (
    <div className={`flex flex-col ${className}`}>
      <label
        htmlFor={id}
        className="label-uppercase text-muted mb-1.5 flex items-center gap-1"
      >
        <span>{label}</span>
        {required && (
          <span aria-hidden="true" className="text-bronze">
            *
          </span>
        )}
      </label>

      {as === 'textarea' ? (
        <textarea
          id={id}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${baseInputClasses} ${errorBorder} min-h-[110px] resize-y`}
          {...props}
        />
      ) : as === 'select' ? (
        <select
          id={id}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${baseInputClasses} ${errorBorder} cursor-pointer`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-ivory text-charcoal">
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${baseInputClasses} ${errorBorder}`}
          {...props}
        />
      )}

      <div id={errorId} aria-live="polite" className="min-h-[1.25rem] mt-1">
        {error && <p className="text-xs text-red-700">{error}</p>}
      </div>
    </div>
  );
}
