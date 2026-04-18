import React, { useEffect, useRef, useState, useCallback } from 'react';
import { stats } from '../data/deckData';
import vid1 from '../assets/videos/vid1.mp4';
import vid2 from '../assets/videos/vid2.mp4';
import vid3 from '../assets/videos/vid3.mp4';
import vid4 from '../assets/videos/vid4.mp4';
import vid5 from '../assets/videos/vid5.mp4';

const VIDEOS = [vid1, vid2, vid3, vid4, vid5];


export default function SlideIntro({ onNext }) {


  const videoRef = useRef(null);
  const [vidIdx,   setVidIdx]   = useState(0);
  const [loaded,   setLoaded]   = useState(false);
  const [playing,  setPlaying]  = useState(true);
  const [muted,    setMuted]    = useState(true);
  const [entered,  setEntered]  = useState(false);

  useEffect(() => { setTimeout(() => setEntered(true), 200); }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    setLoaded(false);
    v.load();
    v.play().catch(() => {});
    setPlaying(true);
  }, [vidIdx]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.paused ? v.play() : v.pause();
    setPlaying(p => !p);
  }, []);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  }, []);

  const t = (delay) => ({
    opacity: entered ? 1 : 0,
    transform: entered ? 'translateY(0)' : 'translateY(28px)',
    transition: `opacity 1s ease ${delay}ms, transform 1s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
  });

  return (
    <div style={{ position:'relative', width:'100%', height:'100%', overflow:'hidden', display:'flex', flexDirection:'column' }}>
       
      {/* ── VIDEO BACKGROUND ── */}
      <div style={{ position:'absolute', inset:0, zIndex:0 }}>
        {/* Static fallback */}
        {/* <div style={{
          position:'absolute', inset:0,
          backgroundImage:"url('https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1920&q=80')",
          backgroundSize:'cover', backgroundPosition:'center',
        }}/> */}
        {/* Video */}
        <video
          ref={videoRef} autoPlay muted loop playsInline
          onCanPlayThrough={() => setLoaded(true)}
          style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', opacity: loaded ? 0.78 : 0, transition:'opacity 1.5s ease' }}
        >
          <source src={VIDEOS[vidIdx]} type="video/mp4"/>
        </video>
        {/* Gradient overlays */}
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg, rgba(3,3,3,0.92) 0%, rgba(3,3,3,0.55) 50%, rgba(3,3,3,0.25) 100%)' }}/>
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(3,3,3,0.98) 0%, transparent 55%)' }}/>
      </div>

      {/* ── CONTENT ── */}
      <div style={{ position:'relative', zIndex:10, flex:1, display:'flex', flexDirection:'column', justifyContent:'space-between', padding:'clamp(2rem,5vw,5rem)' }}>

        {/* Top */}
        <div style={t(150)}>
          <div style={{ display:'flex', alignItems:'center', gap:'1rem', marginBottom:'2rem' }}>
            <div style={{ width:40, height:1, background:'#C9A84C' }}/>
            <span className="eyebrow" style={{ margin:0 }}>Bloomington, Minnesota · Est. 1992</span>
          </div>
          <h1 style={{
            fontFamily:'"Cormorant Garamond",Georgia,serif',
            fontSize:'clamp(3.5rem,9vw,9rem)',
            fontWeight:300, lineHeight:1.0, letterSpacing:'-0.02em',
            ...t(250),
          }}>
            America's<br/>
            <span className="gold-text">Greatest</span><br/>
            <span style={{ color:'rgba(255,255,255,0.88)' }}>Mall.</span>
          </h1>
        </div>

        {/* Bottom */}
        <div>
          {/* Stats bar */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1px', border:'1px solid rgba(201,168,76,0.18)', marginBottom:'2.5rem', ...t(450) }}>
            {stats.map((s,i) => (
              <div key={i} style={{
                background:'rgba(3,3,3,0.75)', backdropFilter:'blur(12px)',
                padding:'1.25rem 1rem', textAlign:'center',
                borderRight: i<3 ? '1px solid rgba(201,168,76,0.1)' : 'none',
              }}>
                <div style={{ fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:'clamp(1.4rem,2.5vw,2.4rem)', fontWeight:300 }} className="gold-text">{s.value}</div>
                <div style={{ color:'rgba(255,255,255,0.32)', fontSize:'0.58rem', letterSpacing:'0.22em', textTransform:'uppercase', marginTop:'0.3rem' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ display:'flex', flexWrap:'wrap', gap:'1rem', alignItems:'center', ...t(600) }}>
            <button className="btn-gold" onClick={onNext}>
              Explore The Deck
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="btn-outline" style={{ color:'rgba(255,255,255,0.5)', borderColor:'rgba(255,255,255,0.2)', fontSize:'0.62rem' }}>
              ← → Arrow Keys or Swipe
            </button>
          </div>
        </div>
      </div>

      {/* ── VIDEO CONTROLS (bottom-left) ── */}
      <div style={{
        position:'absolute', bottom:'1.25rem', right:'1.5rem', zIndex:20,
        display:'flex', alignItems:'center', gap:'8px',
        opacity: entered ? 1 : 0, transition:'opacity 1.2s ease 0.8s',
      }}>
        {/* Play / Pause */}
        <VidBtn onClick={togglePlay} title={playing ? 'Pause' : 'Play'}>
          {playing
            ? <><rect x="2" y="1.5" width="4" height="11" rx="1" fill="currentColor"/><rect x="8" y="1.5" width="4" height="11" rx="1" fill="currentColor"/></>
            : <path d="M2 1.5l11 6-11 6V1.5z" fill="currentColor"/>
          }
        </VidBtn>
        {/* Mute */}
        <VidBtn onClick={toggleMute} title={muted ? 'Unmute' : 'Mute'}>
          {muted
            ? <><path d="M1 5.5h3l4 3.5V2L4 5.5H1v4z" fill="currentColor"/><path d="M13 5l-3 3m0-3l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></>
            : <><path d="M1 5.5h3l4 3.5V2L4 5.5H1v4z" fill="currentColor"/><path d="M10 4.5a4 4 0 010 7M12.5 2.5a7 7 0 010 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></>
          }
        </VidBtn>
        {/* Scene dots */}
        <div style={{ display:'flex', gap:'5px', marginLeft:'4px' }}>
          {VIDEOS.map((_,i) => (
            <button key={i} onClick={() => setVidIdx(i)} style={{
              width: vidIdx===i ? 20 : 6, height:6, borderRadius:3,
              border:'none', cursor:'pointer', padding:0, flexShrink:0,
              background: vidIdx===i ? 'linear-gradient(90deg,#866D2C,#F5D98A)' : 'rgba(255,255,255,0.25)',
              transition:'all 0.4s ease',
            }}/>
          ))}
        </div>
        <span style={{ color:'rgba(255,255,255,0.2)', fontSize:'0.58rem', letterSpacing:'0.2em', textTransform:'uppercase' }}>Live View</span>
      </div>
    </div>
  );
}

function VidBtn({ onClick, title, children }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick} title={title}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        width:36, height:36, borderRadius:'50%',
        border: hov ? '1px solid #C9A84C' : '1px solid rgba(255,255,255,0.2)',
        background: hov ? 'rgba(201,168,76,0.1)' : 'rgba(0,0,0,0.45)',
        backdropFilter:'blur(8px)',
        display:'flex', alignItems:'center', justifyContent:'center',
        cursor:'pointer', color: hov ? '#C9A84C' : 'rgba(255,255,255,0.65)',
        transition:'all 0.25s ease',
      }}>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">{children}</svg>
    </button>
  );
}
