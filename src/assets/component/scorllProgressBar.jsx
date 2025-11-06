
import React from 'react';
export default function ScrollProgressBar({ progress = 0 }) {
  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-transparent z-50">
      <div className="h-1 bg-gradient-to-r from-indigo-500 to-pink-500" style={{ width: `${progress}%` }} />
    </div>
  );
}