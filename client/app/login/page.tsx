'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        // 1. Save the token and user info
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify({
            name: data.firstName,
            email: data.email,
            role: data.role
        }));

        alert('Login Successful!');
        
        // 2. Redirect based on role (Admin or Student)
        if (data.role === 'admin') {
            window.location.href = 'http://localhost:3001'; // Admin Panel Port (we will set this up later)
        } else {
            router.push('/dashboard'); // Main App
        }
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Something went wrong. Is backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-white text-center mb-6">Welcome Back</h2>
        
        {error && <div className="bg-red-500/80 text-white p-3 rounded mb-4 text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <input 
            type="email" 
            name="email" 
            placeholder="University Email" 
            onChange={handleChange} 
            required 
            className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50" 
          />

          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            onChange={handleChange} 
            required 
            className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50" 
          />

          <button 
            type="submit" 
            disabled={loading} 
            className="w-full py-3 bg-white text-purple-600 font-bold rounded-lg hover:bg-opacity-90 transition disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>

        <p className="text-white/80 text-center mt-4">
          Don't have an account? <Link href="/register" className="underline hover:text-white">Register</Link>
        </p>
        <p className="text-white/60 text-sm text-center mt-2">
           <Link href="/forgot-password" className="hover:text-white">Forgot Password?</Link>
        </p>
      </div>
    </div>
  );
}