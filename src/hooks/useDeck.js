import { useState, useEffect, useCallback } from 'react';
import { slides } from '../data/deckData';

export default function useDeck() {
  const [current, setCurrent]     = useState(0);
  const [direction, setDirection] = useState(1);
  const total = slides.length;

  const goTo = useCallback((idx) => {
    if (idx < 0 || idx >= total) return;
    setDirection(idx >= current ? 1 : -1);
    setCurrent(idx);
  }, [current, total]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  // Keyboard
  useEffect(() => {
    const fn = (e) => {
      if (['ArrowRight','ArrowDown',' '].includes(e.key)) { e.preventDefault(); next(); }
      if (['ArrowLeft','ArrowUp'].includes(e.key))        { e.preventDefault(); prev(); }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [next, prev]);

  // Touch / swipe
  useEffect(() => {
    let sx = 0;
    const ts = (e) => { sx = e.touches[0].clientX; };
    const te = (e) => {
      const diff = sx - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 60) diff > 0 ? next() : prev();
    };
    window.addEventListener('touchstart', ts, { passive: true });
    window.addEventListener('touchend',   te, { passive: true });
    return () => { window.removeEventListener('touchstart', ts); window.removeEventListener('touchend', te); };
  }, [next, prev]);

  return { current, total, direction, goTo, next, prev, slides };
}
