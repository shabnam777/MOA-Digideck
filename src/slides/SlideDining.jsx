import React from 'react';
import { diningData } from '../data/deckData';

export default function SlideDining() {
  return (
    <div className="w-full h-full flex overflow-hidden" style={{ background: '#030303' }}>
      {/* Left */}
      <div className="flex flex-col justify-center" style={{ width: '46%', padding: 'clamp(2rem,5vw,5rem)', borderRight: '1px solid rgba(201,168,76,0.1)' }}>
        <span className="eyebrow" style={{ animation: 'fadeUp 0.8s ease 0.1s both' }}>Dining & Lifestyle</span>
        <h2 className="font-display" style={{ fontSize: 'clamp(2rem,4vw,3.6rem)', fontWeight: 300, lineHeight: 1.1, marginBottom: '1.25rem', animation: 'fadeUp 0.9s ease 0.2s both' }}>
          50+ Restaurants.<br /><span className="gold-text">One Block.</span>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.45)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '2.5rem', animation: 'fadeUp 0.9s ease 0.3s both' }}>{diningData.body}</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', animation: 'fadeUp 0.9s ease 0.4s both' }}>
          {diningData.features.map((f, i) => (
            <div key={i} style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.5rem', flexShrink: 0, marginTop: 2 }}>{f.icon}</span>
              <div>
                <div style={{ color: '#fff', fontWeight: 500, fontSize: '0.875rem', marginBottom: '0.2rem' }}>{f.title}</div>
                <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem', lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right gallery */}
      <div style={{ flex: 1, display: 'grid', gridTemplateRows: '60% 40%', gap: 4, padding: 4, animation: 'slideInRight 0.9s ease 0.3s both' }}>
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img src={diningData.imgs[0].src} alt={diningData.imgs[0].lbl}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(3,3,3,0.6) 0%, transparent 50%)' }} />
          <span style={{ position: 'absolute', bottom: '0.75rem', left: '0.75rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{diningData.imgs[0].lbl}</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          {diningData.imgs.slice(1).map((img, i) => (
            <div key={i} style={{ position: 'relative', overflow: 'hidden' }}>
              <img src={img.src} alt={img.lbl}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(3,3,3,0.6) 0%, transparent 50%)' }} />
              <span style={{ position: 'absolute', bottom: '0.5rem', left: '0.6rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>{img.lbl}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
