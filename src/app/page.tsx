// src/app/page.tsx
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export default async function Home() {
  const token = (await cookies()).get('auth_token')?.value;

  if (token) {
    redirect('/dashboard');
  } else {
    redirect('/login');
  }

  // This will never render, but keeps TypeScript happy
  return null;
}