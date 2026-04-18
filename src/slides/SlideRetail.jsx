import React, { useState } from 'react';
import { retailData } from '../data/deckData';

export default function SlideRetail() {
  const [tab, setTab] = useState(0);
  const t = retailData.tabs[tab];

  return (
    <div className="w-full h-full flex flex-col overflow-hidden" style={{ background: '#030303' }}>
      {/* Top bar */}
      <div style={{ padding: '1.5rem clamp(2rem,5vw,5rem) 0', flexShrink: 0 }}>
        <span className="eyebrow" style={{ animation: 'fadeUp 0.8s ease both' }}>Retail Opportunities</span>
        <div className="flex items-end justify-between">
          <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem,3.5vw,3.2rem)', fontWeight: 300, animation: 'fadeUp 0.9s ease 0.1s both' }}>
            520+ Stores. <span className="gold-text">One Ecosystem.</span>
          </h2>
          {/* Tabs */}
          <div className="flex gap-0" style={{ border: '1px solid rgba(201,168,76,0.15)', flexShrink: 0 }}>
            {retailData.tabs.map((t, i) => (
              <button key={i} onClick={() => setTab(i)}
                style={{
                  padding: '0.6rem 1.4rem', fontSize: '0.65rem', letterSpacing: '0.2em',
                  textTransform: 'uppercase', fontWeight: 500, cursor: 'pointer', border: 'none',
                  transition: 'all 0.25s ease',
                  background: tab === i ? 'linear-gradient(105deg,#866D2C,#C9A84C,#F5D98A,#C9A84C,#866D2C)' : 'transparent',
                  color: tab === i ? '#030303' : 'rgba(255,255,255,0.4)',
                }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ height: 1, background: 'rgba(201,168,76,0.1)', marginTop: '1.5rem' }} />
      </div>

      {/* Tab content */}
      <div key={tab} className="flex flex-1 overflow-hidden" style={{ animation: 'fadeIn 0.4s ease' }}>
        {/* Left */}
        <div className="flex flex-col justify-center" style={{ width: '45%', padding: '2rem clamp(2rem,5vw,5rem)', borderRight: '1px solid rgba(201,168,76,0.08)' }}>
          <h3 className="font-display" style={{ fontSize: 'clamp(1.5rem,2.5vw,2.2rem)', fontWeight: 300, color: '#fff', marginBottom: '1rem' }}>{t.title}</h3>
          <p style={{ color: 'rgba(255,255,255,0.45)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '1.75rem' }}>{t.desc}</p>
          <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
            {t.points.map((p, i) => (
              <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem', marginBottom: '0.65rem' }}>
                <span style={{ color: '#C9A84C', flexShrink: 0, marginTop: 2 }}>✦</span>{p}
              </li>
            ))}
          </ul>
          {/* Tenant tags */}
          <div>
            <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Current Anchors</p>
            <div className="flex flex-wrap gap-1.5">
              {retailData.tenants.slice(0, 8).map(t => (
                <span key={t} style={{ padding: '0.25rem 0.75rem', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.35)', fontSize: '0.7rem' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Right — image */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <img key={t.img} src={t.img} alt={t.label}
            style={{ width: '100%', height: '100%', objectFit: 'cover', animation: 'scaleIn 0.6s ease' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(3,3,3,0.6) 0%, transparent 40%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(3,3,3,0.7) 0%, transparent 40%)' }} />
          <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', padding: '0.3rem 0.9rem', background: '#C9A84C', color: '#000', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>{t.label}</div>
        </div>
      </div>
    </div>
  );
}
