import Droplet from '../ui/Droplet';

export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Droplet variant="solid" className="h-6 w-5 text-rose-400" />
      <span className="font-display text-xl text-sage-900">Derma AI</span>
    </div>
  );
}
