'use client';

import { useState } from 'react';
import AlgorithmBox from '../components/AlgorithmBox';
import CommentCard from '../components/CommentCard';
import { extractVideoId } from '../lib/utils';

export default function Home() {
  const [inputUrl, setInputUrl] = useState('');
  const [videoId, setVideoId] = useState('');
  const [algorithm, setAlgorithm] = useState<'regex' | 'kmp' | 'bm' | 'rk'>('regex');
  const [keywords, setKeywords] = useState<string[]>([]);
  const [comments, setComments] = useState<any[]>([]);
  const [commentLines, setCommentLines] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleKeywordUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const lines = (event.target?.result as string)
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      setKeywords(lines);
    };
    reader.readAsText(file);
  };

  const handleCommentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      const lines = (event.target?.result as string)
        .split(';')
        .map((line) => line.trim())
        .filter(line => line.length > 0);
      setCommentLines(lines);
    };
    reader.readAsText(file);
  };

  const handleDetect = async () => {
    const id = extractVideoId(inputUrl);
    if (!id) return alert('Invalid YouTube URL!');
    setVideoId(id);
    setLoading(true);
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoId: id, algo: algorithm, keywords }),
      });
      const data = await res.json();
      const matched = data.results.filter((item: any) => item.matched);
      setComments(matched);
    } catch (err) {
      console.error(err);
      alert('Failed to detect comments');
    } finally {
      setLoading(false);
    }
  };

  const handleInsert = async () => {
    if (!videoId || commentLines.length === 0) return alert('Missing video ID or comment data');
    try {
      const res = await fetch('/api/insert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoId, comments: commentLines }),
        redirect: 'manual'
      });
      if (!res.ok) throw new Error();
      alert('Comments inserted successfully!');
    } catch {
      alert('Insert failed');
    }
  };

  const handleDelete = async () => {
    if (!videoId || keywords.length === 0) return alert('Missing video ID or keyword data');
    try {
      const res = await fetch('/api/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoId, keywords, algo: algorithm }),
        redirect: 'manual'
      });
      if (!res.ok) throw new Error();
      alert('Comments deleted successfully!');
    } catch {
      alert('Delete failed');
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-center mb-6 text-black">YouTube Comment Judol Detector</h1>

      <div className="max-w-3xl mx-auto space-y-6">
        <input
          type="text"
          placeholder="Enter YouTube Video URL"
          value={inputUrl}
          onChange={(e) => {
            setInputUrl(e.target.value);
            const id = extractVideoId(e.target.value);
            if (id) setVideoId(id);
          }}
          className="w-full p-3 border-2 border-black rounded-md text-black"
        />

        <div className="flex flex-wrap items-center gap-4">
          <input type="file" accept=".txt" id="commentUpload" onChange={handleCommentUpload} className="hidden" />
          <button
            onClick={() => document.getElementById('commentUpload')?.click()}
            className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400 transition"
          >
            Upload Comment File
          </button>
          <span className="text-sm text-gray-700">{commentLines.length > 0 ? 'Comments uploaded' : 'No comments'}</span>
        </div>

        <button
          onClick={handleInsert}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          Insert Comments
        </button>

        <hr />

        <div className="flex flex-wrap items-center gap-4">
          <input type="file" accept=".txt" id="keywordUpload" onChange={handleKeywordUpload} className="hidden" />
          <button
            onClick={() => document.getElementById('keywordUpload')?.click()}
            className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400 transition"
          >
            Upload Keyword File
          </button>
          <span className="text-sm text-gray-700">{keywords.length > 0 ? `${keywords.length} keywords` : 'No keywords'}</span>
        </div>

        <AlgorithmBox selected={algorithm} setSelected={setAlgorithm} />

        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleDetect}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            {loading ? 'Detecting...' : 'Detect Comments'}
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
          >
            Delete Comments
          </button>
        </div>

        {comments.length > 0 && (
          <div className="mt-10 grid gap-4 max-w-3xl mx-auto w-auto flex flex-col items-center">
            {comments.map((comment, i) => (
              <CommentCard key={i} result={comment} algorithm={algorithm} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
