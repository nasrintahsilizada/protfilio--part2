import React, { useState } from 'react';
export default function ProjectsSection() {
  const projects = [
    { id: 1, name: 'React Weather', tech: ['React', 'CSS'], desc: 'Weather app', featured: true, status: 'Completed' },
    { id: 2, name: 'Todo Hero', tech: ['React', 'TS'], desc: 'Advanced todo', featured: false, status: 'High Priority' },
    { id: 3, name: 'CSS Art', tech: ['CSS'], desc: 'Creative art', featured: true, status: 'Completed' }
  ];
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState({});

  const filtered = filter === 'All' ? projects : projects.filter(p => p.tech.includes(filter));

  return (
    <section className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow md:col-span-2">
      <div className="flex justify-between items-center">
        <h2 className="font-semibold">Projects</h2>
        <div className="flex gap-2 text-sm">
          {['All', 'React', 'CSS'].map(t => (
            <button key={t} onClick={() => setFilter(t)} className={`px-2 py-1 rounded ${filter === t ? 'bg-indigo-600 text-white' : 'border'}`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-3 mt-3">
        {filtered.map(p => (
          <div key={p.id} className="p-4 border rounded hover:shadow transform hover:-translate-y-1 transition">
            <div className="flex justify-between">
              <div>
                <h3 className="font-semibold">{p.name} {p.featured && '🌟'}</h3>
                <p className="text-sm text-gray-500">{p.desc}</p>
              </div>
              <div className="text-xs">{p.status}</div>
            </div>
            <div className="mt-2 flex gap-1 flex-wrap">
              {p.tech.map(t => <span key={t} className="text-xs border rounded px-2">{t}</span>)}
            </div>
            <button onClick={() => setExpanded(e => ({ ...e, [p.id]: !e[p.id] }))} className="text-sm underline mt-2">
              {expanded[p.id] ? 'Hide details' : 'View details'}
            </button>
            {expanded[p.id] && <div className="text-sm mt-1">Extra info: built with {p.tech.join(', ')}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}