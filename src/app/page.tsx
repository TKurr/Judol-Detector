'use client';

import { useEffect, useState } from 'react';
import AlgorithmBox from '../components/AlgorithmBox';
import CommentCard from '../components/CommentCard';
import { extractVideoId } from '../lib/utils';

export default function Home() {
  const [inputUrl, setInputUrl] = useState('');
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [algorithm, setAlgorithm] = useState<'regex' | 'kmp' | 'bm' | 'rk'>('regex');
  const [keywords, setKeywords] = useState<string[]>([]);
  const [fileName, setFileName] = useState<string>('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
  
    setFileName(file.name); 
  
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const lines = content
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0);
      setKeywords(lines);
    };
    reader.readAsText(file);
  };
  

  const handleFetchComments = async () => {
    const videoId = extractVideoId(inputUrl);
    if (!videoId) {
      alert("Invalid YouTube URL!");
      return;
    }
  
    setLoading(true);
  
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoId,
          algo: algorithm,
          keywords: keywords,
        }),
      });
  
      const data = await res.json();
  
      const filtered = data.results.filter((item: any) => item.matched);
  
      setComments(filtered); 
    } catch (error) {
      console.error('Error fetching comments:', error);
      alert('Failed to fetch comments.');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-black">YT Judol Detector</h1>

      <div className="max-w-xl mx-auto">
        <input
          type="text"
          placeholder="Enter YouTube Video URL"
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
          className="w-full p-3 border-2 border-black rounded-md mb-4 text-black"
        />

        <div className="flex items-center gap-4 mb-4">
          <input
            type="file"
            accept=".txt"
            id="fileUpload"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            onClick={() => document.getElementById('fileUpload')?.click()}
            className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400 transition"
          >
            Upload Keyword File
          </button>
          <span className="text-sm text-gray-700">
            {keywords.length > 0 ? `${keywords.length} keywords loaded` : 'No file selected'}
          </span>
        </div>

        <AlgorithmBox selected={algorithm} setSelected={setAlgorithm} />

        <button
          onClick={handleFetchComments}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? 'Loading...' : 'Detect Comments'}
        </button>
      </div>

      <div className="mt-10 grid gap-4 max-w-3xl mx-auto w-auto flex flex-col items-center">
        {comments.map((comment, i) => (
          <CommentCard key={i} result={comment} />
        ))}
      </div>
    </main>
  );
}
