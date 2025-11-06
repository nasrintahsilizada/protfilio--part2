import React, { useState, useEffect } from 'react';
export default function FeedbackWall() {
  const [feedbacks, setFeedbacks] = useState(() => JSON.parse(localStorage.getItem('feedbacks')) || []);
  const [fb, setFb] = useState({ name: '', rating: 5, comment: '' });
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  const sorted = [...feedbacks].sort((a, b) => sortBy === 'newest' ? b.id - a.id : b.rating - a.rating);

  return (
    <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
      <h2 className="font-semibold">Feedback Wall</h2>
      <form onSubmit={e => { e.preventDefault(); setFeedbacks([{ ...fb, id: Date.now() }, ...feedbacks]); setFb({ name: '', rating: 5, comment: '' }); }} className="space-y-2 mt-2">
        <input value={fb.name} onChange={e => setFb(f => ({ ...f, name: e.target.value }))} placeholder="Name" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" />
        <select value={fb.rating} onChange={e => setFb(f => ({ ...f, rating: +e.target.value }))} className="p-1 rounded">
          {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} ⭐</option>)}
        </select>
        <textarea value={fb.comment} onChange={e => setFb(f => ({ ...f, comment: e.target.value }))} rows="2" placeholder="Comment" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" />
        <button className="px-3 py-2 rounded bg-green-600 text-white">Add</button>
      </form>
      <div className="mt-3 flex justify-between items-center">
        <div className="text-xs">Sort</div>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="p-1 rounded">
          <option value="newest">Newest</option>
          <option value="top">Top rated</option>
        </select>
      </div>
      <div className="mt-3 space-y-2">
        {sorted.length === 0 ? <div className="text-sm text-gray-500">No feedback yet.</div> : sorted.map(f => (
          <div key={f.id} className={`p-2 border rounded ${f.rating === 5 ? 'bg-yellow-50 dark:bg-yellow-900' : ''}`}>
            <div className="flex justify-between">
              <strong>{f.name || 'Anonymous'}</strong>
              <span className="text-xs">{f.rating}⭐</span>
            </div>
            <p className="text-sm">{f.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}