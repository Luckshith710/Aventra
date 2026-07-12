import React, { useState } from 'react';
import { useData } from '../DataContext';

export default function SafetyHub({ onNavigate }) {
  const { userData, loading } = useData();

  if (loading || !userData) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-[var(--accent-violet)] border-t-transparent rounded-full" />
      </div>
    );
  }

  const { safety, trips } = userData;
  const trip = trips && trips.length > 0 ? trips[0] : null;

  if (!trip) {
    return (
      <div className="space-y-8 page-enter h-[calc(100vh-8rem)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-lavender)' }}>Security</p>
            <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Safety Hub</h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>No active journey</p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center rounded-3xl" style={{ background: 'var(--bg-elevated)', border: '1px dashed var(--border-mid)' }}>
          <span className="material-symbols-outlined text-5xl mb-4" style={{ color: 'var(--text-muted)' }}>health_and_safety</span>
          <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-body)' }}>Safety Monitoring Inactive</h3>
          <p className="text-sm text-center mb-6 max-w-md" style={{ color: 'var(--text-muted)' }}>We monitor your safety when you have an upcoming trip. Create a journey to get real-time alerts.</p>
          <button className="btn-primary px-6 py-3 rounded-xl font-bold" onClick={() => onNavigate('plan-journey')}>
            Plan a Journey
          </button>
        </div>
      </div>
    );
  }

  const alerts = safety?.alerts || [];
  const contacts = safety?.contacts || [];
  const docs = safety?.docs || [];

  return (
    <div className="space-y-8 page-enter">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-emerald)' }}>Status: Safe</p>
          <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Safety Hub</h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>{trip.destination} · Real-time monitoring active</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold text-white"
          style={{ background: 'linear-gradient(135deg, var(--accent-rose), #c0392b)', boxShadow: '0 4px 16px rgba(255,143,171,0.35)' }}>
          <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>sos</span>
          Emergency SOS
        </button>
      </div>

      {/* Safety Score */}
      <div className="p-7 rounded-3xl gradient-border" style={{ background: 'linear-gradient(135deg, rgba(6,214,160,0.08), rgba(124,111,255,0.05))' }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>Current Safety Score</p>
            <p className="text-5xl font-extrabold" style={{ color: 'var(--accent-emerald)' }}>92<span className="text-2xl">/100</span></p>
            <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>Kyoto is rated as very safe for travelers. No high-risk advisories active.</p>
          </div>
          <div className="w-24 h-24 flex-shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="40" fill="none" stroke="var(--bg-elevated)" strokeWidth="10" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="var(--accent-emerald)" strokeWidth="10"
                strokeDasharray={`${(92/100)*251.2} 251.2`} strokeLinecap="round"
                style={{ filter: 'drop-shadow(0 0 8px rgba(6,214,160,0.5))' }} />
            </svg>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Alerts */}
        <div className="p-7 rounded-3xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
          <h3 className="text-lg font-bold mb-5" style={{ color: 'var(--text-body)' }}>Active Alerts</h3>
          <div className="space-y-4">
            {alerts.length === 0 ? (
              <p className="text-sm text-center py-4" style={{ color: 'var(--text-muted)' }}>No active alerts for your destination.</p>
            ) : alerts.map((a, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-2xl" style={{ background: `color-mix(in srgb, ${a.color} 8%, var(--bg-elevated))`, border: `1px solid color-mix(in srgb, ${a.color} 25%, transparent)` }}>
                <span className="material-symbols-outlined text-[22px] mt-0.5 flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1", color: a.color }}>{a.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-bold text-sm" style={{ color: 'var(--text-body)' }}>{a.title}</p>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: `color-mix(in srgb, ${a.color} 15%, transparent)`, color: a.color }}>
                      {a.level}
                    </span>
                  </div>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{a.desc}</p>
                  <div className="flex items-center gap-3 mt-2 text-[11px]" style={{ color: 'var(--text-disabled)' }}>
                    <span>{a.region}</span>
                    <span>·</span>
                    <span>{a.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="p-7 rounded-3xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
          <h3 className="text-lg font-bold mb-5" style={{ color: 'var(--text-body)' }}>Emergency Contacts</h3>
          <div className="space-y-3">
            {contacts.length === 0 ? (
              <p className="text-sm text-center py-4" style={{ color: 'var(--text-muted)' }}>No emergency contacts added yet.</p>
            ) : contacts.map((c, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `color-mix(in srgb, ${c.color} 15%, transparent)`, color: c.color }}>
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>{c.icon}</span>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm" style={{ color: 'var(--text-body)' }}>{c.name}</p>
                  <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{c.number}</p>
                </div>
                <a href={`tel:${c.number}`}>
                  <button className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:opacity-80" style={{ background: `color-mix(in srgb, ${c.color} 15%, transparent)`, color: c.color }}>
                    <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>call</span>
                  </button>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Document Vault */}
        <div className="lg:col-span-2 p-7 rounded-3xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold" style={{ color: 'var(--text-body)' }}>Document Vault</h3>
            <button className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--accent-lavender)' }}>
              <span className="material-symbols-outlined text-[18px]">upload</span>
              Upload
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {docs.length === 0 ? (
              <div className="sm:col-span-3 text-center py-6">
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No documents uploaded yet.</p>
              </div>
            ) : docs.map((d, i) => (
              <div key={i} className="p-5 rounded-2xl flex items-center gap-4 transition-all hover:translate-y-[-2px]" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `color-mix(in srgb, ${d.color} 15%, transparent)`, color: d.color }}>
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>{d.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate" style={{ color: 'var(--text-body)' }}>{d.name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{d.size}</p>
                </div>
                {d.verified && (
                  <span className="material-symbols-outlined text-[18px] flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--accent-emerald)' }}>verified</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
