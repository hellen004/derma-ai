import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Logo from '../components/brand/Logo';

// Placeholder landing page. The real chat UI lands in Phase 6.
export default function HomePage() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-bone px-6 text-center">
      <Logo />
      <p className="text-sage-700">
        Signed in as <span className="font-medium">{user?.email}</span>
      </p>
      <Button variant="ghost" className="w-auto" onClick={logout}>
        Sign out
      </Button>
    </div>
  );
}
