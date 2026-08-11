const TONES = {
  error: 'bg-rose-50 border-rose-200 text-rose-700',
  success: 'bg-sage-50 border-sage-200 text-sage-800',
};

export default function FormBanner({ tone = 'error', children }) {
  if (!children) return null;

  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm ${TONES[tone]}`}>
      {children}
    </div>
  );
}
