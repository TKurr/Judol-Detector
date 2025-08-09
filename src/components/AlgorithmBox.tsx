'use client';
import React from 'react';

type Algorithm = 'regex' | 'kmp' | 'bm' | 'rk';

interface Props {
  selected: Algorithm;
  setSelected: (algo: Algorithm) => void;
}

export default function AlgorithmBox({ selected, setSelected }: Props) {
  const algorithms: Algorithm[] = ['regex', 'kmp', 'bm', 'rk'];

  return (
    <div className="mb-4">
      <label className="block mb-2 text-sm font-medium text-gray-700">Select Algorithm</label>
      <div className="flex flex-wrap gap-2">
        {algorithms.map((algo) => (
          <button
            key={algo}
            onClick={() => setSelected(algo)}
            className={`px-4 py-2 rounded ${
              selected === algo ? 'bg-yellow-600 text-white' : 'bg-gray-200 text-emerald-700'
            }`}
          >
            {algo.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
