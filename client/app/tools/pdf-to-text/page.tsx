'use client';

import { useState } from 'react';

export default function PdfToText() {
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
    formData.append('file', file); // Backend expects field name 'file'

    try {
      const res = await fetch('http://localhost:5000/api/tools/pdf-to-text', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${file.name.split('.')[0]}-notes.txt`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        alert("Notes Extracted Successfully!");
      } else {
        alert("Extraction failed.");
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
        <h1 className="text-3xl font-bold mb-2 text-blue-400">PDF Note Extractor</h1>
        <p className="text-gray-400 mb-8">Upload your lecture slides (PDF) and we will extract the text for you.</p>
        
        <form onSubmit={handleConvert} className="space-y-6">
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-10 text-center hover:border-blue-500 transition relative">
            <input 
              type="file" 
              accept="application/pdf" 
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            {file ? (
              <div className="text-blue-400 font-bold">{file.name}</div>
            ) : (
              <div className="text-gray-400">
                <span className="text-blue-400 font-bold">Click to Upload PDF</span> or drag and drop
              </div>
            )}
          </div>

          <button 
            type="submit" 
            disabled={!file || loading}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold transition disabled:opacity-50"
          >
            {loading ? 'Extracting Text...' : 'Get My Notes'}
          </button>
        </form>
      </div>
    </div>
  );
}