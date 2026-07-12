import React, { useState } from 'react';
import { useData } from '../DataContext';

export default function ExplorerMap({ onNavigate }) {
  const { userData, loading } = useData();
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  if (loading || !userData) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-[var(--accent-violet)] border-t-transparent rounded-full" />
      </div>
    );
  }

  const locations = userData.map?.locations || [];
  const categories = ['All', ...new Set(locations.map(l => l.cat))];

  if (locations.length === 0) {
    return (
      <div className="space-y-8 page-enter h-[calc(100vh-8rem)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-lavender)' }}>Interactive</p>
            <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Explorer Map</h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>No saved locations yet</p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center h-[60%] text-center rounded-3xl" style={{ background: 'var(--bg-elevated)', border: '1px dashed var(--border-mid)' }}>
          <span className="material-symbols-outlined text-5xl mb-4" style={{ color: 'var(--text-muted)' }}>map</span>
          <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-body)' }}>Map is Empty</h3>
          <p className="text-sm text-center mb-6 max-w-md" style={{ color: 'var(--text-muted)' }}>Save places from your curated itinerary or search for new spots to see them here.</p>
          <button className="btn-primary px-6 py-3 rounded-xl font-bold" onClick={() => onNavigate('plan-journey')}>
            Explore Destinations
          </button>
        </div>
      </div>
    );
  }

  const filtered = locations.filter(d =>
    (filter === 'All' || d.cat === filter) &&
    (search === '' || d.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 page-enter">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-lavender)' }}>Interactive</p>
          <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Explorer Map</h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>Kyoto, Japan · {destinations.length} Pinned Places</p>
        </div>
        <button className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold" onClick={() => onNavigate('curated-itinerary')}>
          <span className="material-symbols-outlined text-[18px]">map</span>
          Open Full Itinerary
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px]" style={{ color: 'var(--text-muted)' }}>search</span>
          <input className="input-field pl-11" placeholder="Search places..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-1">
          {categories.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              className="flex-shrink-0 px-4 py-2 rounded-2xl text-xs font-semibold transition-all"
              style={filter === c ? {
                background: 'var(--accent-violet)', color: '#fff', boxShadow: '0 4px 12px rgba(124,111,255,0.30)'
              } : {
                background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-muted)'
              }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2 relative rounded-3xl overflow-hidden" style={{ height: '480px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
          {/* Stylized map background */}
          <div className="absolute inset-0" style={{
            background: `
              radial-gradient(ellipse at 30% 70%, rgba(124,111,255,0.06) 0%, transparent 50%),
              radial-gradient(ellipse at 70% 30%, rgba(6,214,160,0.06) 0%, transparent 50%)
            `
          }}>
            {/* Grid lines to simulate map */}
            {[20,40,60,80].map(p => (
              <React.Fragment key={p}>
                <div className="absolute w-full h-px" style={{ top: `${p}%`, background: 'var(--border-subtle)' }} />
                <div className="absolute h-full w-px" style={{ left: `${p}%`, background: 'var(--border-subtle)' }} />
              </React.Fragment>
            ))}
            {/* Street lines */}
            {[
              { x1: '20%', y1: '50%', x2: '80%', y2: '50%' },
              { x1: '50%', y1: '15%', x2: '50%', y2: '85%' },
              { x1: '30%', y1: '30%', x2: '70%', y2: '65%' },
            ].map((l, i) => (
              <svg key={i} className="absolute inset-0 w-full h-full">
                <line x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="var(--border-mid)" strokeWidth="2" strokeDasharray="6 4" />
              </svg>
            ))}
          </div>

          {/* Map Label */}
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl text-xs font-semibold" style={{ background: 'var(--bg-overlay)', backdropFilter: 'blur(12px)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }}>
            Kyoto, Japan
          </div>

          {/* Map Pins */}
          {filtered.map((d, i) => (
            <button
              key={i}
              onClick={() => setActive(active === i ? null : i)}
              className="absolute transition-all duration-200 group"
              style={{ left: `${d.x}%`, top: `${d.y}%`, transform: 'translate(-50%, -100%)' }}
            >
              <div className="relative">
                {/* Pin */}
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-lg transition-transform group-hover:scale-110"
                  style={{
                    background: active === i ? d.color : 'var(--bg-card)',
                    border: `2px solid ${d.color}`,
                    boxShadow: `0 4px 16px ${d.color}40`,
                    transform: active === i ? 'scale(1.2)' : 'scale(1)',
                  }}>
                  {d.img}
                </div>
                {/* Pin tail */}
                <div className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-0 h-0"
                  style={{ borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderTop: `8px solid ${d.color}` }} />

                {/* Tooltip */}
                {active === i && (
                  <div className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-44 p-3 rounded-2xl z-10"
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border-mid)', boxShadow: 'var(--shadow-card)', backdropFilter: 'blur(16px)' }}>
                    <p className="font-bold text-sm" style={{ color: 'var(--text-body)' }}>{d.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: d.color }}>{d.cat}</p>
                    <button className="mt-2 text-xs font-semibold transition-all" style={{ color: 'var(--accent-lavender)' }}
                      onClick={(e) => { e.stopPropagation(); onNavigate('curated-itinerary'); }}>
                      View in Itinerary →
                    </button>
                  </div>
                )}
              </div>
            </button>
          ))}

          {/* Zoom Controls */}
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            {['+', '−'].map((t, i) => (
              <button key={i} className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-lg transition-all hover:opacity-80"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border-mid)', color: 'var(--text-muted)', boxShadow: 'var(--shadow-card)' }}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Place List */}
        <div className="space-y-3 overflow-y-auto custom-scrollbar" style={{ maxHeight: '480px' }}>
          {filtered.map((d, i) => (
            <div key={i}
              onClick={() => setActive(active === i ? null : i)}
              className="flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all"
              style={{
                background: active === i ? `color-mix(in srgb, ${d.color} 10%, var(--bg-card))` : 'var(--bg-card)',
                border: `1px solid ${active === i ? d.color + '50' : 'var(--border-subtle)'}`,
                boxShadow: 'var(--shadow-card)',
              }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: `color-mix(in srgb, ${d.color} 15%, transparent)` }}>
                {d.img}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm" style={{ color: 'var(--text-body)' }}>{d.name}</p>
                <p className="text-xs" style={{ color: d.color }}>{d.cat}</p>
              </div>
              <span className="material-symbols-outlined text-[18px]" style={{ color: 'var(--text-disabled)' }}>chevron_right</span>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12" style={{ color: 'var(--text-muted)' }}>
              <span className="material-symbols-outlined text-5xl block mb-3">search_off</span>
              <p className="text-sm">No places found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
