export default function TextField({
  id,
  label,
  error,
  helperText,
  required = false,
  className = '',
  ...inputProps
}) {
  const errorId = error ? `${id}-error` : undefined;
  const helperId = helperText ? `${id}-helper` : undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-sage-800">
        {label}
        {required && <span className="text-rose-500"> *</span>}
      </label>
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId || helperId}
        className={`mt-1.5 w-full rounded-xl border bg-bone-100 px-3.5 py-2.5 text-sage-900 placeholder:text-sage-400 focus:outline-none focus:ring-2 focus:ring-offset-1 ${
          error
            ? 'border-rose-300 focus:ring-rose-300'
            : 'border-sage-200 focus:border-sage-400 focus:ring-sage-300'
        }`}
        {...inputProps}
      />
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-sm text-rose-600">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="mt-1.5 text-sm text-sage-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
