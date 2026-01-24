'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    university: '',
    universityYear: '',
    degreeStream: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Lists matching your Backend Models
  const universities = [
    'University of Colombo', 'University of Peradeniya', 'University of Moratuwa',
    'University of Sri Jayewardenepura', 'University of Kelaniya', 'University of Ruhuna',
    'University of Jaffna', 'SLIIT', 'NSBM Green University', 'Other'
  ];

  const streams = [
    'Computer Science', 'Software Engineering', 'Information Technology (IT)',
    'Medicine', 'Engineering', 'Arts', 'Management / Commerce', 'Other'
  ];

  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Final Year'];

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          university: formData.university,
          universityYear: formData.universityYear,
          degreeStream: formData.degreeStream,
          password: formData.password
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // Registration successful, redirect to Verify Email page
        // We will build this page next!
        localStorage.setItem('userEmail', formData.email); // Save email for the next step
        alert('Registration Successful! Check your email for the code.');
        router.push('/verify');
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Something went wrong. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-xl w-full max-w-lg">
        <h2 className="text-3xl font-bold text-white text-center mb-6">Join Uni-Hack</h2>
        
        {error && <div className="bg-red-500/80 text-white p-3 rounded mb-4 text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input name="firstName" placeholder="First Name" onChange={handleChange} required 
              className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50" />
            <input name="lastName" placeholder="Last Name" onChange={handleChange} required 
              className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50" />
          </div>

          <input type="email" name="email" placeholder="University Email" onChange={handleChange} required 
            className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select name="university" onChange={handleChange} required className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none [&>option]:bg-purple-600">
              <option value="">Select University</option>
              {universities.map(u => <option key={u} value={u}>{u}</option>)}
            </select>

            <select name="universityYear" onChange={handleChange} required className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none [&>option]:bg-purple-600">
              <option value="">Select Year</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>

          <select name="degreeStream" onChange={handleChange} required className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none [&>option]:bg-purple-600">
            <option value="">Select Degree Stream</option>
            {streams.map(s => <option key={s} value={s}>{s}</option>)}
          </select>

          <input type="password" name="password" placeholder="Password" onChange={handleChange} required 
            className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50" />
          
          <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} required 
            className="w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50" />

          <button type="submit" disabled={loading} 
            className="w-full py-3 bg-white text-purple-600 font-bold rounded-lg hover:bg-opacity-90 transition disabled:opacity-50">
            {loading ? 'Registering...' : 'Create Account'}
          </button>
        </form>

        <p className="text-white/80 text-center mt-4">
          Already have an account? <Link href="/login" className="underline hover:text-white">Log in</Link>
        </p>
      </div>
    </div>
  );
}