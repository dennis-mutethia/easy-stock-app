// src/pages/Login.jsx
import { useState } from 'react';

export default function Login() {
  const API_BASE_URL = import.meta.env.PROD 
  ? 'https://easy-stock-backend.vercel.app' 
  : '/api';  // Uses Vite proxy in dev

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            phone: phone.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || data.message || 'Login failed');
      }

      // Adjust based on your actual response (common patterns)
      const token = data.access_token || data.token || data.accessToken;
      localStorage.setItem('token', token);

      setSuccess('Login successful! Redirecting...');

      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1000);

    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-12">
        {/* Optional subtle gradient overlay - remove if you don't want it */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-blue-900 opacity-30 pointer-events-none"></div>

        <div className="relative max-w-md w-full">  {/* ← This line changed */}
        {/* Logo / Title */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white mb-2">Easy Stock</h1>
          <p className="text-gray-400">Sign in to manage your inventory</p>
        </div>

        {/* Login Card */}
        <div className="bg-gray-900 bg-opacity-70 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-gray-800">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Phone Number */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0712345678"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-900 bg-opacity-50 border border-red-700 rounded-lg p-4">
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="bg-green-900 bg-opacity-50 border border-green-700 rounded-lg p-4">
                <p className="text-green-300 text-sm">{success}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-lg transform transition hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Optional footer links */}
          <div className="mt-6 text-center text-sm">
            <a href="#" className="text-gray-400 hover:text-purple-400 transition">
              Forgot password?
            </a>
          </div>
        </div>

        {/* Small footer */}
        <p className="text-center text-gray-500 text-xs mt-8">
          © 2026 Easy Stock App • Built by Dennis Muga
        </p>
      </div>
    </div>
  );
}