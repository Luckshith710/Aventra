import React, { useState } from 'react';
import { useTheme } from '../ThemeContext';
import { auth, googleProvider } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';

export default function Login({ onNavigate, onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { theme, toggle } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setError('');
    setLoading(true);

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      if (onLogin) onLogin();
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    try {
      await signInWithPopup(auth, googleProvider);
      if (onLogin) onLogin();
    } catch (err) {
      setError(err.message.replace('Firebase: ', ''));
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col" style={{ background: 'var(--bg-base)', color: 'var(--text-body)' }}>
      {/* Aurora */}
      <div className="aurora-bg" />
      <div className="blob blob-violet w-[500px] h-[500px]" style={{ top: '-15%', right: '10%' }} />
      <div className="blob blob-purple w-[400px] h-[400px]" style={{ bottom: '5%', left: '-5%' }} />

      {/* Header */}
      <header className="w-full glass-nav h-[70px] relative z-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 flex justify-between items-center h-full">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))' }}>
              <span className="material-symbols-outlined text-white text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>travel_explore</span>
            </div>
            <span className="font-extrabold text-xl tracking-tight" style={{ color: 'var(--text-body)' }}>Aventra</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggle} className="theme-toggle" aria-label="Toggle theme">
              <div className="theme-toggle-thumb" />
            </button>
            <button onClick={() => onNavigate('landing')} className="text-sm font-semibold transition-all hidden sm:block" style={{ color: 'var(--text-muted)' }}>Home</button>
          </div>
        </div>
      </header>

      {/* Form */}
      <main className="flex-grow flex items-center justify-center px-4 relative z-10 dot-grid">
        <div className="w-full max-w-md p-10 rounded-[2rem] glass-panel gradient-border" style={{ boxShadow: 'var(--shadow-card)' }}>
          {/* Branding */}
          <div className="mb-8 text-center">
            <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))' }}>
              <span className="material-symbols-outlined text-white text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>travel_explore</span>
            </div>
            <h2 className="text-2xl font-extrabold mb-1" style={{ color: 'var(--text-body)' }}>
              {isSignUp ? 'Create an account' : 'Welcome back'}
            </h2>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {isSignUp ? 'Sign up to access your AI travel companion' : 'Enter your details to access your AI travel companion'}
            </p>
          </div>

          <div className="space-y-5">
            {/* Google */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-xl font-semibold text-sm transition-all active:scale-[0.98]"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-mid)', color: 'var(--text-body)' }}
              onClick={handleGoogleSignIn}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26c.41-1.21 1.06-2.26 1.81-3.58z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Sign {isSignUp ? 'up' : 'in'} with Google
            </button>

            <div className="flex items-center gap-4">
              <div className="flex-grow h-px" style={{ background: 'var(--border-mid)' }} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--text-muted)' }}>Or continue with</span>
              <div className="flex-grow h-px" style={{ background: 'var(--border-mid)' }} />
            </div>

            {error && (
              <div className="rounded-xl p-3 text-sm text-center font-medium" style={{ background: 'rgba(255,143,171,0.10)', border: '1px solid rgba(255,143,171,0.30)', color: 'var(--accent-rose)' }}>
                {error}
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-1.5">
                <label className="block text-[13px] font-semibold px-1" style={{ color: 'var(--text-muted)' }} htmlFor="email">Email</label>
                <input className="input-field" id="email" placeholder="name@example.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading} />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[13px] font-semibold" style={{ color: 'var(--text-muted)' }} htmlFor="password">Password</label>
                  {!isSignUp && <a className="text-[12px] font-semibold transition-colors" style={{ color: 'var(--accent-lavender)' }} href="#">Forgot password?</a>}
                </div>
                <input className="input-field" id="password" placeholder="••••••••" type="password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} />
              </div>
              <button disabled={loading} className="btn-primary w-full py-3.5 rounded-xl font-bold text-[15px] mt-2 disabled:opacity-50">
                {loading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Log In')}
              </button>
            </form>

            <p className="text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button type="button" className="font-bold cursor-pointer transition-colors hover:opacity-80" style={{ color: 'var(--accent-lavender)' }} onClick={() => setIsSignUp(!isSignUp)}>
                {isSignUp ? 'Log in' : 'Sign up'}
              </button>
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-5 relative z-10" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs" style={{ color: 'var(--text-disabled)' }}>© 2026 Aventra AI. Your visionary companion.</p>
          <div className="flex gap-6">
            <a className="text-xs transition-colors" style={{ color: 'var(--text-muted)' }} href="#">Privacy Policy</a>
            <a className="text-xs transition-colors" style={{ color: 'var(--text-muted)' }} href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
