import { Link } from 'react-router-dom';
import Droplet from '../ui/Droplet';
import Logo from '../brand/Logo';

export default function MarketingLayout({ backTo = '/', children }) {
  return (
    <div className="relative overflow-hidden bg-bone">
      <Droplet variant="soft" className="absolute -left-24 -top-24 h-96 w-80 text-sage-300" />
      <Droplet variant="soft" className="absolute right-0 top-64 h-72 w-60 text-rose-300" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-12">
        <div className="flex items-center justify-between">
          <Logo />
          <Link to={backTo} className="text-sm font-medium text-sage-600 hover:text-sage-800">
            ← Back
          </Link>
        </div>

        {children}
      </div>
    </div>
  );
}
