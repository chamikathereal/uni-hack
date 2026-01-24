'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Verify() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // 1. Retrieve the email we saved during registration
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
      setEmail(storedEmail);
    } else {
      // If they somehow got here without registering, send them back
      router.push('/register');
    }
  }, [router]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // 2. Call your backend verification endpoint
      const res = await fetch('http://localhost:5000/api/auth/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess('Verification Successful! Redirecting...');
        // 3. Save the JWT Token so the user is logged in
        localStorage.setItem('token', data.token);
        localStorage.removeItem('userEmail'); // Clean up
        
        setTimeout(() => {
          // Redirect to the main app (we will build this next)
          router.push('/'); 
        }, 2000);
      } else {
        setError(data.message || 'Verification failed');
      }
    } catch (err) {
      setError('Connection error. Is backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Verify Email</h2>
        <p className="text-white/80 mb-6">
          Enter the 4-digit code sent to <br />
          <span className="font-semibold text-white">{email}</span>
        </p>

        {error && <div className="bg-red-500/80 text-white p-3 rounded mb-4">{error}</div>}
        {success && <div className="bg-green-500/80 text-white p-3 rounded mb-4">{success}</div>}

        <form onSubmit={handleVerify} className="space-y-6">
          <input
            type="text"
            maxLength={4}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="0000"
            className="w-full text-center text-4xl tracking-[0.5em] font-bold py-4 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-white text-purple-600 font-bold rounded-lg hover:bg-opacity-90 transition disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Verify Account'}
          </button>
        </form>
      </div>
    </div>
  );
}