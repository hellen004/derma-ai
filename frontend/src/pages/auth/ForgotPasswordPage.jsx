import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import TextField from '../../components/ui/TextField';
import Button from '../../components/ui/Button';
import FormBanner from '../../components/ui/FormBanner';
import { useAuth } from '../../context/AuthContext';
import { getAuthErrorMessage } from '../../utils/firebaseErrors';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();

  const [email, setEmail] = useState('');
  const [formError, setFormError] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (err) {
      // Firebase's user-not-found here would leak account existence — show the
      // same success state as a real send instead.
      if (err?.code === 'auth/user-not-found') {
        setSent(true);
      } else {
        setFormError(getAuthErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout title="Reset your password" subtitle="We’ll email you a link to get back in.">
      {sent ? (
        <FormBanner tone="success">
          If an account exists for {email}, a reset link is on its way. Check your inbox.
        </FormBanner>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormBanner tone="error">{formError}</FormBanner>

          <TextField
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Button type="submit" loading={submitting}>
            Send reset link
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-sage-600">
        <Link to="/login" className="font-medium text-rose-500 hover:text-rose-600">
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
