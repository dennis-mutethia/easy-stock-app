'use client';
// ← This is now correctly at the very top!

export default function LogoutButton() {
  return (
    <button
      type="submit"
      className="bg-red-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-red-700 transition shadow-md"
    >
      Logout
    </button>
  );
}