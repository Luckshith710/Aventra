import React, { useState } from 'react';
import { useData } from '../DataContext';

const defaultCategories = [
  { key: 'flights', icon: 'flight', label: 'Flights', budget: 2500, color: 'var(--accent-violet)' },
  { key: 'stay', icon: 'hotel', label: 'Stay', budget: 1800, color: 'var(--accent-purple)' },
  { key: 'food', icon: 'restaurant', label: 'Food', budget: 600, color: 'var(--accent-gold)' },
  { key: 'activities', icon: 'local_activity', label: 'Activities', budget: 400, color: 'var(--accent-cyan)' },
  { key: 'transport', icon: 'train', label: 'Transport', budget: 300, color: 'var(--accent-emerald)' },
  { key: 'shopping', icon: 'shopping_bag', label: 'Shopping', budget: 400, color: 'var(--accent-rose)' },
];

export default function BudgetPlanner({ onNavigate }) {
  const { userData, loading, updateUserData } = useData();
  const [showAdd, setShowAdd] = useState(false);
  const [newExpense, setNewExpense] = useState({ desc: '', cat: 'Flights', amount: '' });

  if (loading || !userData) {
    return (
      <div className="flex-grow flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-[var(--accent-violet)] border-t-transparent rounded-full" />
      </div>
    );
  }

  const { budget } = userData;
  const expenses = budget?.expenses || [];

  const categories = defaultCategories.map(c => {
    const amount = expenses
      .filter(e => e.category === c.label)
      .reduce((s, e) => s + Number(e.amount), 0);
    return { ...c, amount };
  });

  const total = budget?.totalSpent || 0;
  const totalBudget = budget?.totalBudget || 0;
  const pct = totalBudget > 0 ? Math.round((total / totalBudget) * 100) : 0;

  const handleSaveExpense = async () => {
    if (!newExpense.desc || !newExpense.amount) return;
    
    const catData = defaultCategories.find(c => c.label === newExpense.cat) || defaultCategories[0];
    
    const expenseItem = {
      id: Date.now().toString(),
      title: newExpense.desc,
      amount: Number(newExpense.amount),
      category: newExpense.cat,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      icon: catData.icon,
      color: catData.color
    };

    const updatedExpenses = [expenseItem, ...expenses];
    const updatedTotalSpent = total + expenseItem.amount;

    await updateUserData({
      budget: {
        ...budget,
        totalSpent: updatedTotalSpent,
        expenses: updatedExpenses
      }
    });

    setNewExpense({ desc: '', cat: 'Flights', amount: '' });
    setShowAdd(false);
  };

  return (
    <div className="space-y-8 page-enter">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.15em] mb-1" style={{ color: 'var(--accent-lavender)' }}>Finances</p>
          <h2 className="text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Budget Planner</h2>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>Track your spending</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Add Expense
        </button>
      </div>

      {totalBudget === 0 && expenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center rounded-3xl" style={{ background: 'var(--bg-elevated)', border: '1px dashed var(--border-mid)' }}>
          <span className="material-symbols-outlined text-5xl mb-4" style={{ color: 'var(--text-muted)' }}>account_balance_wallet</span>
          <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-body)' }}>No Expenses Yet</h3>
          <p className="text-sm text-center mb-6 max-w-md" style={{ color: 'var(--text-muted)' }}>Start tracking your expenses to manage your travel budget effectively.</p>
          <button className="btn-primary px-6 py-3 rounded-xl font-bold" onClick={() => setShowAdd(true)}>
            Add First Expense
          </button>
        </div>
      ) : (
        <>
          {/* Overview Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total Budget', val: `$${totalBudget.toLocaleString()}`, icon: 'account_balance_wallet', color: 'var(--accent-violet)' },
              { label: 'Spent', val: `$${total.toLocaleString()}`, icon: 'receipt_long', color: 'var(--accent-rose)' },
              { label: 'Remaining', val: `$${(totalBudget - total).toLocaleString()}`, icon: 'savings', color: 'var(--accent-emerald)' },
              { label: 'Used', val: `${pct}%`, icon: 'donut_large', color: 'var(--accent-gold)' },
            ].map((s, i) => (
              <div key={i} className="p-5 rounded-2xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `color-mix(in srgb, ${s.color} 15%, transparent)`, color: s.color }}>
                    <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.1em]" style={{ color: 'var(--text-muted)' }}>{s.label}</span>
                </div>
                <p className="text-2xl font-extrabold" style={{ color: 'var(--text-body)' }}>{s.val}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Donut + Categories */}
            <div className="lg:col-span-2 p-8 rounded-3xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
              <h3 className="text-lg font-bold mb-6" style={{ color: 'var(--text-body)' }}>Spending Breakdown</h3>

              {/* SVG Donut */}
              <div className="relative w-40 h-40 mx-auto mb-6">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="var(--bg-elevated)" strokeWidth="12" />
                  {(() => {
                    const r = 40; const circ = 2 * Math.PI * r;
                    let offset = 0;
                    return categories.filter(c => c.amount > 0).map((c, i) => {
                      const frac = c.amount / total;
                      const dash = frac * circ;
                      const el = <circle key={i} cx="50" cy="50" r={r} fill="none" stroke={c.color} strokeWidth="12"
                        strokeDasharray={`${dash} ${circ - dash}`} strokeDashoffset={-offset} strokeLinecap="round" />;
                      offset += dash;
                      return el;
                    });
                  })()}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-extrabold" style={{ color: 'var(--text-body)' }}>{pct}%</span>
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>used</span>
                </div>
              </div>

              {/* Category bars */}
              <div className="space-y-3">
                {categories.map((c, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-xs mb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                        <span style={{ color: 'var(--text-muted)' }}>{c.label}</span>
                      </div>
                      <span className="font-semibold" style={{ color: 'var(--text-body)' }}>${c.amount} / ${c.budget}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full" style={{ background: 'var(--bg-elevated)' }}>
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min(100, Math.round((c.amount / c.budget) * 100))}%`, background: c.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Expense List */}
            <div className="lg:col-span-3 p-8 rounded-3xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-card)' }}>
              <h3 className="text-lg font-bold mb-6" style={{ color: 'var(--text-body)' }}>Recent Expenses</h3>
              <div className="space-y-3">
                {expenses.map((e, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl transition-all hover:translate-x-1" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `color-mix(in srgb, ${e.color} 15%, transparent)`, color: e.color }}>
                      <span className="material-symbols-outlined text-[18px]">{e.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate" style={{ color: 'var(--text-body)' }}>{e.title}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{e.category} · {e.date}</p>
                    </div>
                    <span className="font-bold text-sm flex-shrink-0" style={{ color: 'var(--text-body)' }}>${e.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <button className="mt-5 w-full py-3 rounded-2xl text-sm font-semibold transition-all flex items-center justify-center gap-2" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-muted)' }} onClick={() => setShowAdd(true)}>
                <span className="material-symbols-outlined text-[18px]">add</span>
                Add Expense
              </button>
            </div>
          </div>
        </>
      )}

      {/* Add Expense Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }} onClick={() => setShowAdd(false)}>
          <div className="w-full max-w-md p-8 rounded-3xl gradient-border" style={{ background: 'var(--bg-card)', boxShadow: 'var(--shadow-card)' }} onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold" style={{ color: 'var(--text-body)' }}>Add Expense</h3>
              <button onClick={() => setShowAdd(false)} style={{ color: 'var(--text-muted)' }}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-[13px] font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>Description</label>
                <input className="input-field" placeholder="e.g. Ramen dinner" value={newExpense.desc} onChange={e => setNewExpense(p => ({...p, desc: e.target.value}))} />
              </div>
              <div>
                <label className="block text-[13px] font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>Category</label>
                <select className="input-field" value={newExpense.cat} onChange={e => setNewExpense(p => ({...p, cat: e.target.value}))}>
                  {categories.map(c => <option key={c.key} value={c.label}>{c.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[13px] font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>Amount (USD)</label>
                <input className="input-field" type="number" placeholder="0.00" value={newExpense.amount} onChange={e => setNewExpense(p => ({...p, amount: e.target.value}))} />
              </div>
              <button className="btn-primary w-full py-3.5 rounded-2xl font-bold text-sm mt-2" onClick={handleSaveExpense}>
                Save Expense
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
