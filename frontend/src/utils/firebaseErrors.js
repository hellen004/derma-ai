// Firebase Auth error codes are stable but not written for end users.
// This maps the codes we can realistically hit in the auth flow to copy
// a person can act on. Unknown codes fall back to a safe generic message.
const MESSAGES = {
  'auth/email-already-in-use': 'An account with this email already exists. Try signing in instead.',
  'auth/invalid-email': 'That email address doesn’t look right. Double-check it and try again.',
  'auth/weak-password': 'Please choose a password with at least 8 characters.',
  'auth/user-not-found': 'We couldn’t find an account with that email.',
  'auth/wrong-password': 'That password doesn’t match. Try again or reset your password.',
  'auth/invalid-credential': 'That email or password doesn’t match our records.',
  'auth/user-disabled': 'This account has been disabled. Contact support if you think this is a mistake.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment before trying again.',
  'auth/network-request-failed': 'We couldn’t reach the server. Check your connection and try again.',
  'auth/requires-recent-login': 'Please sign in again to continue.',
  'auth/popup-closed-by-user': 'The sign-in window was closed before finishing. Please try again.',
  'auth/popup-blocked': 'Your browser blocked the sign-in window. Please allow pop-ups for this site and try again.',
  'auth/cancelled-popup-request': 'Only one sign-in window can be open at a time.',
  'auth/account-exists-with-different-credential':
    'An account already exists with this email using a different sign-in method.',
};

const FALLBACK = 'Something went wrong on our end. Please try again in a moment.';

export function getAuthErrorMessage(error) {
  const code = error?.code || '';
  return MESSAGES[code] || FALLBACK;
}
