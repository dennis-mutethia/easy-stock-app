import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import LogoutButton from './LogoutButton'; // Import the client component

export default async function Dashboard() {
  const token = (await cookies()).get('auth_token')?.value;

  if (!token) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Dashboard</h1>
        <p className="text-lg text-gray-600 mb-8">
          You are successfully logged in!
        </p>

        <form action="/api/logout" method="POST">
          <LogoutButton />
        </form>
      </div>
    </div>
  );
}