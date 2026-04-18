import React, { useState, useRef, useEffect } from 'react';
import { eventsData } from '../data/deckData';

const EVENT_VIDEOS = [
  'https://videos.pexels.com/video-files/2022396/2022396-uhd_2560_1440_30fps.mp4',
  'https://videos.pexels.com/video-files/3252078/3252078-uhd_2560_1440_25fps.mp4',
];

export default function SlideEvents() {
  const [active, setActive] = useState(0);
  const [videoMode, setVideoMode] = useState(false);
  const [vidLoaded, setVidLoaded] = useState(false);
  const videoRef = useRef(null);
  const ev = eventsData.types[active];

  useEffect(() => {
    if (videoMode && videoRef.current) {
      setVidLoaded(false);
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [videoMode, active]);

  return (
    <div style={{ width:'100%', height:'100%', display:'flex', flexDirection:'column', overflow:'hidden', background:'#080808' }}>

      {/* Header */}
      <div style={{ padding:'1.25rem clamp(2rem,4vw,4rem) 0', flexShrink:0 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div>
            <span className="eyebrow">Events & Venue Platform</span>
            <h2 style={{ fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:'clamp(1.8rem,3.5vw,3rem)', fontWeight:300 }}>
              A Stage for <span className="gold-text">Unforgettable Moments.</span>
            </h2>
          </div>
          {/* View toggle */}
          <div style={{ display:'flex', gap:0, border:'1px solid rgba(201,168,76,0.2)', flexShrink:0 }}>
            {['Details','Video'].map((lbl,i) => (
              <button key={lbl} onClick={() => setVideoMode(i===1)} style={{
                padding:'0.5rem 1rem', fontSize:'0.62rem', letterSpacing:'0.18em',
                textTransform:'uppercase', fontWeight:500, cursor:'pointer', border:'none',
                background: (videoMode ? i===1 : i===0) ? 'linear-gradient(105deg,#866D2C,#C9A84C,#F5D98A,#C9A84C,#866D2C)' : 'transparent',
                color: (videoMode ? i===1 : i===0) ? '#030303' : 'rgba(255,255,255,0.4)',
                transition:'all 0.25s ease',
              }}>{lbl}</button>
            ))}
          </div>
        </div>
        <div style={{ height:1, background:'rgba(201,168,76,0.1)', marginTop:'1rem' }}/>
      </div>

      {/* Event type tabs */}
      <div style={{ display:'flex', gap:0, borderBottom:'1px solid rgba(255,255,255,0.04)', flexShrink:0, paddingLeft:'clamp(2rem,4vw,4rem)' }}>
        {eventsData.types.map((e,i) => (
          <button key={e.title} onClick={() => { setActive(i); setVidLoaded(false); }} style={{
            padding:'0.75rem 1.25rem', fontSize:'0.6rem', letterSpacing:'0.15em',
            textTransform:'uppercase', cursor:'pointer', border:'none',
            background:'transparent', display:'flex', alignItems:'center', gap:'0.4rem',
            color: active===i ? '#C9A84C' : 'rgba(255,255,255,0.35)',
            borderBottom: active===i ? '2px solid #C9A84C' : '2px solid transparent',
            transition:'all 0.25s ease',
          }}>
            <span>{e.icon}</span>
            <span className="hidden md:inline">{e.title.split('&')[0].trim()}</span>
          </button>
        ))}
      </div>

      {/* Content area */}
      <div style={{ flex:1, overflow:'hidden', position:'relative' }}>
        {videoMode ? (
          /* ── VIDEO MODE — video is PRIMARY storytelling ── */
          <div style={{ position:'absolute', inset:0, background:'#000' }}>
            <video ref={videoRef} autoPlay muted loop playsInline
              onCanPlayThrough={() => setVidLoaded(true)}
              style={{ width:'100%', height:'100%', objectFit:'cover', opacity: vidLoaded ? 0.85 : 0, transition:'opacity 1s ease' }}>
              <source src={EVENT_VIDEOS[active % EVENT_VIDEOS.length]} type="video/mp4"/>
            </video>
            {/* Fallback image */}
            {!vidLoaded && (
              <img src={ev.img} alt={ev.title} style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', opacity:0.7 }}/>
            )}
            <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(3,3,3,0.92) 0%, rgba(3,3,3,0.2) 60%)' }}/>
            <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right, rgba(3,3,3,0.7) 0%, transparent 50%)' }}/>
            {/* Overlay text */}
            <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'clamp(2rem,4vw,4rem)', display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:'1rem' }}>
              <div>
                <div style={{ display:'inline-block', padding:'0.25rem 0.75rem', background:'#C9A84C', color:'#000', fontSize:'0.58rem', fontWeight:700, letterSpacing:'0.2em', textTransform:'uppercase', marginBottom:'0.75rem' }}>
                  {ev.icon} {ev.title}
                </div>
                <p style={{ color:'rgba(255,255,255,0.7)', maxWidth:'36rem', lineHeight:1.7, fontSize:'0.95rem' }}>{ev.desc}</p>
              </div>
              <div style={{ display:'flex', gap:'1rem', flexWrap:'wrap' }}>
                {eventsData.stats.map((s,i) => (
                  <div key={i} style={{ textAlign:'center', background:'rgba(0,0,0,0.6)', backdropFilter:'blur(8px)', padding:'0.875rem 1.25rem', border:'1px solid rgba(201,168,76,0.2)' }}>
                    <div style={{ fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:'1.6rem', fontWeight:300 }} className="gold-text">{s.val}</div>
                    <div style={{ color:'rgba(255,255,255,0.35)', fontSize:'0.58rem', letterSpacing:'0.15em', textTransform:'uppercase' }}>{s.lbl}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* ── DETAIL MODE ── */
          <div key={active} style={{ display:'flex', height:'100%', animation:'fadeIn 0.4s ease' }}>
            {/* Left info */}
            <div style={{ width:'45%', padding:'1.5rem clamp(2rem,4vw,4rem)', borderRight:'1px solid rgba(201,168,76,0.08)', display:'flex', flexDirection:'column', justifyContent:'center' }}>
              <div style={{ fontSize:'2.5rem', marginBottom:'0.75rem' }}>{ev.icon}</div>
              <h3 style={{ fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:'clamp(1.5rem,2.5vw,2.2rem)', fontWeight:300, color:'#fff', marginBottom:'1rem' }}>{ev.title}</h3>
              <p style={{ color:'rgba(255,255,255,0.45)', lineHeight:1.8, fontSize:'0.875rem', marginBottom:'1.25rem' }}>{ev.desc}</p>
              <div style={{ display:'flex', alignItems:'center', gap:'1rem', padding:'0.875rem 0', borderTop:'1px solid rgba(255,255,255,0.06)', borderBottom:'1px solid rgba(255,255,255,0.06)', marginBottom:'1.5rem' }}>
                <span style={{ color:'#C9A84C', fontSize:'0.6rem', letterSpacing:'0.2em', textTransform:'uppercase' }}>Capacity</span>
                <span style={{ color:'rgba(255,255,255,0.65)', fontSize:'0.875rem' }}>{ev.cap}</span>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.6rem' }}>
                {eventsData.stats.map((s,i) => (
                  <div key={i} style={{ background:'#0f0f0f', padding:'0.875rem', textAlign:'center', border:'1px solid rgba(201,168,76,0.08)' }}>
                    <div style={{ fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:'1.4rem', fontWeight:300 }} className="gold-text">{s.val}</div>
                    <div style={{ color:'rgba(255,255,255,0.3)', fontSize:'0.58rem', letterSpacing:'0.12em', textTransform:'uppercase' }}>{s.lbl}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Right image */}
            <div style={{ flex:1, position:'relative', overflow:'hidden' }}>
              <img src={ev.img} alt={ev.title} style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right, rgba(8,8,8,0.65) 0%, transparent 35%)' }}/>
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(8,8,8,0.6) 0%, transparent 40%)' }}/>
              {/* Video play hint */}
              <button onClick={() => setVideoMode(true)}
                style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:60, height:60, borderRadius:'50%', border:'2px solid rgba(201,168,76,0.6)', background:'rgba(0,0,0,0.5)', backdropFilter:'blur(8px)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', transition:'all 0.3s ease' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='#C9A84C'; e.currentTarget.style.background='rgba(201,168,76,0.15)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(201,168,76,0.6)'; e.currentTarget.style.background='rgba(0,0,0,0.5)'; }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 3.5l12 6.5-12 6.5V3.5z" fill="#C9A84C"/>
                </svg>
              </button>
              <div style={{ position:'absolute', bottom:'1rem', right:'1rem', color:'rgba(255,255,255,0.4)', fontSize:'0.58rem', letterSpacing:'0.15em', textTransform:'uppercase' }}>
                Watch Video
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
