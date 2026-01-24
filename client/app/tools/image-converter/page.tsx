'use client';

import { useState } from 'react';

export default function ImageConverter() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleConvert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      // 1. Send file to backend
      const res = await fetch('http://localhost:5000/api/tools/convert-image', {
        method: 'POST',
        body: formData, // No 'Content-Type' header needed (browser sets it for FormData)
      });

      if (res.ok) {
        // 2. Receive the "Blob" (the image data)
        const blob = await res.blob();
        
        // 3. Create a hidden link to trigger download
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `converted-${file.name.split('.')[0]}.png`; // New filename
        document.body.appendChild(a);
        a.click();
        a.remove();
        alert("Downloaded Successfully!");
      } else {
        alert("Conversion failed.");
      }
    } catch (err) {
      alert("Error connecting to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-2xl mx-auto bg-gray-800 p-8 rounded-xl border border-gray-700">
        <h1 className="text-3xl font-bold mb-6 text-purple-400">JPG to PNG Converter</h1>
        
        <form onSubmit={handleConvert} className="space-y-6">
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-10 text-center hover:border-purple-500 transition relative">
            <input 
              type="file" 
              accept="image/jpeg, image/jpg" 
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            {file ? (
              <div className="text-green-400 font-bold">{file.name}</div>
            ) : (
              <div className="text-gray-400">
                <span className="text-purple-400 font-bold">Click to Upload</span> or drag and drop<br/>
                JPG/JPEG only
              </div>
            )}
          </div>

          <button 
            type="submit" 
            disabled={!file || loading}
            className="w-full py-4 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Converting...' : 'Convert to PNG'}
          </button>
        </form>
      </div>
    </div>
  );
}