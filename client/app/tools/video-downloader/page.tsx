'use client';

import { useState } from 'react';

export default function VideoDownloader() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/tools/download-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      if (res.ok) {
        // Handle the file stream
        const blob = await res.blob();
        const downloadUrl = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = downloadUrl;
        a.download = "video.mp4"; // The browser might rename this based on headers
        document.body.appendChild(a);
        a.click();
        a.remove();
      } else {
        alert("Download failed. The URL might be invalid or restricted.");
      }
    } catch (err) {
      alert("Server connection error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-2xl mx-auto bg-gray-800 p-8 rounded-xl border border-gray-700">
        <h1 className="text-3xl font-bold mb-2 text-pink-500">Video Downloader</h1>
        <p className="text-gray-400 mb-8">Paste a YouTube link below to save it for offline study.</p>
        
        <form onSubmit={handleDownload} className="space-y-6">
          <div>
            <input 
              type="text" 
              placeholder="Paste YouTube URL here..." 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full p-4 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-pink-500 focus:outline-none transition"
            />
          </div>

          <button 
            type="submit" 
            disabled={!url || loading}
            className="w-full py-4 bg-pink-600 hover:bg-pink-700 rounded-lg font-bold transition disabled:opacity-50"
          >
            {loading ? 'Processing Video...' : 'Download Video'}
          </button>
        </form>
      </div>
    </div>
  );
}