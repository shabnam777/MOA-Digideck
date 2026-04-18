import React from 'react';
import { whyData } from '../data/deckData';

export default function SlideWhy() {
  return (
    <div style={{ width:'100%', height:'100%', display:'flex', overflow:'hidden', background:'#080808' }}>
      {/* Left panel */}
      <div style={{ width:'46%', display:'flex', flexDirection:'column', justifyContent:'center', padding:'clamp(2rem,4vw,4rem)', borderRight:'1px solid rgba(201,168,76,0.1)' }}>
        <span className="eyebrow" style={{ animation:'fadeUp 0.8s ease 0.1s both' }}>The Opportunity</span>
        <h2 style={{ fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:'clamp(2rem,4vw,3.6rem)', fontWeight:300, lineHeight:1.1, marginBottom:'1.25rem', animation:'fadeUp 0.9s ease 0.2s both' }}>
          Not just a mall.<br/><span className="gold-text">A global destination.</span>
        </h2>
        <p style={{ color:'rgba(255,255,255,0.42)', lineHeight:1.85, fontSize:'0.9rem', marginBottom:'2.5rem', animation:'fadeUp 0.9s ease 0.3s both' }}>
          {whyData.body}
        </p>
        {/* Stats 2x2 */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1px', background:'rgba(201,168,76,0.08)', border:'1px solid rgba(201,168,76,0.1)', animation:'fadeUp 0.9s ease 0.4s both' }}>
          {whyData.stats.map((s,i) => (
            <div key={i} style={{ background:'#0f0f0f', padding:'1.25rem', borderBottom: i<2 ? '1px solid rgba(201,168,76,0.08)' : 'none', borderRight: i%2===0 ? '1px solid rgba(201,168,76,0.08)' : 'none' }}>
              <div style={{ fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:'2rem', fontWeight:300 }} className="gold-text">{s.val}</div>
              <div style={{ color:'rgba(255,255,255,0.38)', fontSize:'0.68rem', letterSpacing:'0.1em', textTransform:'uppercase', marginTop:'0.2rem' }}>{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', padding:'clamp(2rem,4vw,4rem)', gap:'1.5rem' }}>
        {/* Map */}
        <div style={{ flex:1, position:'relative', overflow:'hidden', animation:'scaleIn 0.9s ease 0.3s both' }}>
          <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=900&q=85"
            alt="Regional map" style={{ width:'100%', height:'100%', objectFit:'cover', opacity:0.5 }}/>
          <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(8,8,8,0.9) 0%, transparent 55%)' }}/>
          {/* Pulse dot */}
          <div style={{ position:'absolute', top:'46%', left:'56%' }}>
            <div style={{ width:10, height:10, borderRadius:'50%', background:'#C9A84C', animation:'pulseDot 2s ease infinite' }}/>
          </div>
          <div style={{ position:'absolute', bottom:'1.25rem', left:'1.25rem' }}>
            <div style={{ fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:'2.8rem', fontWeight:300 }} className="gold-text">17M</div>
            <div style={{ color:'rgba(255,255,255,0.45)', fontSize:'0.72rem', letterSpacing:'0.08em' }}>People within a 1-day drive</div>
          </div>
        </div>

        {/* Demographics bars */}
        <div style={{ animation:'fadeUp 0.9s ease 0.5s both' }}>
          <p style={{ color:'rgba(255,255,255,0.22)', fontSize:'0.58rem', letterSpacing:'0.3em', textTransform:'uppercase', marginBottom:'1rem' }}>Visitor Demographics</p>
          <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
            {whyData.demo.map((d,i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:'0.875rem' }}>
                <span style={{ color:'rgba(255,255,255,0.45)', fontSize:'0.78rem', width:'150px', flexShrink:0 }}>{d.lbl}</span>
                <div style={{ flex:1, height:5, background:'rgba(255,255,255,0.06)', borderRadius:2, overflow:'hidden' }}>
                  <div style={{ height:'100%', width:`${d.pct}%`, background:d.color, borderRadius:2, transition:'width 1.5s cubic-bezier(0.16,1,0.3,1)' }}/>
                </div>
                <span style={{ color:d.color, fontSize:'0.8rem', fontWeight:600, width:'32px', textAlign:'right' }}>{d.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
