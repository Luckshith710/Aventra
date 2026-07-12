import React, { useState, useEffect } from 'react';
import { useData } from '../DataContext';

export default function Profile({ onNavigate }) {
  const { userData, loading, updateUserData } = useData();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', handle: '', bio: '', home: '' });

  useEffect(() => {
    if (userData && userData.profile) {
      setForm({
        name: userData.profile.name || '',
        handle: userData.profile.handle || '',
        bio: userData.profile.bio || '',
        home: userData.profile.home || 'Global Citizen'
      });
    }
  }, [userData]);

  const handleSave = async () => {
    if (!editing) {
      setEditing(true);
      return;
    }
    // Saving
    await updateUserData({
      profile: {
        ...userData.profile,
        ...form
      }
    });
    setEditing(false);
  };

  if (loading || !userData) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-[var(--accent-violet)] border-t-transparent rounded-full" />
      </div>
    );
  }

  const { profile } = userData;

  const stats = [
    { icon: 'flight_takeoff', label: 'Trips Taken', val: profile.tripsCount || 0 },
    { icon: 'public', label: 'Countries', val: profile.countriesCount || 0 },
    { icon: 'attach_money', label: 'Total Saved', val: `$${profile.savings || 0}` },
    { icon: 'timer', label: 'Badges', val: (profile.badges || []).length },
  ];

  return (
    <div className="space-y-8 page-enter max-w-4xl mx-auto">
      {/* Profile Header Card */}
      <div className="rounded-3xl overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
        {/* Cover gradient */}
        <div className="h-32 relative" style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple), var(--accent-cyan))' }}>
          <div className="absolute inset-0 dot-grid opacity-30" />
        </div>
        <div className="px-8 pb-8 relative">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-white text-3xl font-extrabold -mt-12 mb-4 relative z-10 border-4"
            style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))', borderColor: 'var(--bg-card)', boxShadow: 'var(--shadow-card)' }}>
            AT
          </div>
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold" style={{ color: 'var(--text-body)' }}>{profile.name}</h2>
              <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>{profile.handle}</p>
              <div className="flex items-center gap-1.5 mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                {form.home}
              </div>
              <p className="mt-3 text-sm max-w-md" style={{ color: 'var(--text-muted)' }}>{profile.bio}</p>
            </div>
            <button
              onClick={handleSave}
              className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all"
              style={editing ? { background: 'var(--accent-violet)', color: '#fff', boxShadow: '0 4px 12px rgba(124,111,255,0.30)' }
                : { background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-muted)' }}>
              <span className="material-symbols-outlined text-[18px]">{editing ? 'check' : 'edit'}</span>
              {editing ? 'Save Profile' : 'Edit Profile'}
            </button>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      {editing && (
        <div className="p-7 rounded-3xl gradient-border" style={{ background: 'var(--bg-card)', boxShadow: 'var(--shadow-card)' }}>
          <h3 className="text-lg font-bold mb-5" style={{ color: 'var(--text-body)' }}>Edit Profile</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Full Name', key: 'name', placeholder: 'Your name' },
              { label: 'Handle', key: 'handle', placeholder: '@handle' },
              { label: 'Home City', key: 'home', placeholder: 'City, Country' },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-[13px] font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>{f.label}</label>
                <input className="input-field" placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm(p => ({...p, [f.key]: e.target.value}))} />
              </div>
            ))}
            <div className="sm:col-span-2">
              <label className="block text-[13px] font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>Bio</label>
              <textarea className="input-field resize-none" rows={3} placeholder="Tell the world about yourself..." value={form.bio} onChange={e => setForm(p => ({...p, bio: e.target.value}))} />
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="p-5 rounded-2xl text-center transition-all hover:translate-y-[-2px]" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
            <span className="material-symbols-outlined text-[28px] mb-2 block" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--accent-lavender)' }}>{s.icon}</span>
            <p className="text-2xl font-extrabold" style={{ color: 'var(--text-body)' }}>{s.val}</p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Badges */}
      <div className="p-7 rounded-3xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
        <h3 className="text-lg font-bold mb-5" style={{ color: 'var(--text-body)' }}>Travel Badges</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {(profile.badges || []).map((b, i) => (
            <div key={i} className="p-5 rounded-2xl text-center transition-all hover:translate-y-[-2px]" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: `color-mix(in srgb, ${b.color} 15%, transparent)` }}>
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1", color: b.color }}>{b.icon}</span>
              </div>
              <p className="text-sm font-semibold" style={{ color: 'var(--text-body)' }}>{b.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div className="p-7 rounded-3xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
        <h3 className="text-lg font-bold mb-5" style={{ color: 'var(--text-body)' }}>Preferences</h3>
        <div className="space-y-1">
          {[
            { label: 'Push Notifications', desc: 'Receive trip alerts and reminders', key: 'notifications' },
            { label: 'AI Personalization', desc: 'Let AI learn from your travel history', key: 'aiLearning' },
            { label: 'Email Digest', desc: 'Weekly travel insights digest', key: 'emailDigest' },
            { label: 'Location Sharing', desc: 'Share location with your travel group', key: 'locationShare' },
          ].map((pref, i) => {
            const val = profile.preferences ? profile.preferences[pref.key] : false;
            return (
            <div key={i} className="flex items-center justify-between py-4" style={{ borderBottom: i < 3 ? '1px solid var(--border-subtle)' : 'none' }}>
              <div>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-body)' }}>{pref.label}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{pref.desc}</p>
              </div>
              <div className="w-11 h-6 rounded-full relative cursor-pointer transition-all"
                onClick={() => updateUserData({ profile: { ...profile, preferences: { ...profile.preferences, [pref.key]: !val } } })}
                style={{ background: val ? 'var(--accent-violet)' : 'var(--bg-elevated)', border: `1px solid ${val ? 'var(--accent-violet)' : 'var(--border-mid)'}` }}>
                <div className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"
                  style={{ left: val ? 'calc(100% - 22px)' : '1px', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
              </div>
            </div>
          )})}
        </div>
      </div>

      {/* Logout */}
      <button onClick={() => onNavigate('landing')} className="w-full py-4 rounded-2xl text-sm font-bold transition-all hover:opacity-90"
        style={{ background: 'rgba(255,143,171,0.08)', border: '1px solid rgba(255,143,171,0.25)', color: 'var(--accent-rose)' }}>
        Sign Out
      </button>
    </div>
  );
}
