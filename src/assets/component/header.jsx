
import React from 'react';
export default function Header({ theme = 'light', setTheme = () => {} }) {
  return (
    <header className="p-6 flex items-center justify-between">
      <h1 className="text-2xl font-bold">Developer Portfolio — Part 2</h1>
      <div className="flex items-center gap-3">
        <div className="text-sm">Theme</div>
        <select className="p-2 rounded" value={theme} onChange={e => setTheme(e.target.value)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="ocean">Ocean</option>
        </select>
      </div>
    </header>
  );
}