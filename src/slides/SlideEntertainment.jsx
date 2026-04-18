// src/slides/SlideEntertainment.jsx
import React, { useState } from 'react';
import { entertainmentData } from '../data/deckData';

export default function SlideEntertainment() {
  const [active, setActive] = useState(0);
  const cur = entertainmentData.items[active];
  return (
    <div className="w-full h-full flex flex-col overflow-hidden" style={{ background: '#0a0a0a' }}>
      <div style={{ padding: '1.5rem clamp(2rem,5vw,5rem) 0', flexShrink: 0 }}>
        <span className="eyebrow">Entertainment & Attractions</span>
        <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem,3.5vw,3.2rem)', fontWeight: 300 }}>
          Beyond Shopping. <span className="gold-text">Beyond Imagination.</span>
        </h2>
        <div style={{ height: 1, background: 'rgba(201,168,76,0.1)', marginTop: '1.25rem' }} />
      </div>
      <div className="flex flex-1 overflow-hidden">
        {/* Main display */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <img key={cur.img} src={cur.img} alt={cur.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', animation: 'fadeIn 0.5s ease' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(3,3,3,0.95) 0%, rgba(3,3,3,0.1) 55%)' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '2rem clamp(2rem,5vw,5rem)' }}>
            <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', background: cur.color, color: '#000', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{cur.cat}</div>
            <h3 className="font-display" style={{ fontSize: 'clamp(1.5rem,2.5vw,2.5rem)', fontWeight: 300, color: '#fff', marginBottom: '0.5rem' }}>{cur.name}</h3>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem', maxWidth: '32rem', lineHeight: 1.7 }}>{cur.desc}</p>
          </div>
        </div>
        {/* Sidebar list */}
        <div style={{ width: '240px', display: 'flex', flexDirection: 'column', borderLeft: '1px solid rgba(201,168,76,0.08)', flexShrink: 0 }}>
          {entertainmentData.items.map((item, i) => (
            <button key={item.id} onClick={() => setActive(i)}
              style={{ flex: 1, padding: '1.25rem', textAlign: 'left', background: active === i ? '#161616' : '#0f0f0f', borderBottom: '1px solid rgba(201,168,76,0.06)', cursor: 'pointer', borderLeft: 'none', borderRight: 'none', borderTop: 'none', transition: 'background 0.25s ease' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: active === i ? item.color : 'rgba(255,255,255,0.1)', marginBottom: '0.6rem', transition: 'all 0.3s ease', boxShadow: active === i ? `0 0 8px ${item.color}` : 'none' }} />
              <div style={{ color: active === i ? '#fff' : 'rgba(255,255,255,0.4)', fontSize: '0.82rem', fontWeight: 500, marginBottom: '0.2rem' }}>{item.name}</div>
              <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.7rem' }}>{item.stat}</div>
            </button>
          ))}
          {/* Bottom stats */}
          <div className="grid grid-cols-2 gap-px" style={{ background: 'rgba(201,168,76,0.06)', flexShrink: 0 }}>
            {entertainmentData.stats.map((s, i) => (
              <div key={i} style={{ background: '#0a0a0a', padding: '0.75rem', textAlign: 'center' }}>
                <div className="font-display gold-text" style={{ fontSize: '1.2rem', fontWeight: 300 }}>{s.val}</div>
                <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.55rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
