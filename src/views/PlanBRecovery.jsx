import React, { useState } from 'react';
import { useData } from '../DataContext';

export default function PlanBRecovery({ onNavigate }) {
  const { userData, loading } = useData();
  const [selected, setSelected] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  if (loading || !userData) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-[var(--accent-violet)] border-t-transparent rounded-full" />
      </div>
    );
  }

  const steps = userData.planB?.steps || [];
  const alternatives = userData.planB?.alternatives || [];

  if (steps.length === 0 && alternatives.length === 0) {
    return (
      <div className="space-y-8 page-enter">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-emerald)' }}>All Clear</p>
            <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Plan B Recovery</h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>No active disruptions detected</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: 'rgba(52,211,153,0.10)', border: '1px solid rgba(52,211,153,0.25)' }}>
            <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)]" />
            <span className="text-sm font-semibold" style={{ color: 'var(--accent-emerald)' }}>Journey on track</span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center rounded-3xl" style={{ background: 'var(--bg-elevated)', border: '1px dashed var(--border-mid)' }}>
          <span className="material-symbols-outlined text-5xl mb-4" style={{ color: 'var(--accent-emerald)' }}>check_circle</span>
          <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-body)' }}>Smooth Sailing</h3>
          <p className="text-sm text-center max-w-md" style={{ color: 'var(--text-muted)' }}>We are continuously monitoring your itinerary. If any flights are delayed or hotels are overbooked, we'll immediately suggest AI alternatives here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 page-enter">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-rose)' }}>Disruption Response</p>
          <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Plan B Recovery</h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>AI is working to resolve your disruption</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: 'rgba(255,143,171,0.10)', border: '1px solid rgba(255,143,171,0.25)' }}>
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent-rose)' }} />
          <span className="text-sm font-semibold" style={{ color: 'var(--accent-rose)' }}>Live — Monitoring your trip</span>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-0">
        {steps.map((step, i) => (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all"
                style={step.status === 'done' ? { background: 'var(--accent-emerald)', boxShadow: '0 4px 16px rgba(6,214,160,0.30)' }
                  : step.status === 'active' ? { background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))', boxShadow: '0 4px 16px rgba(124,111,255,0.30)' }
                  : { background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)' }}>
                <span className="material-symbols-outlined text-[20px]"
                  style={{ fontVariationSettings: "'FILL' 1", color: step.status === 'pending' ? 'var(--text-disabled)' : '#fff' }}>
                  {step.status === 'done' ? 'check' : step.icon}
                </span>
              </div>
              <div className="text-center max-w-[100px]">
                <p className="text-[11px] font-bold" style={{ color: step.status === 'pending' ? 'var(--text-disabled)' : 'var(--text-body)' }}>{step.title}</p>
                <p className="text-[10px] mt-0.5 hidden md:block" style={{ color: 'var(--text-muted)' }}>{step.desc}</p>
              </div>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-1 h-px mx-4 mb-8" style={{ background: i === 0 ? 'var(--accent-emerald)' : 'var(--border-mid)' }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Original Flight Alert */}
      <div className="p-5 rounded-2xl flex items-start gap-4" style={{ background: 'rgba(255,143,171,0.08)', border: '1px solid rgba(255,143,171,0.25)' }}>
        <span className="material-symbols-outlined text-[24px] mt-0.5" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--accent-rose)' }}>warning</span>
        <div>
          <p className="font-bold" style={{ color: 'var(--text-body)' }}>Flight Cancelled: JAL JL721 · 14:30 Departure</p>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Kansai International → Narita International · Affected passengers: 4 · Reason: Mechanical issue</p>
        </div>
      </div>

      {/* Alternatives */}
      {!confirmed ? (
        <div className="space-y-4">
          <h3 className="text-lg font-bold" style={{ color: 'var(--text-body)' }}>AI-Found Alternatives</h3>
          {alternatives.map((a, i) => (
            <div key={i}
              onClick={() => setSelected(i)}
              className="p-6 rounded-2xl cursor-pointer transition-all"
              style={{
                background: selected === i ? 'color-mix(in srgb, var(--accent-violet) 8%, var(--bg-card))' : 'var(--bg-card)',
                border: `2px solid ${selected === i ? 'var(--accent-violet)' : 'var(--border-subtle)'}`,
                boxShadow: selected === i ? '0 0 0 1px rgba(124,111,255,0.20)' : 'var(--shadow-card)',
              }}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm"
                    style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-body)' }}>
                    {a.airline}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold" style={{ color: 'var(--text-body)' }}>{a.flight}</span>
                      <span className="tag" style={{ background: `color-mix(in srgb, ${a.badge_color} 12%, transparent)`, color: a.badge_color }}>{a.badge}</span>
                    </div>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{a.time} · {a.duration}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-extrabold text-xl" style={{ color: 'var(--text-body)' }}>{a.price}</p>
                  <p className="text-xs font-semibold" style={{ color: a.diff_color }}>{a.diff}</p>
                </div>
              </div>
              {selected === i && (
                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--accent-violet)' }}>
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  Selected
                </div>
              )}
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <button className="btn-primary flex-1 py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2"
              onClick={() => setConfirmed(true)}>
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              Confirm {alternatives[selected].flight}
            </button>
            <button className="flex-1 py-3.5 rounded-2xl font-bold text-sm transition-all"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-muted)' }}
              onClick={() => onNavigate('assistant-chat')}>
              Ask AI Concierge
            </button>
          </div>
        </div>
      ) : (
        <div className="p-10 rounded-3xl text-center space-y-4 gradient-border" style={{ background: 'linear-gradient(135deg, rgba(6,214,160,0.08), rgba(124,111,255,0.05))' }}>
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto" style={{ background: 'rgba(6,214,160,0.15)', border: '1px solid var(--accent-emerald)' }}>
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--accent-emerald)' }}>check_circle</span>
          </div>
          <h3 className="text-2xl font-extrabold" style={{ color: 'var(--text-body)' }}>Rebooking Confirmed!</h3>
          <p style={{ color: 'var(--text-muted)' }}>{alternatives[selected].flight} · {alternatives[selected].time} · All passengers updated</p>
          <div className="flex gap-3 justify-center pt-2">
            <button className="btn-primary px-8 py-3 rounded-2xl font-bold text-sm" onClick={() => onNavigate('curated-itinerary')}>
              View Updated Itinerary
            </button>
            <button className="px-8 py-3 rounded-2xl font-bold text-sm transition-all" onClick={() => setConfirmed(false)}
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-muted)' }}>
              Undo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
