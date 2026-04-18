import React, { useState } from 'react';
import { leasingData } from '../data/deckData';

export default function SlideLeasing() {
  const [active, setActive] = useState(0);
  const path = leasingData.paths[active];
  return (
    <div className="w-full h-full flex flex-col overflow-hidden" style={{ background: '#080808' }}>
      <div style={{ padding: '1.5rem clamp(2rem,5vw,5rem) 0', flexShrink: 0 }}>
        <span className="eyebrow">Leasing Paths</span>
        <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem,3.5vw,3.2rem)', fontWeight: 300 }}>
          Three Paths to a <span className="gold-text">Presence at MoA.</span>
        </h2>
        <div style={{ height: 1, background: 'rgba(201,168,76,0.1)', marginTop: '1.25rem' }} />
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Path selector */}
        <div style={{ width: '220px', display: 'flex', flexDirection: 'column', borderRight: '1px solid rgba(201,168,76,0.08)', flexShrink: 0 }}>
          {leasingData.paths.map((p, i) => (
            <button key={i} onClick={() => setActive(i)}
              style={{ flex: 1, padding: '1.5rem', textAlign: 'left', background: active === i ? '#161616' : 'transparent', borderBottom: '1px solid rgba(201,168,76,0.06)', cursor: 'pointer', borderTop: 'none', borderRight: 'none', borderLeft: active === i ? '3px solid #C9A84C' : '3px solid transparent', transition: 'all 0.25s ease' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{p.icon}</div>
              <div style={{ color: active === i ? '#fff' : 'rgba(255,255,255,0.5)', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.25rem' }}>{p.type}</div>
              <div style={{ color: '#C9A84C', fontSize: '0.7rem' }}>{p.range}</div>
            </button>
          ))}
        </div>

        {/* Detail */}
        <div key={active} className="flex flex-1 overflow-hidden" style={{ animation: 'fadeIn 0.4s ease' }}>
          <div className="flex flex-col justify-center" style={{ width: '50%', padding: '2rem clamp(2rem,4vw,4rem)', borderRight: '1px solid rgba(201,168,76,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '2.5rem' }}>{path.icon}</span>
              <div>
                <div className="font-display" style={{ fontSize: '1.8rem', fontWeight: 300, color: '#fff' }}>{path.type}</div>
                <div style={{ color: '#C9A84C', fontSize: '0.8rem' }}>{path.range}</div>
              </div>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', lineHeight: 1.8, marginBottom: '2rem', padding: '1rem', background: '#0f0f0f', borderLeft: '2px solid #C9A84C' }}>{path.best}</p>
            <ul style={{ listStyle: 'none' }}>
              {path.features.map((f, i) => (
                <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
                  <span style={{ color: '#C9A84C', flexShrink: 0, marginTop: 2 }}>✦</span>{f}
                </li>
              ))}
            </ul>
          </div>

          {/* Image */}
          <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
            <img src={path.img} alt={path.type} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(8,8,8,0.8) 0%, transparent 40%)' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
