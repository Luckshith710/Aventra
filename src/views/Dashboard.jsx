import React from 'react';
import { useData } from '../DataContext';

export default function Dashboard({ onNavigate }) {
  const { userData, loading } = useData();

  if (loading || !userData) {
    return (
      <div className="space-y-10 page-enter animate-pulse">
        <section className="mb-4">
          <div className="h-10 w-64 bg-[var(--bg-elevated)] rounded-xl mb-4" />
          <div className="h-6 w-48 bg-[var(--bg-elevated)] rounded-md" />
        </section>
        <section>
          <div className="h-8 w-40 bg-[var(--bg-elevated)] rounded-md mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="h-[380px] bg-[var(--bg-elevated)] rounded-3xl" />
            <div className="h-[380px] bg-[var(--bg-elevated)] rounded-3xl" />
          </div>
        </section>
      </div>
    );
  }

  const { profile, trips, budget } = userData;
  const nextTrip = trips && trips.length > 0 ? trips[0] : null;

  return (
    <div className="space-y-10 page-enter">
      {/* Welcome Section */}
      <section className="mb-4">
        <h2 className="text-[2.5rem] leading-tight mb-2 font-extrabold" style={{ color: 'var(--text-body)' }}>
          Welcome back, <span className="gradient-text">{profile.name}.</span>
        </h2>
        {nextTrip && (
          <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
            Your journey to <span className="font-bold" style={{ color: 'var(--accent-lavender)' }}>{nextTrip.destination.split(',')[0]}</span> begins in {nextTrip.daysRemaining} days.
          </p>
        )}
      </section>

      {/* Upcoming Trips */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold" style={{ color: 'var(--text-body)' }}>Upcoming Journeys</h3>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-xl flex items-center justify-center transition-all" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            <button className="w-9 h-9 rounded-xl flex items-center justify-center transition-all" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {(!trips || trips.length === 0) ? (
            <div className="col-span-1 md:col-span-2 flex flex-col items-center justify-center p-12 rounded-3xl" style={{ background: 'var(--bg-elevated)', border: '1px dashed var(--border-mid)' }}>
              <span className="material-symbols-outlined text-4xl mb-4" style={{ color: 'var(--text-muted)' }}>flight_takeoff</span>
              <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-body)' }}>No Upcoming Journeys</h3>
              <p className="text-sm text-center mb-6 max-w-md" style={{ color: 'var(--text-muted)' }}>You haven't planned any trips yet. Start exploring and create your first itinerary!</p>
              <button className="btn-primary px-6 py-3 rounded-xl font-bold" onClick={() => onNavigate('plan-journey')}>
                Plan a Journey
              </button>
            </div>
          ) : trips.map((trip, idx) => (
            <div key={trip.id} className="group relative h-[380px] rounded-3xl overflow-hidden cursor-pointer" onClick={() => onNavigate(idx === 0 ? 'curated-itinerary' : 'plan-b-recovery')} style={{ boxShadow: 'var(--shadow-card)' }}>
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 z-0"
                style={{ backgroundImage: `url('${trip.imageUrl}')` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 p-8 w-full z-20">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`tag tag-${trip.tagColor}`}>{trip.tag}</span>
                  <span className="text-xs font-medium text-white/60">• {trip.duration}</span>
                </div>
                <h4 className="text-3xl text-white font-extrabold mb-2">{trip.destination}</h4>
                <div className="flex items-end justify-between">
                  <div className="space-y-1">
                    <p className="text-white/60 text-sm">
                      {new Date(trip.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(trip.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                    <div className={`flex items-center gap-2 font-bold text-sm`} style={{ color: `var(--accent-${trip.tagColor})` }}>
                      <span className="material-symbols-outlined text-[18px]">timer</span>
                      {trip.daysRemaining} Days Remaining
                    </div>
                  </div>
                  <button className="btn-ghost px-5 py-2 rounded-xl text-white text-sm font-semibold"
                    onClick={(e) => { e.stopPropagation(); onNavigate(idx === 0 ? 'curated-itinerary' : 'plan-b-recovery'); }}>
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bento Grid Widgets */}
      <section className="grid grid-cols-12 gap-5">
        {/* Budget */}
        <div className="col-span-12 lg:col-span-4 card p-8 flex flex-col items-center text-center cursor-pointer" onClick={() => onNavigate('budget-planner')}>
          <div className="w-full flex justify-between items-center mb-6">
            <h5 className="text-lg font-bold" style={{ color: 'var(--text-body)' }}>Budget Overview</h5>
            <span className="material-symbols-outlined" style={{ color: 'var(--text-muted)' }}>more_horiz</span>
          </div>
          <div className="relative w-44 h-44 mb-6">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" fill="none" r="42" stroke="var(--border-subtle)" strokeWidth="7" />
              <circle cx="50" cy="50" fill="none" r="42" stroke="var(--accent-violet)" strokeDasharray="264" strokeDashoffset={264 - (264 * (budget?.totalBudget > 0 ? (budget.totalSpent / budget.totalBudget) : 0))} strokeLinecap="round" strokeWidth="7" style={{ filter: 'drop-shadow(0 0 6px rgba(124,111,255,0.4))' }} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[26px] font-extrabold" style={{ color: 'var(--text-body)' }}>${budget.totalSpent.toLocaleString()}</span>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>of ${budget.totalBudget.toLocaleString()}</span>
            </div>
          </div>
          <div className="w-full space-y-3">
            {[{ label: 'Flights', val: '$2,100' }, { label: 'Stay', val: '$1,450' }, { label: 'Activities', val: '$700' }].map((r, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span style={{ color: 'var(--text-muted)' }}>{r.label}</span>
                <span className="font-semibold" style={{ color: 'var(--text-body)' }}>{r.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weather + AI Suggestions */}
        <div className="col-span-12 lg:col-span-5 space-y-5">
          {/* Weather */}
          <div className="card p-6 flex items-center justify-between cursor-pointer" onClick={() => onNavigate('explorer-map')}>
            <div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Kyoto Weather</p>
              <h6 className="text-3xl mt-1 font-extrabold" style={{ color: 'var(--text-body)' }}>19°C</h6>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Partly Cloudy • High 22° / Low 15°</p>
            </div>
            <span className="material-symbols-outlined text-[56px]" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--accent-gold)' }}>partly_cloudy_day</span>
          </div>

          {/* AI Suggestions */}
          <div className="card p-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))' }}>
                <span className="material-symbols-outlined text-white text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              </div>
              <h5 className="text-lg font-bold" style={{ color: 'var(--text-body)' }}>AI Suggestions</h5>
            </div>
            <div className="space-y-3">
              {[
                { icon: 'apparel', title: 'Private Tea Ceremony', desc: 'Exclusive slot open in Gion district', color: 'var(--accent-violet)', nav: 'curated-itinerary' },
                { icon: 'train', title: 'Upgrade to Green Car', desc: 'Shinkansen Nozomi for only $45', color: 'var(--accent-purple)', nav: 'plan-b-recovery' },
              ].map((sug, i) => (
                <div key={i} className="p-4 rounded-2xl flex items-center gap-4 cursor-pointer transition-all hover:translate-x-1"
                  style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
                  onClick={() => onNavigate(sug.nav)}>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `color-mix(in srgb, ${sug.color} 15%, transparent)`, color: sug.color }}>
                    <span className="material-symbols-outlined text-[20px]">{sug.icon}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm" style={{ color: 'var(--text-body)' }}>{sug.title}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{sug.desc}</p>
                  </div>
                  <span className="material-symbols-outlined text-[18px]" style={{ color: 'var(--text-disabled)' }}>chevron_right</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="col-span-12 lg:col-span-3 card p-7 flex flex-col justify-between">
          <h5 className="text-lg font-bold mb-5" style={{ color: 'var(--text-body)' }}>Quick Actions</h5>
          <div className="grid grid-cols-1 gap-3 flex-grow justify-around">
            {[
              { icon: 'receipt_long', label: 'Add Expense', nav: 'budget-planner' },
              { icon: 'groups', label: 'Group Planner', nav: 'group-planner' },
              { icon: 'map', label: 'Explore Map', nav: 'explorer-map' },
              { icon: 'support_agent', label: 'Ask Concierge', nav: 'assistant-chat' },
            ].map((a, i) => (
              <button key={i} className="flex items-center gap-4 p-3.5 rounded-xl transition-all group"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-body)' }}
                onClick={() => onNavigate(a.nav)}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-violet)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'var(--accent-violet)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-elevated)'; e.currentTarget.style.color = 'var(--text-body)'; e.currentTarget.style.borderColor = 'var(--border-subtle)'; }}>
                <span className="material-symbols-outlined text-[20px]">{a.icon}</span>
                <span className="text-sm font-semibold">{a.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Past Adventures */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold" style={{ color: 'var(--text-body)' }}>Past Adventures</h3>
          <button className="flex items-center gap-1 text-sm font-semibold hover:gap-2 transition-all" style={{ color: 'var(--accent-lavender)' }} onClick={() => onNavigate('travel-journal')}>
            View All Archive <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>

        <div className="space-y-3">
          {[
            { name: 'Amalfi Coast, Italy', period: 'August 2025 • 12 Days • Solo Luxury', spend: '$8,400', stars: 5, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMIuRp_ipRcFChF-7wVq9KsjrGuh5G_HcWGawh6435_nzvTZgMK7-UACbNJ21XoQmsCjYDyzjCGPIHcIesA2e1aUcuG3DUm9i7nIu3XLub8U8KeoTUPSltx5gkm9TcfCD7jZizlU-0MyJxyjt8orUqRSYLvu3i8gd4T7s3aG7b2aPT44dM3oEqSaBLZKHX31A_VzRDiGgm7OYhqZ_GZ0I4FI72RDxLUPVyVWl9kcvC9VGAZBVZlDPLW2rGLHranljCZJusJRckSq0G' },
            { name: 'Reykjavik, Iceland', period: 'June 2025 • 6 Days • Expedition', spend: '$4,200', stars: 4, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKYMytKXSzh4ZfsQwf1GnAQzZgJTqwPxbckoEJI2Gyg06qWRh1pzcnTbSJbo8M-C0EGpjz_8VW3LR3RJyUVR5W2qNAk_EODuk2qnQ0qwJp734wS_h7_V4FJ_FUSYrZL6sxQkLrF1rtzX-WqawNZ5ASV4pfIWgZnsyuGEwJ2_55YURALS2LKpSP8c--WBAXmQwTQ2qw24IYaEUH9sYpSWMDIvEVzQsGuPgs9Q1GwyyMKFHJRt4HVYNKsZI9cCOn3NpBR_02qZGzqMmt' },
            { name: 'Santorini, Greece', period: 'May 2025 • 10 Days • Honeymoon Prep', spend: '$6,100', stars: 5, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmnU-s2AhRTIJfO7Q1ps5GnLy2gPvr8er6AFn_SxNNxzWOHEEK6vI8zI1aLLCRY3AOjJeTgF8vxcGzoDqOItYQdNpmqaHUDmNZxOrnFFVUm3OebGIFfz-He_mbSk7sVyKWu6DFk_QT0XGEw0PVlr78V3Y5pd_gW1bWdx1H6LeNC5_qBrrJL2EuJZUocHeOrjfJ65WREIikzcehJsAXV031WsRlFRS8rPUat-EI5rUK7xhAl_VwiYfaV2NsbLE7huA3xWxRel1RO9Si' },
          ].map((trip, i) => (
            <div key={i} className="card p-4 flex items-center justify-between cursor-pointer group hover:translate-x-1 transition-all"
              onClick={() => onNavigate('travel-journal')}>
              <div className="flex items-center gap-5">
                <img className="w-14 h-14 rounded-xl object-cover" src={trip.img} alt={trip.name} />
                <div>
                  <h6 className="font-bold" style={{ color: 'var(--text-body)' }}>{trip.name}</h6>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{trip.period}</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="hidden md:block text-right">
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Total Spend</p>
                  <p className="font-bold text-sm" style={{ color: 'var(--text-body)' }}>{trip.spend}</p>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(trip.stars)].map((_, si) => (
                    <span key={si} className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--accent-gold)' }}>star</span>
                  ))}
                  {[...Array(5 - trip.stars)].map((_, si) => (
                    <span key={si} className="material-symbols-outlined text-[14px]" style={{ color: 'var(--text-disabled)' }}>star</span>
                  ))}
                </div>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" style={{ color: 'var(--text-disabled)' }}>chevron_right</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
