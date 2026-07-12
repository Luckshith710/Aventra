import React, { useEffect } from 'react';
import { useTheme } from '../ThemeContext';

export default function LandingPage({ onNavigate }) {
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const handleMouseMove = (e) => {
      const blobs = document.querySelectorAll('.blob');
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      blobs.forEach((blob, index) => {
        const speed = (index + 1) * 0.02;
        const x = (window.innerWidth - mouseX * speed) / 50;
        const y = (window.innerHeight - mouseY * speed) / 50;
        blob.style.transform = `translate(${x}px, ${y}px)`;
      });
    };
    window.addEventListener('mousemove', handleMouseMove);

    const sections = document.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }
        });
      },
      { threshold: 0.1 }
    );
    sections.forEach((s) => { s.classList.add('transition-all', 'duration-1000', 'translate-y-8', 'opacity-0'); observer.observe(s); });

    return () => { window.removeEventListener('mousemove', handleMouseMove); sections.forEach((s) => observer.unobserve(s)); };
  }, []);

  return (
    <div className="relative min-h-screen" style={{ background: 'var(--bg-base)', color: 'var(--text-body)' }}>
      {/* Aurora background */}
      <div className="aurora-bg" />
      <div className="blob blob-violet w-[600px] h-[600px]" style={{ top: '-15%', left: '-10%' }} />
      <div className="blob blob-purple w-[500px] h-[500px]" style={{ bottom: '-10%', right: '-5%' }} />
      <div className="blob blob-cyan w-[400px] h-[400px]" style={{ top: '40%', right: '20%', opacity: 0.08 }} />

      {/* === NAVIGATION === */}
      <nav className="fixed top-0 w-full z-50 glass-nav h-[70px]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 flex justify-between items-center h-full">
          {/* Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))' }}>
              <span className="material-symbols-outlined text-white text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>travel_explore</span>
            </div>
            <span className="font-extrabold text-xl tracking-tight" style={{ color: 'var(--text-body)' }}>Aventra</span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {['Destinations', 'Features', 'Testimonials'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-[14px] font-medium transition-colors hover:opacity-80" style={{ color: 'var(--text-muted)' }}>
                {link}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button onClick={toggle} className="theme-toggle" aria-label="Toggle theme">
              <div className="theme-toggle-thumb" />
            </button>
            <button onClick={() => onNavigate('login')} className="text-[14px] font-semibold transition-all hover:opacity-80 hidden sm:block" style={{ color: 'var(--text-muted)' }}>
              Sign In
            </button>
            <button onClick={() => onNavigate('dashboard')} className="btn-primary px-5 py-2 rounded-full text-[14px] font-semibold">
              Start Planning
            </button>
          </div>
        </div>
      </nav>

      <main className="relative pt-[70px]">
        {/* === HERO SECTION === */}
        <section className="min-h-[92vh] flex items-center justify-center relative px-5 md:px-16 overflow-hidden dot-grid">
          <div className="relative z-10 max-w-4xl text-center space-y-8">
            {/* Status Pill */}
            <div className="hero-pill mx-auto w-fit">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent-emerald)', boxShadow: '0 0 8px var(--accent-emerald)' }} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--accent-lavender)' }}>
                AI Travel Orchestration v2.0
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-extrabold text-[2.8rem] md:text-[4.2rem] leading-[1.06] tracking-tight" style={{ color: 'var(--text-body)' }}>
              Plan your perfect{' '}
              <span className="gradient-text">trip with AI</span>
            </h1>

            {/* Subline */}
            <p className="text-[1.1rem] leading-relaxed max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
              Experience digital serenity with Aventra. Our sophisticated AI handles every complex logistic, curating visionary journeys tailored to your unique travel signature.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button onClick={() => onNavigate('dashboard')} className="btn-primary w-full sm:w-auto px-10 py-4 rounded-2xl text-[1.05rem] font-bold">
                Start Planning
              </button>
              <a href="#destinations" className="btn-ghost w-full sm:w-auto flex items-center justify-center px-10 py-4 rounded-2xl text-[1.05rem] font-semibold">
                Explore Destinations
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center justify-center gap-6 pt-6">
              <div className="flex -space-x-3">
                {[
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuDBp4fi1vDgr9-3OXLRPX7aJQ-_9uRhRwz1OUXpi-PXDz7amW8buuQSh-MFSfzqjIindXObG1yOoMmjx9-i4QnKGoNsFTwdIEPzgfv3HOXsgrHA-W1Z8t_Z9jof0MuwzQVsRABVSYBIRw3ATl6fADEQkFkeLkx90JBfmIJTiBNFx0GGIs_ej5rJo2cyso6NBCOQ7awQpaVHOQSap5AfpYWcRHs-A0YoECN8qgKqtMY8ByPUQ82ggIMaIl_lHHkfiz6idXLp-IyKSEdh',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuDLsOk1x5gRIKq74PR_uk9MiOqDQ9uEe9y-Bk0wH1-aA0n8CScSgS5D70SpMylBQywAKpsz8UI2G3_FTKXzucuAo7kmCZ3rC-QwSzM7ddhTHyonV2WBoCauH4-0E8V_QCeNQSyLPYPiYBf6HAw1TzeD0OFqXaHuPteIU4kstLhDy-f2kkmj-mVdx9syMa0FA_UYA1FghfsExtlr7CVenq_VMtnpHKrZnrVlhbS2Dtrm9bLXp5ITBqgUaps3opSpKaK-dUbKlhbYWIDa',
                  'https://lh3.googleusercontent.com/aida-public/AB6AXuAVJn1I6xO-arNlTc58diSOLMNmXisewUUf0MOXd7B0XoRK6OTTefLtpttnnbK0pUSmtDIJdBW-3msMGEpUgbS21-n1DQd3hklHmkv2FkSrszfjBmJVJUOCgo21fvp7JnzpwLvu2l0cJkFgTTxCbAL8F_Uer1zO9xHI7-WJWHx_zfItZ2h-VmhxVwuvWi0QmyvH3Ghb_YA6UZsCxZfEj8Wqua6QY9h3jIs1CMaBTwgggrvJ83QX3JlQm8ocB12rLPL6Cmf-vR8cjqvG',
                ].map((src, i) => (
                  <img key={i} src={src} alt="" className="w-9 h-9 rounded-full object-cover border-2" style={{ borderColor: 'var(--bg-base)' }} />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--accent-gold)' }}>star</span>
                  ))}
                </div>
                <p className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>Trusted by 12K+ travelers</p>
              </div>
            </div>
          </div>
        </section>

        {/* === DESTINATIONS BENTO GRID === */}
        <section id="destinations" className="py-24 px-5 md:px-16 max-w-[1280px] mx-auto reveal-section">
          <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-4">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--accent-lavender)' }}>Discover</p>
              <h2 className="text-3xl md:text-4xl font-extrabold" style={{ color: 'var(--text-body)' }}>Curated Escapes</h2>
              <p className="mt-2" style={{ color: 'var(--text-muted)' }}>Handpicked destinations powered by local intelligence.</p>
            </div>
            <button className="flex items-center gap-2 font-semibold text-sm hover:gap-3 transition-all" style={{ color: 'var(--accent-lavender)' }}>
              View All Destinations <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Tokyo */}
            <div className="md:col-span-8 group relative rounded-3xl overflow-hidden aspect-[16/9] cursor-pointer" onClick={() => onNavigate('plan-journey')}>
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDYEid3Ws7ciOjqdRjMd6933sG-kD9rLL7FriPeJsO6PqOQu2_9PBYwxgqyFoAvmTBzdzTmZWZ1F7oVAmlfeUWF7pLWmN0mYqmnct8KWiOhNqJ6IzknIIzLvbyr1XXbsyk9isi1qzY9Dg9BP1G2YKDfMrLn6eWxet1uF2WIkBAREJij76Xt6Bgu-rQ7LPg78TPlUJOl89JCDc7mZKr0YmKE7qCG9BZ4ul5cB6Z6f1aGSVQLHZcqrCugc30Nn53xFBpl9N_Jd-6t22DB')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end">
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <span className="tag tag-violet">Must Visit</span>
                    <span className="tag tag-cyan">Tech Hub</span>
                  </div>
                  <h3 className="text-3xl font-extrabold text-white">Tokyo, Japan</h3>
                  <p className="text-white/70 text-sm max-w-md">Where tradition meets the future in a seamless dance of light and shadow.</p>
                </div>
                <div className="flex items-center gap-2 glass-panel px-4 py-2 rounded-full">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--accent-gold)' }}>star</span>
                  <span className="font-semibold text-white text-sm">4.9</span>
                </div>
              </div>
            </div>

            {/* Paris */}
            <div className="md:col-span-4 group relative rounded-3xl overflow-hidden min-h-[400px] cursor-pointer" onClick={() => onNavigate('plan-journey')}>
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAxPZ2UZCl_jbS1y6m5IDHB_H11fZy3DhfxqvYU2ulfikaWQc_AFOuWGx_hvqimz9Yt-BPAi3qzO0csWqz0KOYUELwEMUyoodU-QwKHFQ5dEn3LxuNLEKTPerWcj0GCvZ3KZmQ4LouMzdueatuwLwzR5IJL3nzws16ufp2gjxI2mZ0FGtrlJkNoQ4fk8cmWKu4pTZh2sD5Zhdv_oh2x23l1kmKXkOt_krIVM_S-3RAvLhqr2m-2HUS-k4A-_LJfr_Ut93_PyaEvzjQj')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 space-y-2">
                <h3 className="text-2xl font-extrabold text-white">Paris, France</h3>
                <p className="text-white/70 text-sm">The city of light, reimagined for the modern traveler.</p>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--accent-gold)' }}>star</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Reykjavik */}
            <div className="md:col-span-12 group relative rounded-3xl overflow-hidden h-80 cursor-pointer" onClick={() => onNavigate('plan-journey')}>
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDAvVIgMDj2UlDDXPUvnW2bYqHe9xPOBpRsWf9EuiKs-2T_EJ5a87jMXXyzLzjF9H153hG9TO8MvXE7THe12rrT_6RZVft832okJ6T0pywbEPVUIDeG1NLGd8HnLIwdIEL51frfAAAPnhhjMoyhZgA8JpN3JMz_SRNsmbKtJPNthVkfDLtOHOnXHUzNbwjsvX9Qks8femaDxqxKYE2CdFQiMxzWkpcjuT4gr4k-xFN_fM3lHtALHRNHf2StfsXAur4LGra8jUBfxCcm')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-12 max-w-xl space-y-4">
                <span className="tag tag-cyan w-fit">Trending Now</span>
                <h3 className="text-3xl font-extrabold text-white">Reykjavik, Iceland</h3>
                <p className="text-white/70 text-sm">Witness the celestial ballet of the Northern Lights from a luxury glass dome, curated entirely by Aventra AI.</p>
                <button className="btn-ghost w-fit px-6 py-2 rounded-full text-white text-sm border-white/20">
                  Check Availability
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* === FEATURES === */}
        <section id="features" className="py-24 relative reveal-section">
          <div className="max-w-[1280px] mx-auto px-5 md:px-16">
            <div className="text-center mb-16 space-y-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--accent-lavender)' }}>Powered by AI</p>
              <h2 className="text-3xl md:text-[2.8rem] font-extrabold" style={{ color: 'var(--text-body)' }}>Intelligent Exploration</h2>
              <p className="max-w-2xl mx-auto text-[1.05rem]" style={{ color: 'var(--text-muted)' }}>
                Complex logistics, simplified. Our engine processes millions of data points to deliver a flawless journey.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: 'auto_awesome', title: 'Instant Itineraries', desc: 'Generate comprehensive travel plans in seconds, tailored to your pace, preferences, and bucket-list dreams.', gradient: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))' },
                { icon: 'payments', title: 'Smart Budgeting', desc: 'Real-time cost optimization that finds the perfect balance between luxury experiences and savvy savings.', gradient: 'linear-gradient(135deg, var(--accent-purple), var(--accent-rose))' },
                { icon: 'support_agent', title: '24/7 AI Support', desc: 'Your personal travel concierge is always awake, handling rebookings and local tips wherever you are in the world.', gradient: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-violet))' },
              ].map((f, i) => (
                <div key={i} className="feature-card glass-panel p-10 rounded-[2rem] space-y-6 group cursor-default">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white transition-transform group-hover:scale-110" style={{ background: f.gradient }}>
                    <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>{f.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold" style={{ color: 'var(--text-body)' }}>{f.title}</h3>
                  <p style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === TESTIMONIALS === */}
        <section id="testimonials" className="py-24 reveal-section" style={{ background: 'var(--bg-surface)' }}>
          <div className="max-w-[1280px] mx-auto px-5 md:px-16">
            <div className="flex items-center gap-4 mb-12">
              <div className="h-[2px] w-12" style={{ background: 'var(--accent-violet)' }} />
              <h2 className="text-2xl md:text-3xl font-extrabold" style={{ color: 'var(--text-body)' }}>Voices from the Future</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { quote: '"The itinerary was so precise, it felt like Aventra knew what I wanted before I even asked."', name: 'Elena R.', role: 'Digital Nomad', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBp4fi1vDgr9-3OXLRPX7aJQ-_9uRhRwz1OUXpi-PXDz7amW8buuQSh-MFSfzqjIindXObG1yOoMmjx9-i4QnKGoNsFTwdIEPzgfv3HOXsgrHA-W1Z8t_Z9jof0MuwzQVsRABVSYBIRw3ATl6fADEQkFkeLkx90JBfmIJTiBNFx0GGIs_ej5rJo2cyso6NBCOQ7awQpaVHOQSap5AfpYWcRHs-A0YoECN8qgKqtMY8ByPUQ82ggIMaIl_lHHkfiz6idXLp-IyKSEdh' },
                { quote: '"Finally, a travel assistant that understands the value of time. Flawless execution from start to finish."', name: 'Marcus T.', role: 'Tech Executive', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLsOk1x5gRIKq74PR_uk9MiOqDQ9uEe9y-Bk0wH1-aA0n8CScSgS5D70SpMylBQywAKpsz8UI2G3_FTKXzucuAo7kmCZ3rC-QwSzM7ddhTHyonV2WBoCauH4-0E8V_QCeNQSyLPYPiYBf6HAw1TzeD0OFqXaHuPteIU4kstLhDy-f2kkmj-mVdx9syMa0FA_UYA1FghfsExtlr7CVenq_VMtnpHKrZnrVlhbS2Dtrm9bLXp5ITBqgUaps3opSpKaK-dUbKlhbYWIDa' },
                { quote: '"The smart budgeting saved me $400 on my Tokyo trip without sacrificing a single five-star dinner."', name: 'Sarah K.', role: 'Travel Blogger', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVJn1I6xO-arNlTc58diSOLMNmXisewUUf0MOXd7B0XoRK6OTTefLtpttnnbK0pUSmtDIJdBW-3msMGEpUgbS21-n1DQd3hklHmkv2FkSrszfjBmJVJUOCgo21fvp7JnzpwLvu2l0cJkFgTTxCbAL8F_Uer1zO9xHI7-WJWHx_zfItZ2h-VmhxVwuvWi0QmyvH3Ghb_YA6UZsCxZfEj8Wqua6QY9h3jIs1CMaBTwgggrvJ83QX3JlQm8ocB12rLPL6Cmf-vR8cjqvG' },
                { quote: '"Aventra\'s 24/7 support handled my flight cancellation in London before I even got to the gate."', name: 'James W.', role: 'Frequent Flyer', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaDdeLkEesqAcdaDs3V2IGCzBjIg_Nn84XqkJLcIcH8ElwVVh03R7RuRr2cduZ3FWOf3HtFBtQ24xtwTrXVcJkQdcVbLMc-OJ4vRDBdKpn24uh4AL_ZrudBUJtaawU2aYcK5ZdZgHHzPln8HpiQnPwZGFv3KV2kuNJr0ifjtEeAhW4iGXFfHb8nJ_xNoTfkW9ArFhducJJQyE_PrBMgVl8fyCo3U1zC6nkDWIZ4lIYngVbTY8xjPczcqn-mre_ntHhjnDEprIdcMbi' },
              ].map((t, i) => (
                <div key={i} className="glass-panel p-6 rounded-2xl space-y-4 transition-all hover:translate-y-[-4px]" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, si) => (
                      <span key={si} className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1", color: 'var(--accent-gold)' }}>star</span>
                    ))}
                  </div>
                  <p className="italic text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{t.quote}</p>
                  <div className="flex items-center gap-3 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <img className="w-10 h-10 rounded-full object-cover" src={t.img} alt={t.name} />
                    <div>
                      <p className="font-semibold text-sm" style={{ color: 'var(--text-body)' }}>{t.name}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* === CTA === */}
        <section className="py-24 px-5 md:px-16 relative overflow-hidden reveal-section">
          <div className="max-w-[1280px] mx-auto glass-panel p-16 md:p-20 rounded-[3rem] text-center space-y-8 relative z-10 gradient-border">
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, rgba(124,111,255,0.2), transparent 70%)' }} />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, rgba(210,187,255,0.15), transparent 70%)' }} />
            <h2 className="text-3xl md:text-4xl font-extrabold" style={{ color: 'var(--text-body)' }}>
              Ready for your next visionary journey?
            </h2>
            <p className="max-w-xl mx-auto text-[1.05rem]" style={{ color: 'var(--text-muted)' }}>
              Join the exclusive beta of Aventra and redefine the way you experience the world.
            </p>
            <div className="pt-4">
              <button onClick={() => onNavigate('dashboard')} className="btn-primary px-12 py-5 rounded-2xl text-[1.05rem] font-bold">
                Join the Beta
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* === FOOTER === */}
      <footer className="py-20 border-t" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))' }}>
                <span className="material-symbols-outlined text-white text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>travel_explore</span>
              </div>
              <span className="font-extrabold text-lg" style={{ color: 'var(--text-body)' }}>Aventra</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Your visionary companion for the modern world. Redefining travel through intelligent design.
            </p>
          </div>
          {[
            { title: 'Platform', links: ['Destinations', 'AI Engine', 'Pricing'] },
            { title: 'Company', links: ['About Us', 'Careers', 'Blog'] },
            { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'] },
          ].map((col, i) => (
            <div key={i} className="space-y-4">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--accent-lavender)' }}>{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link, li) => (
                  <li key={li}>
                    <a href="#" className="text-sm transition-colors hover:opacity-80" style={{ color: 'var(--text-muted)' }}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="md:col-span-4 pt-10 mt-6 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderTop: '1px solid var(--border-subtle)' }}>
            <p className="text-xs" style={{ color: 'var(--text-disabled)' }}>© 2026 Aventra AI. Your visionary companion.</p>
            <div className="flex gap-4">
              {['public', 'share', 'mail'].map((icon, i) => (
                <a key={i} href="#" className="transition-colors hover:opacity-80" style={{ color: 'var(--text-muted)' }}>
                  <span className="material-symbols-outlined text-[20px]">{icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
