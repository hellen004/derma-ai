import { Routes, Route } from 'react-router-dom';
import RequireAuth from './components/routing/RequireAuth';
import RedirectIfAuthed from './components/routing/RedirectIfAuthed';
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import HomePage from './pages/HomePage';
import ComingSoonPage from './pages/ComingSoonPage';
import AboutPage from './pages/AboutPage';
import PartnersPage from './pages/PartnersPage';

// Flip VITE_COMING_SOON_MODE to "false" once the product is ready to open up —
// no code change needed. While true, every route (auth included) shows the
// waitlist page instead. /about and /partners stay reachable either way.
const COMING_SOON_MODE = import.meta.env.VITE_COMING_SOON_MODE !== 'false';

// Chat UI (the real home experience) lands in Phase 6.
export default function App() {
  if (COMING_SOON_MODE) {
    return (
      <Routes>
        <Route path="/about" element={<AboutPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="*" element={<ComingSoonPage />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/about" element={<AboutPage />} />
      <Route path="/partners" element={<PartnersPage />} />

      <Route element={<RedirectIfAuthed />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>

      <Route element={<RequireAuth />}>
        <Route path="/" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
