import React, { useState } from 'react';

const travelerTypes = [
  { id: 'solo', icon: 'person', label: 'Solo' },
  { id: 'couple', icon: 'favorite', label: 'Couple' },
  { id: 'family', icon: 'family_restroom', label: 'Family' },
  { id: 'group', icon: 'groups', label: 'Group' },
];

const vibes = [
  { id: 'adventure', icon: 'terrain', label: 'Adventure', color: 'var(--accent-emerald)' },
  { id: 'culture', icon: 'museum', label: 'Culture', color: 'var(--accent-violet)' },
  { id: 'relaxation', icon: 'spa', label: 'Relaxation', color: 'var(--accent-cyan)' },
  { id: 'foodie', icon: 'restaurant', label: 'Foodie', color: 'var(--accent-gold)' },
  { id: 'luxury', icon: 'diamond', label: 'Luxury', color: 'var(--accent-purple)' },
  { id: 'budget', icon: 'savings', label: 'Budget', color: 'var(--accent-rose)' },
];

const suggestions = ['Tokyo, Japan', 'Paris, France', 'Santorini, Greece', 'Kyoto, Japan', 'Bali, Indonesia', 'Reykjavik, Iceland'];

export default function PlanJourney({ onNavigate }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ destination: '', start: '', end: '', travelers: 'solo', budget: 3000, vibes: [] });
  const [generating, setGenerating] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const toggleVibe = (v) => set('vibes', form.vibes.includes(v) ? form.vibes.filter(x => x !== v) : [...form.vibes, v]);

  const generate = () => {
    setGenerating(true);
    setTimeout(() => { setGenerating(false); onNavigate('curated-itinerary'); }, 2000);
  };

  const steps = ['Destination', 'Dates & Group', 'Your Vibe', 'Review'];

  return (
    <div className="max-w-2xl mx-auto space-y-8 page-enter">
      {/* Header */}
      <div>
        <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-lavender)' }}>AI-Powered</p>
        <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Plan a Journey</h2>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>Answer a few questions and let AI craft your perfect itinerary</p>
      </div>

      {/* Step Progress */}
      <div className="flex items-center gap-0">
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            <button onClick={() => setStep(i)} className="flex flex-col items-center gap-1">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold transition-all"
                style={step > i ? { background: 'var(--accent-emerald)', color: '#fff' }
                  : step === i ? { background: 'var(--accent-violet)', color: '#fff', boxShadow: '0 4px 12px rgba(124,111,255,0.30)' }
                  : { background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-disabled)' }}>
                {step > i ? <span className="material-symbols-outlined text-[16px]">check</span> : i + 1}
              </div>
              <span className="text-[11px] font-semibold hidden sm:block" style={{ color: step === i ? 'var(--accent-lavender)' : 'var(--text-disabled)' }}>{s}</span>
            </button>
            {i < steps.length - 1 && (
              <div className="flex-1 h-px mx-2 mb-5" style={{ background: step > i ? 'var(--accent-emerald)' : 'var(--border-mid)' }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step Cards */}
      <div className="p-8 rounded-3xl gradient-border" style={{ background: 'var(--bg-card)', boxShadow: 'var(--shadow-card)' }}>

        {/* Step 0: Destination */}
        {step === 0 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold" style={{ color: 'var(--text-body)' }}>Where to?</h3>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[22px]" style={{ color: 'var(--text-muted)' }}>travel_explore</span>
              <input className="input-field pl-12 text-base" placeholder="Search destinations..." value={form.destination} onChange={e => set('destination', e.target.value)} />
            </div>
            <div>
              <p className="text-[13px] font-semibold mb-3" style={{ color: 'var(--text-muted)' }}>Popular picks</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s, i) => (
                  <button key={i} onClick={() => set('destination', s)}
                    className="px-4 py-2 rounded-2xl text-sm font-semibold transition-all"
                    style={form.destination === s ? {
                      background: 'var(--accent-violet)', color: '#fff', boxShadow: '0 4px 12px rgba(124,111,255,0.25)'
                    } : {
                      background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-muted)'
                    }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Dates & Group */}
        {step === 1 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold" style={{ color: 'var(--text-body)' }}>When & Who?</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>Start Date</label>
                <input type="date" className="input-field" value={form.start} onChange={e => set('start', e.target.value)} />
              </div>
              <div>
                <label className="block text-[13px] font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>End Date</label>
                <input type="date" className="input-field" value={form.end} onChange={e => set('end', e.target.value)} />
              </div>
            </div>
            <div>
              <label className="block text-[13px] font-semibold mb-3" style={{ color: 'var(--text-muted)' }}>Traveling as</label>
              <div className="grid grid-cols-4 gap-3">
                {travelerTypes.map(t => (
                  <button key={t.id} onClick={() => set('travelers', t.id)}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl transition-all"
                    style={form.travelers === t.id ? {
                      background: 'var(--accent-violet)', color: '#fff', boxShadow: '0 4px 12px rgba(124,111,255,0.25)'
                    } : {
                      background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-muted)'
                    }}>
                    <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>{t.icon}</span>
                    <span className="text-xs font-semibold">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-[13px] font-semibold" style={{ color: 'var(--text-muted)' }}>Budget (USD)</label>
                <span className="font-bold text-sm" style={{ color: 'var(--accent-lavender)' }}>${form.budget.toLocaleString()}</span>
              </div>
              <input type="range" min="500" max="20000" step="250" value={form.budget} onChange={e => set('budget', +e.target.value)} className="w-full accent-[var(--accent-violet)]" />
              <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--text-disabled)' }}>
                <span>$500</span><span>$20,000</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Vibe */}
        {step === 2 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold" style={{ color: 'var(--text-body)' }}>What's your vibe?</h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Select all that apply — AI will balance them for you</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {vibes.map(v => {
                const sel = form.vibes.includes(v.id);
                return (
                  <button key={v.id} onClick={() => toggleVibe(v.id)}
                    className="flex items-center gap-3 p-4 rounded-2xl transition-all text-left"
                    style={sel ? {
                      background: `color-mix(in srgb, ${v.color} 12%, var(--bg-card))`,
                      border: `2px solid ${v.color}`,
                    } : {
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-mid)',
                    }}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `color-mix(in srgb, ${v.color} 15%, transparent)`, color: v.color }}>
                      <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>{v.icon}</span>
                    </div>
                    <span className="font-semibold text-sm" style={{ color: sel ? 'var(--text-body)' : 'var(--text-muted)' }}>{v.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div className="space-y-5">
            <h3 className="text-xl font-bold" style={{ color: 'var(--text-body)' }}>Your Journey Summary</h3>
            {[
              { icon: 'travel_explore', label: 'Destination', val: form.destination || 'Not set' },
              { icon: 'calendar_month', label: 'Dates', val: form.start && form.end ? `${form.start} → ${form.end}` : 'Not set' },
              { icon: 'groups', label: 'Group Type', val: travelerTypes.find(t => t.id === form.travelers)?.label },
              { icon: 'attach_money', label: 'Budget', val: `$${form.budget.toLocaleString()}` },
              { icon: 'mood', label: 'Vibes', val: form.vibes.length > 0 ? form.vibes.map(v => vibes.find(x => x.id === v)?.label).join(', ') : 'Not selected' },
            ].map((r, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                <span className="material-symbols-outlined text-[20px] flex-shrink-0" style={{ color: 'var(--accent-lavender)' }}>{r.icon}</span>
                <div>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{r.label}</p>
                  <p className="font-semibold text-sm" style={{ color: 'var(--text-body)' }}>{r.val}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3">
        {step > 0 && (
          <button onClick={() => setStep(s => s - 1)} className="flex-1 py-3.5 rounded-2xl text-sm font-bold transition-all"
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-muted)' }}>
            ← Back
          </button>
        )}
        {step < 3 ? (
          <button onClick={() => setStep(s => s + 1)} className="btn-primary flex-1 py-3.5 rounded-2xl text-sm font-bold">
            Continue →
          </button>
        ) : (
          <button onClick={generate} disabled={generating}
            className="btn-primary flex-1 py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-70">
            {generating ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                Generating with AI...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                Generate My Itinerary
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
