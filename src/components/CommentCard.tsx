import React from 'react';

export default function CommentCard({
  result,
}: {
  result: {
    comment: string;
    normalized?: string;
    matched: boolean;
    matchedPattern?: string;
  };
}) {
  return (
    <div className="border p-3 rounded-lg mb-3 text-black bg-red-50 border-red-200  break-words max-w-full whitespace-normal overflow-x-auto">
      <div className="text-sm mb-2">{result.comment}</div>
      <div className="text-xs text-gray-600">
        Matched
        {result.matchedPattern ? ` — pattern: ${result.matchedPattern}` : ''}
      </div>
    </div>
  );
}
