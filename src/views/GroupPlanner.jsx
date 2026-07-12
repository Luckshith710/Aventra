import React, { useState } from 'react';
import { useData } from '../DataContext';

export default function GroupPlanner({ onNavigate }) {
  const { userData, loading } = useData();
  const [msg, setMsg] = useState('');
  const [tab, setTab] = useState('chat');

  if (loading || !userData) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-[var(--accent-violet)] border-t-transparent rounded-full" />
      </div>
    );
  }

  const { group, trips } = userData;
  const members = group?.members || [];
  const chatMessages = group?.chatMessages || [];
  const polls = group?.polls || [];
  const trip = trips && trips.length > 0 ? trips[0] : null;

  if (members.length === 0) {
    return (
      <div className="space-y-8 page-enter">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-lavender)' }}>0 Travelers</p>
            <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Group Planner</h2>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center rounded-3xl" style={{ background: 'var(--bg-elevated)', border: '1px dashed var(--border-mid)' }}>
          <span className="material-symbols-outlined text-5xl mb-4" style={{ color: 'var(--text-muted)' }}>groups</span>
          <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-body)' }}>No Group Members Yet</h3>
          <p className="text-sm text-center mb-6 max-w-md" style={{ color: 'var(--text-muted)' }}>Invite your friends and family to start collaborating on your next adventure.</p>
          <button className="btn-primary flex items-center gap-2 px-6 py-3 rounded-xl font-bold">
            <span className="material-symbols-outlined text-[18px]">person_add</span>
            Invite Members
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
          <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-lavender)' }}>{members.length} Travelers</p>
          <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Group Planner</h2>
          {trip && <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>{trip.destination} · {trip.duration}</p>}
        </div>
        <button className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold">
          <span className="material-symbols-outlined text-[18px]">person_add</span>
          Invite Member
        </button>
      </div>

      {/* Members */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {members.map((m, i) => (
          <div key={i} className="p-5 rounded-2xl text-center transition-all hover:translate-y-[-2px]" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-lg font-bold mx-auto mb-3" style={{ background: `linear-gradient(135deg, ${m.color}, color-mix(in srgb, ${m.color} 60%, #000))` }}>
              {m.avatar}
            </div>
            <p className="font-bold text-sm" style={{ color: 'var(--text-body)' }}>{m.name}</p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{m.role}</p>
            <div className="mt-2 text-xs font-semibold" style={{ color: m.color }}>Paid ${m.paid}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-2xl w-fit" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
        {[{ key: 'chat', icon: 'chat', label: 'Group Chat' }, { key: 'polls', icon: 'how_to_vote', label: 'Polls' }, { key: 'split', icon: 'receipt_long', label: 'Split Bill' }].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={tab === t.key ? { background: 'var(--accent-violet)', color: '#fff', boxShadow: '0 4px 12px rgba(124,111,255,0.30)' } : { color: 'var(--text-muted)' }}>
            <span className="material-symbols-outlined text-[16px]">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* Chat Tab */}
      {tab === 'chat' && (
        <div className="p-6 rounded-3xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
          <div className="space-y-4 mb-4 max-h-72 overflow-y-auto custom-scrollbar">
            {chatMessages.map((m, i) => (
              <div key={i} className={`flex items-end gap-3 ${m.isMe ? 'flex-row-reverse' : ''}`}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: m.color }}>
                  {m.avatar}
                </div>
                <div className="max-w-[70%]">
                  {!m.isMe && <p className="text-[11px] mb-1 px-1" style={{ color: 'var(--text-muted)' }}>{m.from}</p>}
                  <div className="px-4 py-2.5 rounded-2xl text-sm" style={
                    m.isMe ? { background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-violet-dim))', color: '#fff', borderBottomRightRadius: '6px' }
                           : { background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-body)', borderBottomLeftRadius: '6px' }
                  }>{m.text}</div>
                  <p className="text-[10px] mt-1 px-1" style={{ color: 'var(--text-disabled)' }}>{m.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <input className="input-field flex-1" placeholder="Type a message..." value={msg} onChange={e => setMsg(e.target.value)} />
            <button className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-violet-dim))' }}>
              <span className="material-symbols-outlined text-white text-[18px]">send</span>
            </button>
          </div>
        </div>
      )}

      {/* Polls Tab */}
      {tab === 'polls' && (
        <div className="space-y-4">
          {polls.map((p, i) => (
            <div key={i} className="p-7 rounded-3xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
              <p className="font-bold mb-4" style={{ color: 'var(--text-body)' }}>{p.question}</p>
              <div className="space-y-3">
                {p.options.map((o, oi) => {
                  const pct = Math.round((o.votes / p.total) * 100);
                  const colors = ['var(--accent-violet)', 'var(--accent-purple)'];
                  return (
                    <div key={oi} className="cursor-pointer">
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-semibold" style={{ color: 'var(--text-body)' }}>{o.label}</span>
                        <span style={{ color: 'var(--text-muted)' }}>{o.votes} votes · {pct}%</span>
                      </div>
                      <div className="w-full h-2.5 rounded-full" style={{ background: 'var(--bg-elevated)' }}>
                        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: colors[oi] }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <button className="mt-4 btn-primary px-5 py-2 rounded-xl text-sm font-semibold">Vote</button>
            </div>
          ))}
        </div>
      )}

      {/* Split Bill Tab */}
      {tab === 'split' && (
        <div className="p-7 rounded-3xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
          <h3 className="font-bold mb-5 text-lg" style={{ color: 'var(--text-body)' }}>Who Owes What</h3>
          <div className="space-y-3">
            {members.map((m, i) => {
              const avg = 912.50;
              const diff = m.paid - avg;
              return (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ background: m.color }}>
                    {m.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm" style={{ color: 'var(--text-body)' }}>{m.name}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Paid ${m.paid}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm" style={{ color: diff >= 0 ? 'var(--accent-emerald)' : 'var(--accent-rose)' }}>
                      {diff >= 0 ? `+$${diff.toFixed(0)} owed` : `-$${Math.abs(diff).toFixed(0)} owes`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-center" style={{ color: 'var(--text-muted)' }}>Fair share per person: $912.50</p>
        </div>
      )}
    </div>
  );
}
