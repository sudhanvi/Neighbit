import { redirect } from 'next/navigation';

export default function Home() {
  // For now, redirect to sign-in. Later, this could check for an active session.
  redirect('/sign-in');
  return null;
}
