import React, { useState } from 'react';
import { contactData } from '../data/deckData';

export default function SlideContact() {
  const [form, setForm] = useState({ name: '', company: '', email: '', interest: 'retail', message: '' });
  const [done, setDone] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const inputStyle = {
    width: '100%', background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.08)',
    color: '#fff', padding: '0.75rem 1rem', fontSize: '0.875rem', outline: 'none',
    transition: 'border-color 0.25s ease', fontFamily: 'Inter, sans-serif',
  };

  return (
    <div className="w-full h-full flex overflow-hidden" style={{ background: '#030303' }}>
      {/* Left */}
      <div className="flex flex-col justify-center" style={{ width: '42%', padding: 'clamp(2rem,5vw,5rem)', borderRight: '1px solid rgba(201,168,76,0.1)' }}>
        <span className="eyebrow" style={{ animation: 'fadeUp 0.8s ease 0.1s both' }}>Partner With Us</span>
        <h2 className="font-display" style={{ fontSize: 'clamp(2rem,4vw,3.6rem)', fontWeight: 300, lineHeight: 1.1, marginBottom: '1.25rem', animation: 'fadeUp 0.9s ease 0.2s both' }}>
          Let's Build<br /><span className="gold-text">Something Together.</span>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', lineHeight: 1.8, fontSize: '0.875rem', marginBottom: '2.5rem', animation: 'fadeUp 0.9s ease 0.3s both' }}>
          Whether you're ready to sign a lease, book a venue, or explore a sponsorship — our team responds within 24 hours.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, animation: 'fadeUp 0.9s ease 0.4s both' }}>
          {contactData.depts.map((d, i) => (
            <div key={i} style={{ display: 'flex', gap: '1.25rem', padding: '1.25rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ width: 2, alignSelf: 'stretch', background: 'linear-gradient(to bottom, #C9A84C, #866D2C)', flexShrink: 0 }} />
              <div>
                <div style={{ color: '#C9A84C', fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.3rem' }}>{d.dept}</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>{d.email}</div>
                <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' }}>{d.phone}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right form */}
      <div className="flex flex-col justify-center" style={{ flex: 1, padding: 'clamp(2rem,5vw,5rem)' }}>
        {done ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', border: '1px solid #C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <span style={{ color: '#C9A84C', fontSize: '1.5rem' }}>✦</span>
            </div>
            <h3 className="font-display" style={{ fontSize: '2.5rem', fontWeight: 300, color: '#fff', marginBottom: '1rem' }}>Thank You</h3>
            <p style={{ color: 'rgba(255,255,255,0.4)', lineHeight: 1.8 }}>Our team will reach out within 24 hours to discuss your opportunity at Mall of America.</p>
          </div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); setDone(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[['name', 'Name *', 'Full name'], ['company', 'Company *', 'Brand or company']].map(([k, l, ph]) => (
                <div key={k}>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.25)', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>{l}</label>
                  <input required value={form[k]} onChange={e => set(k, e.target.value)} placeholder={ph} style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.6)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
                </div>
              ))}
            </div>
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.25)', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Email *</label>
              <input required type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@company.com" style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.6)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
            </div>
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.25)', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>I'm Interested In</label>
              <select value={form.interest} onChange={e => set('interest', e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="retail">Retail Leasing</option>
                <option value="popup">Pop-up / Short-term Space</option>
                <option value="events">Events & Venue Booking</option>
                <option value="sponsorship">Sponsorship & Partnerships</option>
                <option value="other">Other Inquiry</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', color: 'rgba(255,255,255,0.25)', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Message</label>
              <textarea rows={3} value={form.message} onChange={e => set('message', e.target.value)} placeholder="Tell us about your opportunity..." style={{ ...inputStyle, resize: 'none' }}
                onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.6)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'} />
            </div>
            <button type="submit" className="btn-gold" style={{ justifyContent: 'center', padding: '1rem' }}>
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
