import React, { useState } from 'react';
import { useData } from '../DataContext';

const typeColors = {
  transit:  { color: 'var(--accent-cyan)',    bg: 'rgba(137,206,255,0.12)' },
  stay:     { color: 'var(--accent-purple)',  bg: 'rgba(210,187,255,0.12)' },
  food:     { color: 'var(--accent-gold)',    bg: 'rgba(255,209,102,0.12)' },
  activity: { color: 'var(--accent-violet)',  bg: 'rgba(124,111,255,0.12)' },
};

export default function CuratedItinerary({ onNavigate }) {
  const { userData, loading } = useData();
  const [activeDay, setActiveDay] = useState(0);

  if (loading || !userData) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-[var(--accent-violet)] border-t-transparent rounded-full" />
      </div>
    );
  }

  const days = userData.itinerary?.days || [];
  const trip = userData.trips && userData.trips.length > 0 ? userData.trips[0] : null;
  const current = days.length > 0 ? days[activeDay] : null;

  if (!trip || days.length === 0) {
    return (
      <div className="space-y-8 page-enter">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-lavender)' }}>Itinerary</p>
            <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>No Active Itinerary</h2>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center rounded-3xl" style={{ background: 'var(--bg-elevated)', border: '1px dashed var(--border-mid)' }}>
          <span className="material-symbols-outlined text-5xl mb-4" style={{ color: 'var(--text-muted)' }}>map</span>
          <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-body)' }}>Start Planning</h3>
          <p className="text-sm text-center mb-6 max-w-md" style={{ color: 'var(--text-muted)' }}>Create a new journey to generate a curated daily itinerary.</p>
          <button className="btn-primary px-6 py-3 rounded-xl font-bold" onClick={() => onNavigate('plan-journey')}>
            Plan a Journey
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 page-enter">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-lavender)' }}>AI Curated</p>
          <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>{trip.destination}</h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>{trip.duration}</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-muted)' }}>
            <span className="material-symbols-outlined text-[18px]">share</span> Share
          </button>
          <button className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold" onClick={() => onNavigate('plan-journey')}>
            <span className="material-symbols-outlined text-[18px]">edit</span> Edit Plan
          </button>
        </div>
      </div>

      {/* Cover Image */}
      <div className="relative rounded-3xl overflow-hidden h-64 md:h-80" style={{ boxShadow: 'var(--shadow-card)' }}>
        <img src={trip.imageUrl} alt={trip.destination} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute bottom-6 left-6 flex gap-2">
          {[{ icon: 'calendar_month', val: trip.duration }, { icon: 'star', val: '4.9 Rating' }].map((s, i) => (
            <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white" style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(12px)' }}>
              <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--accent-gold)' }}>{s.icon}</span>
              {s.val}
            </div>
          ))}
        </div>
      </div>
      
      {/* Day Selector */}
      <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
        {days.map((d, i) => (
          <button
            key={i}
            onClick={() => setActiveDay(i)}
            className="flex-shrink-0 px-5 py-3 rounded-2xl text-sm font-semibold transition-all"
            style={activeDay === i ? {
              background: 'var(--accent-violet)',
              color: '#fff',
              boxShadow: '0 4px 12px rgba(124,111,255,0.3)'
            } : {
              background: 'var(--bg-card)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            Day {d.day}
          </button>
        ))}
      </div>

      {/* Day Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline */}
        <div className="lg:col-span-2 space-y-4">
          {current ? (
            <>
              <h3 className="text-lg font-bold" style={{ color: 'var(--text-body)' }}>
                Day {current.day} — {current.title}
              </h3>
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-[19px] top-0 bottom-0 w-px" style={{ background: 'var(--border-mid)' }} />
                <div className="space-y-5">
                  {current.activities && current.activities.map((act, i) => {
                    const t = typeColors[act.type] || typeColors.activity;
                    return (
                      <div key={i} className="flex gap-4 relative">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 relative z-10" style={{ background: t.bg, color: t.color, border: `1px solid ${t.color}40` }}>
                          <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>{act.icon}</span>
                        </div>
                        <div className="flex-1 p-4 rounded-2xl transition-all hover:translate-x-1" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-bold text-sm" style={{ color: 'var(--text-body)' }}>{act.title}</p>
                              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{act.desc}</p>
                            </div>
                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0" style={{ background: t.bg, color: t.color }}>{act.time}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>No activities planned yet.</p>
          )}
          <button className="flex items-center gap-2 text-sm font-semibold mt-2 transition-all hover:gap-3" style={{ color: 'var(--accent-lavender)' }}>
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            Add Activity
          </button>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Day summary */}
          <div className="p-6 rounded-3xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
            <h4 className="font-bold mb-4" style={{ color: 'var(--text-body)' }}>Day Summary</h4>
            {[
              { label: 'Activities', val: `${current ? current.activities.length : 0} planned`, icon: 'checklist' },
              { label: 'Day Cost', val: '~$280', icon: 'attach_money' },
              { label: 'Walking', val: '~4.5 km', icon: 'directions_walk' },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between py-3" style={{ borderBottom: i < 2 ? '1px solid var(--border-subtle)' : 'none' }}>
                <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <span className="material-symbols-outlined text-[16px]">{s.icon}</span>
                  {s.label}
                </div>
                <span className="font-semibold text-sm" style={{ color: 'var(--text-body)' }}>{s.val}</span>
              </div>
            ))}
          </div>

          {/* AI Tip */}
          <div className="p-6 rounded-3xl gradient-border" style={{ background: 'linear-gradient(135deg, rgba(124,111,255,0.08), rgba(210,187,255,0.05))' }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="material-symbols-outlined text-[20px]" style={{ color: 'var(--accent-violet)', fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              <span className="font-bold text-sm" style={{ color: 'var(--text-body)' }}>AI Tip</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Visit Fushimi Inari before 8am to beat the crowds — golden hour light through the torii gates is unforgettable.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="p-6 rounded-3xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
            <h4 className="font-bold mb-4 text-sm" style={{ color: 'var(--text-body)' }}>Related</h4>
            {[
              { label: 'Budget Breakdown', icon: 'account_balance_wallet', nav: 'budget-planner' },
              { label: 'Explorer Map', icon: 'map', nav: 'explorer-map' },
              { label: 'Group Planner', icon: 'groups', nav: 'group-planner' },
            ].map((r, i) => (
              <button key={i} className="w-full flex items-center gap-3 py-2.5 text-sm font-semibold transition-all text-left hover:translate-x-1" style={{ color: 'var(--text-muted)' }}
                onClick={() => onNavigate(r.nav)}>
                <span className="material-symbols-outlined text-[18px]" style={{ color: 'var(--accent-lavender)' }}>{r.icon}</span>
                {r.label}
                <span className="material-symbols-outlined text-[14px] ml-auto" style={{ color: 'var(--text-disabled)' }}>chevron_right</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
