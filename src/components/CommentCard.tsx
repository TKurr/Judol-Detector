import React from 'react';

type Algorithm = 'regex' | 'kmp' | 'bm' | 'rk';

export default function CommentCard({
  result,
  algorithm,
}: {
  result: {
    comment: string;
    normalized?: string;
    matched: boolean;
    matchedPattern?: string;
  };
  algorithm: Algorithm;
}) {
  const isRegex = algorithm === 'regex';

  return (
    <div className="border p-3 rounded-lg mb-3 text-black bg-red-50 border-red-200 break-words max-w-full whitespace-normal overflow-x-auto">
      <div className="text-sm mb-2">{result.comment}</div>
      <div className="text-xs text-emerald-600">
        Matched
        {result.matchedPattern && (
          <>
            {' — pattern: '}
            <span className="font-mono text-yellow-600">
              {isRegex ? `[kata][2-3 angka]` : result.matchedPattern}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
