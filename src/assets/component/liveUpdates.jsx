
import React, { useEffect, useState } from 'react';
export default function LiveUpdates() {
  const [updates, setUpdates] = useState([]);
  useEffect(() => {
    let count = 0;
    const pushUpdate = () => {
      count++;
      setUpdates(u => [{ id: Date.now(), text: `Update #${count} at ${new Date().toLocaleTimeString()}` }, ...u]);
    };
    pushUpdate();
    const interval = setInterval(pushUpdate, 15000);
    return () => clearInterval(interval);
  }, []);
  return (
    <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
      <h2 className="font-semibold mb-2">Live Updates</h2>
      <div className="h-24 overflow-auto border rounded p-2 text-sm">
        {updates.map(u => <div key={u.id} className="py-1 animate-slide-in">{u.text}</div>)}
      </div>
    </section>
  );
}
