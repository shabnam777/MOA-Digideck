import React from 'react';
import { sponsorData } from '../data/deckData';

export default function SlideSponsorship() {
  return (
    <div className="w-full h-full flex flex-col overflow-hidden" style={{ background: '#030303' }}>
      <div style={{ padding: '1.5rem clamp(2rem,5vw,5rem) 0', flexShrink: 0 }}>
        <span className="eyebrow">Sponsorship & Brand Partnerships</span>
        <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem,3.5vw,3.2rem)', fontWeight: 300 }}>
          Align Your Brand <span className="gold-text">With America.</span>
        </h2>
        <div style={{ height: 1, background: 'rgba(201,168,76,0.1)', marginTop: '1.25rem' }} />
      </div>

      <div className="flex flex-1 overflow-hidden" style={{ padding: '1.5rem clamp(2rem,5vw,5rem)' }}>
        {/* Audience strip */}
        <div style={{ width: '200px', display: 'flex', flexDirection: 'column', gap: '1px', background: 'rgba(201,168,76,0.06)', flexShrink: 0, marginRight: '2rem', alignSelf: 'stretch', border: '1px solid rgba(201,168,76,0.1)' }}>
          {sponsorData.audience.map((a, i) => (
            <div key={i} style={{ flex: 1, background: '#0a0a0a', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0.75rem' }}>
              <div className="font-display gold-text" style={{ fontSize: '1.4rem', fontWeight: 300 }}>{a.val}</div>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'center' }}>{a.lbl}</div>
            </div>
          ))}
        </div>

        {/* Tier cards */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', alignSelf: 'stretch' }}>
          {sponsorData.tiers.map((tier, i) => (
            <div key={i} style={{ padding: '1.75rem', border: `1px solid ${tier.color}25`, background: `linear-gradient(160deg,${tier.color}08 0%,transparent 50%)`, display: 'flex', flexDirection: 'column', transition: 'transform 0.3s ease, border-color 0.3s ease', cursor: 'default' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = `${tier.color}50`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = `${tier.color}25`; }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div className="font-display" style={{ fontSize: '1.1rem', fontWeight: 400, color: '#fff' }}>{tier.name}</div>
                <span style={{ padding: '0.2rem 0.5rem', background: i === 0 ? '#C9A84C' : 'rgba(255,255,255,0.08)', color: i === 0 ? '#000' : 'rgba(255,255,255,0.5)', fontSize: '0.55rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>{tier.badge}</span>
              </div>
              <div className="font-display" style={{ fontSize: '1.8rem', fontWeight: 300, color: tier.color, marginBottom: '1.25rem' }}>{tier.price}</div>
              <ul style={{ listStyle: 'none', flex: 1 }}>
                {tier.perks.map((p, j) => (
                  <li key={j} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.6rem' }}>
                    <span style={{ color: tier.color, flexShrink: 0, fontSize: '0.6rem', marginTop: 3 }}>✦</span>{p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
