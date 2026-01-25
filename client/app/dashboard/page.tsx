'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Dashboard() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        // 1. Check if user is logged in
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');

        if (!token || !userData) {
            router.push('/login'); // Kick them out if not logged in
        } else {
            setUser(JSON.parse(userData));
        }
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/login');
    };

    if (!user) return null; // Don't show anything while checking auth

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* Navbar */}
            <nav className="p-4 bg-white/10 backdrop-blur-md border-b border-white/10 flex justify-between items-center">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Uni-Hack
                </h1>
                <div className="flex items-center gap-4">
                    <span>Hello, {user.name}</span>
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-red-500/80 hover:bg-red-500 rounded-lg text-sm transition"
                    >
                        Log Out
                    </button>
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="p-8 max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold mb-8">What do you want to do today?</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Card 1: PDF Tools */}
                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition cursor-pointer group">
                        <div className="h-12 w-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-500 transition">
                            📄
                        </div>
                        <h3 className="text-xl font-bold mb-2">PDF Tools</h3>
                        <p className="text-gray-400">Convert PDF to Word, Word to PDF, and more.</p>
                    </div>

                    {/* Card 2: Video Downloader */}
                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-pink-500 transition cursor-pointer group">
                        <div className="h-12 w-12 bg-pink-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-pink-500 transition">
                            🎥
                        </div>
                        <h3 className="text-xl font-bold mb-2">Video Downloader</h3>
                        <p className="text-gray-400">Download from YT, FB, Insta without watermark.</p>
                    </div>

                    {/* Card 3: Note Scanner */}
                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition cursor-pointer group">
                        <div className="h-12 w-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-500 transition">
                            📝
                        </div>
                        <h3 className="text-xl font-bold mb-2">Note Scanner</h3>
                        <p className="text-gray-400">Scan handwritten notes and convert to PDF.</p>
                    </div>
                    <Link href="/tools/image-converter">
                        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition cursor-pointer group">
                            <div className="h-12 w-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-500 transition">
                                🖼️
                            </div>
                            <h3 className="text-xl font-bold mb-2">Image Converter</h3>
                            <p className="text-gray-400">Convert JPG images to PNG format instantly.</p>
                        </div>
                    </Link>
                    <Link href="/tools/pdf-to-text">
                        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition cursor-pointer group">
                            <div className="h-12 w-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-500 transition">
                                📝
                            </div>
                            <h3 className="text-xl font-bold mb-2">Note Extractor</h3>
                            <p className="text-gray-400">Extract text from PDF lecture slides instantly.</p>
                        </div>
                    </Link>
                    <Link href="/tools/video-downloader">
                        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-pink-500 transition cursor-pointer group">
                            <div className="h-12 w-12 bg-pink-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-pink-500 transition">
                                🎥
                            </div>
                            <h3 className="text-xl font-bold mb-2">Video Downloader</h3>
                            <p className="text-gray-400">Download lecture videos from YouTube for offline viewing.</p>
                        </div>
                    </Link>
                </div>
            </main>
        </div>
    );
}