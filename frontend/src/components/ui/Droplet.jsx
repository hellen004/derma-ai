// The one signature shape for this product: a soft, slightly asymmetric
// droplet. Used as decoration (blurred, oversized) and as small solid
// accents (e.g. next to the wordmark) — never as a literal water-drop icon.
export default function Droplet({ className = '', variant = 'solid' }) {
  const fill = variant === 'solid' ? 'currentColor' : 'url(#droplet-soft-gradient)';

  return (
    <svg viewBox="0 0 100 120" fill="none" className={className} aria-hidden="true">
      {variant === 'soft' && (
        <defs>
          <linearGradient id="droplet-soft-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.35" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M50 4C58 28 92 54 92 82C92 103 73 118 50 118C27 118 8 103 8 82C8 54 42 28 50 4Z"
        fill={fill}
      />
    </svg>
  );
}
