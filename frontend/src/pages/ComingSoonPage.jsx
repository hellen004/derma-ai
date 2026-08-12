import { useState } from 'react';
import { Link } from 'react-router-dom';
import Droplet from '../components/ui/Droplet';
import Logo from '../components/brand/Logo';
import TextField from '../components/ui/TextField';
import Button from '../components/ui/Button';
import FormBanner from '../components/ui/FormBanner';
import api from '../services/api';

function getWaitlistErrorMessage(err) {
  if (!err.response) return 'We couldn’t reach the server. Check your connection and try again.';
  return err.response.data?.error?.message || 'Something went wrong on our end. Please try again in a moment.';
}

export default function ComingSoonPage() {
  const [email, setEmail] = useState('');
  const [formError, setFormError] = useState('');
  const [joined, setJoined] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    try {
      await api.post('/api/waitlist', { email });
      setJoined(true);
    } catch (err) {
      setFormError(getWaitlistErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-bone px-6">
      <Droplet variant="soft" className="absolute -left-24 -top-24 h-96 w-80 text-sage-300" />
      <Droplet variant="soft" className="absolute -bottom-24 -right-16 h-96 w-80 text-rose-300" />

      <div className="relative z-10 w-full max-w-md text-center">
        <div className="flex justify-center">
          <Logo />
        </div>

        <h1 className="mt-8 font-display text-4xl leading-tight text-sage-900">
          Something good is brewing.
        </h1>
        <p className="mt-3 text-sage-600">
          Derma AI is almost ready. Join the waitlist and we’ll let you know the moment we open the doors.
        </p>

        <div className="mt-8 rounded-tl-[2.5rem] rounded-tr-2xl rounded-bl-2xl rounded-br-[2.5rem] border border-sage-100 bg-bone-100 p-8 text-left">
          {joined ? (
            <FormBanner tone="success">
              You're on the list! We'll email {email} as soon as Derma AI is ready.
            </FormBanner>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormBanner tone="error">{formError}</FormBanner>

              <TextField
                id="waitlist-email"
                label="Email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <Button type="submit" loading={submitting}>
                Join the waitlist
              </Button>
            </form>
          )}
        </div>

        <p className="mt-6 text-sm text-sage-500">
          <Link to="/about" className="font-medium text-rose-500 hover:text-rose-600">
            Learn more about Derma AI
          </Link>
        </p>
      </div>
    </div>
  );
}
