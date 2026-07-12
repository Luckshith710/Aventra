import React, { useState, useRef, useEffect } from 'react';

const initialMessages = [
  {
    role: 'assistant',
    text: "Hello! I'm your **Aventra AI Concierge**. I'm here to help you plan the perfect trip, answer questions about destinations, suggest hidden gems, and handle any travel hiccups.\n\nWhat can I help you with today? ✈️",
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  },
];

const suggestions = [
  'Best restaurants in Kyoto?',
  'Weather in late October?',
  'Kyoto to Osaka transport?',
  'Hidden gems off the trail?',
  'Help me replan a cancelled flight',
  'Budget tips for Japan',
];

const fakeResponses = {
  default: "Great question! Based on your Kyoto itinerary and preferences, I'd recommend exploring the Fushimi Inari shrine at dawn for the most magical experience — the vermillion torii gates glow beautifully in early morning light. Would you like me to adjust your Day 1 schedule to include this?",
  restaurant: "For kaiseki in Kyoto, I highly recommend **Kikunoi Honten** (Michelin 3★), **Nakamura** (est. 1716 — history is on the menu), and **Kichisen** for the most authentic seasonal flavors. Shall I add a reservation to your itinerary?",
  weather: "Late October in Kyoto is *spectacular* — peak autumn foliage season! Expect crisp temperatures around 15–22°C, low humidity, and stunning maple reds at Eikan-do and Tofuku-ji. Pack a light jacket for evenings.",
  transport: "From Kyoto to Osaka, the **Shinkansen Nozomi** (15 min, ~¥1,400) is fastest. Alternatively, the **JR Rapid Service** takes 28 min and costs only ¥570 — great value with a JR Pass!",
};

function getResponse(msg) {
  const l = msg.toLowerCase();
  if (l.includes('restaurant') || l.includes('food') || l.includes('eat') || l.includes('kaiseki')) return fakeResponses.restaurant;
  if (l.includes('weather') || l.includes('temperature') || l.includes('october')) return fakeResponses.weather;
  if (l.includes('osaka') || l.includes('transport') || l.includes('train') || l.includes('shinkansen')) return fakeResponses.transport;
  return fakeResponses.default;
}

export default function AssistantChat({ onNavigate }) {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  const sendMessage = (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { role: 'user', text: msg, time }]);
    setLoading(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', text: getResponse(msg), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
      setLoading(false);
    }, 1200);
  };

  const renderText = (text) => text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .split('\n').map((line, i) => <span key={i}>{i > 0 && <br />}<span dangerouslySetInnerHTML={{ __html: line }} /></span>);

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-0 page-enter">
      {/* Header */}
      <div className="flex items-center gap-4 pb-5 mb-0" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))' }}>
          <span className="material-symbols-outlined text-white text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>support_agent</span>
          <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 bg-[var(--accent-emerald)]" style={{ borderColor: 'var(--bg-base)' }} />
        </div>
        <div>
          <h2 className="text-xl font-extrabold" style={{ color: 'var(--text-body)' }}>AI Concierge</h2>
          <p className="text-xs" style={{ color: 'var(--accent-emerald)' }}>● Online · Powered by Aventra AI</p>
        </div>
        <div className="ml-auto flex gap-2">
          <button className="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:opacity-80" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
            <span className="material-symbols-outlined text-[18px]">more_vert</span>
          </button>
        </div>
      </div>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto py-5 space-y-4 custom-scrollbar">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            {m.role === 'assistant' && (
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 self-end" style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))' }}>
                <span className="material-symbols-outlined text-white text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>support_agent</span>
              </div>
            )}
            <div className={`max-w-[72%] space-y-1 ${m.role === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
              <div className="px-4 py-3 rounded-2xl text-sm leading-relaxed" style={
                m.role === 'user' ? {
                  background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-violet-dim))',
                  color: '#fff',
                  borderBottomRightRadius: '6px',
                  boxShadow: '0 4px 16px rgba(124,111,255,0.30)',
                } : {
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-body)',
                  borderBottomLeftRadius: '6px',
                  boxShadow: 'var(--shadow-card)',
                }
              }>
                {renderText(m.text)}
              </div>
              <span className="text-[10px] px-1" style={{ color: 'var(--text-disabled)' }}>{m.time}</span>
            </div>
          </div>
        ))}

        {/* Loading indicator */}
        {loading && (
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))' }}>
              <span className="material-symbols-outlined text-white text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>support_agent</span>
            </div>
            <div className="px-5 py-4 rounded-2xl flex items-center gap-1" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
              {[0, 150, 300].map(d => (
                <div key={d} className="w-2 h-2 rounded-full animate-bounce" style={{ background: 'var(--accent-lavender)', animationDelay: `${d}ms` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestion Chips */}
      <div className="flex gap-2 overflow-x-auto pb-3 pt-1 custom-scrollbar">
        {suggestions.map((s, i) => (
          <button key={i} onClick={() => sendMessage(s)}
            className="flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all hover:opacity-80"
            style={{ background: 'rgba(124,111,255,0.10)', border: '1px solid rgba(124,111,255,0.25)', color: 'var(--accent-lavender)' }}>
            {s}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <div className="flex gap-3 items-end">
        <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-mid)' }}>
          <input
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: 'var(--text-body)' }}
            placeholder="Ask your AI concierge..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
          />
          <button style={{ color: 'var(--text-muted)' }} className="transition-all hover:opacity-70">
            <span className="material-symbols-outlined text-[20px]">attach_file</span>
          </button>
        </div>
        <button
          onClick={() => sendMessage()}
          disabled={!input.trim()}
          className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-40"
          style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-violet-dim))', boxShadow: '0 4px 16px rgba(124,111,255,0.35)' }}>
          <span className="material-symbols-outlined text-white text-[20px]">send</span>
        </button>
      </div>
    </div>
  );
}
