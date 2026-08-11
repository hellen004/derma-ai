export default function Divider({ children }) {
  return (
    <div className="flex items-center gap-3 text-xs uppercase tracking-wide text-sage-400">
      <span className="h-px flex-1 bg-sage-200" />
      {children}
      <span className="h-px flex-1 bg-sage-200" />
    </div>
  );
}
