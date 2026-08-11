import { useState } from 'react';

function EyeIcon({ hidden }) {
  return hidden ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M6.6 6.6C4.5 8 3 10 3 12c0 0 3.5 6 9 6 1.7 0 3.2-.5 4.4-1.2M17.4 17.4C19.5 16 21 14 21 12c0 0-1.2-2.1-3.3-3.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

export default function PasswordField({ id, label, error, helperText, required = false, className = '', ...inputProps }) {
  const [visible, setVisible] = useState(false);
  const errorId = error ? `${id}-error` : undefined;
  const helperId = helperText ? `${id}-helper` : undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-sage-800">
        {label}
        {required && <span className="text-rose-500"> *</span>}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId || helperId}
          className={`w-full rounded-xl border bg-bone-100 px-3.5 py-2.5 pr-11 text-sage-900 placeholder:text-sage-400 focus:outline-none focus:ring-2 focus:ring-offset-1 ${
            error
              ? 'border-rose-300 focus:ring-rose-300'
              : 'border-sage-200 focus:border-sage-400 focus:ring-sage-300'
          }`}
          {...inputProps}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-sage-500 hover:text-sage-700"
        >
          <EyeIcon hidden={visible} />
        </button>
      </div>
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
