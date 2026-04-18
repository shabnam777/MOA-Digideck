import React, { useState } from 'react';
import useDeck from '../hooks/useDeck';

import SlideIntro         from '../slides/SlideIntro';
import SlideVideos        from '../slides/SlideVideos';
import SlideWhy           from '../slides/SlideWhy';
import SlideRetail        from '../slides/SlideRetail';
import SlideEntertainment from '../slides/SlideEntertainment';
import SlideDining        from '../slides/SlideDining';
import SlideEvents        from '../slides/SlideEvents';
import SlideSponsorship   from '../slides/SlideSponsorship';
import SlideLeasing       from '../slides/SlideLeasing';
import SlideContact       from '../slides/SlideContact';


const SLIDES = [
  SlideIntro,SlideVideos, SlideWhy, SlideRetail, SlideEntertainment,
  SlideDining, SlideEvents, SlideSponsorship, SlideLeasing, SlideContact,
];

function NavArrow({ direction, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        position:'absolute', top:'50%', transform:'translateY(-50%)', zIndex:30,
        [direction === 'prev' ? 'left' : 'right']: '1.25rem',
        width:48, height:48, borderRadius:'50%',
        border: hov ? '1px solid #C9A84C' : '1px solid rgba(255,255,255,0.18)',
        background: hov ? 'rgba(201,168,76,0.12)' : 'rgba(0,0,0,0.55)',
        backdropFilter:'blur(10px)',
        display:'flex', alignItems:'center', justifyContent:'center',
        cursor:'pointer', color: hov ? '#C9A84C' : 'rgba(255,255,255,0.6)',
        transition:'all 0.25s ease',
      }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        {direction === 'prev'
          ? <path d="M12 5L7 10l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          : <path d="M8 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        }
      </svg>
    </button>
  );
}

export default function DeckShell() {
  const { current, total, direction, goTo, next, prev, slides } = useDeck();
  const [animKey, setAnimKey] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (idx) => { setAnimKey(k => k+1); goTo(idx); setMenuOpen(false); };
  const goNext   = ()    => { setAnimKey(k => k+1); next(); };
  const goPrev   = ()    => { setAnimKey(k => k+1); prev(); };

  const SlideComponent = SLIDES[current];
  const animClass = direction >= 0 ? 'slide-enter-right' : 'slide-enter-left';

  return (
    <div style={{ width:'100vw', height:'100vh', display:'flex', flexDirection:'column', background:'#030303', overflow:'hidden' }}>

      {/* ── TOP NAV ── */}
      <header style={{
        height:54, flexShrink:0, display:'flex', alignItems:'center',
        justifyContent:'space-between', padding:'0 1.5rem',
        background:'rgba(3,3,3,0.96)', backdropFilter:'blur(16px)',
        borderBottom:'1px solid rgba(201,168,76,0.14)', zIndex:50, position:'relative',
      }}>
        {/* Logo */}
        <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
          <span style={{
            fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:'1.5rem',
            fontWeight:700, letterSpacing:'0.15em',
            background:'linear-gradient(120deg,#866D2C,#C9A84C,#F5D98A,#C9A84C,#866D2C)',
            WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
            backgroundClip:'text', backgroundSize:'200% auto',
            animation:'goldShine 5s linear infinite',
          }}>MOA</span>
          <div style={{ width:1, height:20, background:'rgba(201,168,76,0.25)' }}/>
          <span style={{ color:'rgba(255,255,255,0.22)', fontSize:'0.58rem', letterSpacing:'0.25em', textTransform:'uppercase' }}>
            Mall of America
          </span>
        </div>

        {/* Desktop section tabs */}
        <nav style={{ display:'flex', height:'100%', gap:0 }} className="hidden lg:flex">
          {slides.map((s, i) => (
            <button key={s.id} onClick={() => navigate(i)} style={{
              padding:'0 1rem', fontSize:'0.58rem', letterSpacing:'0.2em',
              textTransform:'uppercase', fontWeight: current===i ? 600 : 400,
              color: current===i ? '#C9A84C' : 'rgba(255,255,255,0.32)',
              background:'transparent', border:'none', cursor:'pointer',
              borderBottom: current===i ? '2px solid #C9A84C' : '2px solid transparent',
              transition:'all 0.25s ease', height:'100%',
            }}>{s.label}</button>
          ))}
        </nav>

        {/* Right controls */}
        <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}>
          <span style={{ color:'rgba(255,255,255,0.22)', fontSize:'0.62rem', letterSpacing:'0.1em', fontVariantNumeric:'tabular-nums' }}>
            {String(current+1).padStart(2,'0')} / {String(total).padStart(2,'0')}
          </span>
          {current < total-1 && (
            <button onClick={() => navigate(total-1)} className="btn-gold hidden md:flex" style={{ padding:'0.4rem 1.2rem', fontSize:'0.58rem' }}>
              Partner With Us
            </button>
          )}
          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            style={{ background:'transparent', border:'none', cursor:'pointer', padding:'4px', display:'flex', flexDirection:'column', gap:'5px' }}
            className="lg:hidden">
            {[0,1,2].map(i => (
              <span key={i} style={{
                display:'block', width:22, height:1, background:'rgba(255,255,255,0.7)',
                transition:'all 0.3s ease',
                transform: menuOpen ? (i===0 ? 'rotate(45deg) translate(4px,4px)' : i===2 ? 'rotate(-45deg) translate(4px,-4px)' : 'none') : 'none',
                opacity: menuOpen && i===1 ? 0 : 1,
              }}/>
            ))}
          </button>
        </div>
      </header>

      {/* ── GOLD PROGRESS BAR ── */}
      <div style={{ height:3, flexShrink:0, background:'rgba(255,255,255,0.04)' }}>
        <div style={{
          height:'100%',
          width:`${((current+1)/total)*100}%`,
          background:'linear-gradient(90deg,#866D2C,#C9A84C,#F5D98A)',
          transition:'width 0.5s cubic-bezier(0.16,1,0.3,1)',
        }}/>
      </div>

      {/* ── SLIDE AREA ── */}
      <div style={{ flex:1, position:'relative', overflow:'hidden' }}>

        {/* Animated Slide */}
        <div key={animKey} className={animClass} style={{ position:'absolute', inset:0 }}>
          <SlideComponent onNext={goNext} onPrev={goPrev} onNavigate={navigate} />
        </div>

        {/* Prev Arrow */}
        {current > 0 && <NavArrow direction="prev" onClick={goPrev} />}

        {/* Next Arrow */}
        {current < total-1 && <NavArrow direction="next" onClick={goNext} />}

        {/* ── BOTTOM DOTS ── */}
        <div style={{
          position:'absolute', bottom:'1.1rem', left:'50%', transform:'translateX(-50%)',
          zIndex:30, display:'flex', gap:'7px', alignItems:'center',
        }}>
          {slides.map((_,i) => (
            <button key={i} onClick={() => navigate(i)} style={{
              width: current===i ? 22 : 6, height:6, borderRadius:3,
              border:'none', cursor:'pointer', padding:0,
              transition:'all 0.4s cubic-bezier(0.16,1,0.3,1)',
              background: current===i
                ? 'linear-gradient(90deg,#866D2C,#F5D98A)'
                : 'rgba(255,255,255,0.22)',
            }}/>
          ))}
        </div>

        {/* ── KEYBOARD HINT (only on first slide) ── */}
        {current === 0 && (
          <div style={{
            position:'absolute', bottom:'1rem', right:'1.5rem', zIndex:30,
            display:'flex', alignItems:'center', gap:'6px',
            color:'rgba(255,255,255,0.2)', fontSize:'0.58rem', letterSpacing:'0.15em', textTransform:'uppercase',
          }}>
            <kbd style={{ padding:'2px 6px', border:'1px solid rgba(255,255,255,0.15)', borderRadius:3, fontSize:'0.65rem' }}>←</kbd>
            <kbd style={{ padding:'2px 6px', border:'1px solid rgba(255,255,255,0.15)', borderRadius:3, fontSize:'0.65rem' }}>→</kbd>
            <span>Navigate</span>
          </div>
        )}

        {/* ── MOBILE MENU ── */}
        <div style={{
          position:'absolute', inset:0, zIndex:40,
          background:'rgba(3,3,3,0.97)', backdropFilter:'blur(20px)',
          display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1.75rem',
          opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'auto' : 'none',
          transition:'opacity 0.35s ease',
        }}>
          {slides.map((s,i) => (
            <button key={s.id} onClick={() => navigate(i)} style={{
              fontFamily:'"Cormorant Garamond",Georgia,serif', fontSize:'2.2rem', fontWeight:300,
              color: current===i ? '#C9A84C' : 'rgba(255,255,255,0.55)',
              background:'transparent', border:'none', cursor:'pointer', transition:'color 0.2s ease',
            }}>{s.label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
