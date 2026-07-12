import React, { useState } from 'react';
import { useData } from '../DataContext';

export default function TravelJournal({ onNavigate }) {
  const { userData, loading } = useData();
  const [selected, setSelected] = useState(0);

  if (loading || !userData) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-[var(--accent-violet)] border-t-transparent rounded-full" />
      </div>
    );
  }

  const entries = userData.journal?.entries || [];
  const trips = userData.trips || [];

  if (entries.length === 0) {
    return (
      <div className="space-y-8 page-enter">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-lavender)' }}>Memory Book</p>
            <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Travel Journal</h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>0 trips · 0 photos · 0 entries</p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center rounded-3xl" style={{ background: 'var(--bg-elevated)', border: '1px dashed var(--border-mid)' }}>
          <span className="material-symbols-outlined text-5xl mb-4" style={{ color: 'var(--text-muted)' }}>auto_stories</span>
          <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-body)' }}>No Journal Entries</h3>
          <p className="text-sm text-center mb-6 max-w-md" style={{ color: 'var(--text-muted)' }}>You haven't written any journal entries yet. Start documenting your adventures!</p>
          <button className="btn-primary flex items-center gap-2 px-6 py-3 rounded-xl font-bold">
            <span className="material-symbols-outlined text-[18px]">add</span>
            New Entry
          </button>
        </div>
      </div>
    );
  }

  const trip = entries[selected];

  return (
    <div className="space-y-8 page-enter">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-lavender)' }}>Memory Book</p>
          <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Travel Journal</h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>{entries.length} trips · {entries.reduce((s, t) => s + (t.photos || 0), 0)} photos · {entries.reduce((s, t) => s + (t.entries || 0), 0)} entries</p>
        </div>
        <button className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold">
          <span className="material-symbols-outlined text-[18px]">add</span>
          New Entry
        </button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: 'public', label: 'Countries', val: '8', color: 'var(--accent-violet)' },
          { icon: 'photo_library', label: 'Photos', val: '207', color: 'var(--accent-purple)' },
          { icon: 'emoji_events', label: 'Memories', val: '33', color: 'var(--accent-gold)' },
        ].map((s, i) => (
          <div key={i} className="p-5 rounded-2xl flex items-center gap-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `color-mix(in srgb, ${s.color} 15%, transparent)`, color: s.color }}>
              <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
            </div>
            <div>
              <p className="text-2xl font-extrabold" style={{ color: 'var(--text-body)' }}>{s.val}</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Trip Selector */}
      <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
        {trips.map((t, i) => (
          <button key={i} onClick={() => setSelected(i)}
            className="flex-shrink-0 flex items-center gap-3 px-4 py-3 rounded-2xl transition-all"
            style={selected === i ? {
              background: 'var(--accent-violet)', color: '#fff', boxShadow: '0 4px 16px rgba(124,111,255,0.30)'
            } : {
              background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-muted)'
            }}>
            <img src={t.img} alt={t.name} className="w-10 h-10 rounded-xl object-cover" />
            <div className="text-left">
              <p className="font-bold text-sm">{t.name.split(',')[0]}</p>
              <p className="text-[11px] opacity-80">{t.date}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Trip Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cover + Info */}
        <div className="lg:col-span-1 space-y-4">
          <div className="relative rounded-3xl overflow-hidden h-56">
            <img src={trip.img} alt={trip.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4">
              <p className="text-white font-extrabold text-xl">{trip.name}</p>
              <p className="text-white/70 text-sm">{trip.date}</p>
            </div>
          </div>
          <div className="p-6 rounded-2xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
            <div className="flex items-center gap-1 mb-3">
              {[...Array(trip.stars)].map((_, i) => (
                <span key={i} className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--accent-gold)' }}>star</span>
              ))}
            </div>
            <div className="flex gap-4 text-sm">
              <div>
                <p className="text-2xl font-extrabold" style={{ color: 'var(--text-body)' }}>{trip.entries}</p>
                <p style={{ color: 'var(--text-muted)' }}>Entries</p>
              </div>
              <div className="w-px" style={{ background: 'var(--border-subtle)' }} />
              <div>
                <p className="text-2xl font-extrabold" style={{ color: 'var(--text-body)' }}>{trip.photos}</p>
                <p style={{ color: 'var(--text-muted)' }}>Photos</p>
              </div>
              <div className="w-px" style={{ background: 'var(--border-subtle)' }} />
              <div>
                <span className="tag tag-violet">{trip.tag}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Photo Grid */}
        <div className="lg:col-span-2">
          <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-body)' }}>Photo Memories</h3>
          <div className="grid grid-cols-3 gap-3">
            {/* Main hero */}
            <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden group cursor-pointer" style={{ height: '280px' }}>
              <img src={trip.img} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            {[
              'https://lh3.googleusercontent.com/aida-public/AB6AXuDYEid3Ws7ciOjqdRjMd6933sG-kD9rLL7FriPeJsO6PqOQu2_9PBYwxgqyFoAvmTBzdzTmZWZ1F7oVAmlfeUWF7pLWmN0mYqmnct8KWiOhNqJ6IzknIIzLvbyr1XXbsyk9isi1qzY9Dg9BP1G2YKDfMrLn6eWxet1uF2WIkBAREJij76Xt6Bgu-rQ7LPg78TPlUJOl89JCDc7mZKr0YmKE7qCG9BZ4ul5cB6Z6f1aGSVQLHZcqrCugc30Nn53xFBpl9N_Jd-6t22DB',
              'https://lh3.googleusercontent.com/aida-public/AB6AXuAxPZ2UZCl_jbS1y6m5IDHB_H11fZy3DhfxqvYU2ulfikaWQc_AFOuWGx_hvqimz9Yt-BPAi3qzO0csWqz0KOYUELwEMUyoodU-QwKHFQ5dEn3LxuNLEKTPerWcj0GCvZ3KZmQ4LouMzdueatuwLwzR5IJL3nzws16ufp2gjxI2mZ0FGtrlJkNoQ4fk8cmWKu4pTZh2sD5Zhdv_oh2x23l1kmKXkOt_krIVM_S-3RAvLhqr2m-2HUS-k4A-_LJfr_Ut93_PyaEvzjQj',
            ].map((src, i) => (
              <div key={i} className="rounded-2xl overflow-hidden group cursor-pointer" style={{ height: '130px' }}>
                <img src={src} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            ))}
            {/* More photos row */}
            {[
              'https://lh3.googleusercontent.com/aida-public/AB6AXuDAvVIgMDj2UlDDXPUvnW2bYqHe9xPOBpRsWf9EuiKs-2T_EJ5a87jMXXyzLzjF9H153hG9TO8MvXE7THe12rrT_6RZVft832okJ6T0pywbEPVUIDeG1NLGd8HnLIwdIEL51frfAAAPnhhjMoyhZgA8JpN3JMz_SRNsmbKtJPNthVkfDLtOHOnXHUzNbwjsvX9Qks8femaDxqxKYE2CdFQiMxzWkpcjuT4gr4k-xFN_fM3lHtALHRNHf2StfsXAur4LGra8jUBfxCcm',
              trip.img,
              null,
            ].map((src, i) => (
              <div key={i} className="rounded-2xl overflow-hidden group cursor-pointer relative" style={{ height: '120px', background: 'var(--bg-elevated)' }}>
                {src ? (
                  <img src={src} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center" style={{ background: 'var(--bg-elevated)', border: '1px dashed var(--border-mid)' }}>
                    <span className="material-symbols-outlined text-3xl" style={{ color: 'var(--text-disabled)' }}>add_photo_alternate</span>
                  </div>
                )}
                {i === 1 && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">+{trip.photos - 5}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
