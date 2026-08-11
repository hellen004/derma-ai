import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import TextField from '../../components/ui/TextField';
import PasswordField from '../../components/ui/PasswordField';
import Button from '../../components/ui/Button';
import GoogleButton from '../../components/ui/GoogleButton';
import Divider from '../../components/ui/Divider';
import FormBanner from '../../components/ui/FormBanner';
import { useAuth } from '../../context/AuthContext';
import { getAuthErrorMessage } from '../../utils/firebaseErrors';

const MIN_PASSWORD_LENGTH = 8;

export default function SignupPage() {
  const { signUp, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmError, setConfirmError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  async function handleGoogleSignIn() {
    setFormError('');
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      navigate('/', { replace: true });
    } catch (err) {
      setFormError(getAuthErrorMessage(err));
    } finally {
      setGoogleLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    setConfirmError('');

    if (password.length < MIN_PASSWORD_LENGTH) {
      setFormError(`Please choose a password with at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (password !== confirmPassword) {
      setConfirmError('Passwords don’t match.');
      return;
    }

    setSubmitting(true);
    try {
      await signUp(email, password, name.trim() || undefined);
      navigate('/', { replace: true });
    } catch (err) {
      setFormError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout title="Create your account" subtitle="A few details and you’re in.">
      <div className="space-y-4">
        <FormBanner tone="error">{formError}</FormBanner>

        <GoogleButton loading={googleLoading} onClick={handleGoogleSignIn}>
          Sign up with Google
        </GoogleButton>

        <Divider>or</Divider>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <TextField
          id="name"
          label="Name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <TextField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <PasswordField
          id="password"
          label="Password"
          autoComplete="new-password"
          required
          helperText={`At least ${MIN_PASSWORD_LENGTH} characters.`}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <PasswordField
          id="confirm-password"
          label="Confirm password"
          autoComplete="new-password"
          required
          error={confirmError}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <Button type="submit" loading={submitting}>
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-sage-600">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-rose-500 hover:text-rose-600">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
