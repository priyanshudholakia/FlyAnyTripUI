/*
 * Flyanytrip — LandingCategories
 * Solid red bar with category icons + overlapping white stats card.
 */

import React from 'react';
import { motion } from 'framer-motion';

/* SVG icons for each category as simple inline SVGs */
const CATEGORIES = [
  {
    label: 'Beaches',
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 8A5.5 5.5 0 0 0 7 8c0 5 5 9 5 9s5-4 5.5-9z"/><circle cx="12" cy="8" r="1.5"/>
        <path d="M3 20h18"/><path d="M8 20l-2-4"/><path d="M16 20l2-4"/>
      </svg>
    ),
  },
  {
    label: 'Deserts',
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 20c3-4 6-6 9-4s6 0 9-4"/><path d="M3 20h18"/><path d="M12 4v4"/><path d="M8 6l4-2 4 2"/>
      </svg>
    ),
  },
  {
    label: 'Mountains',
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m8 3 4 8 5-5 5 15H2L8 3z"/>
      </svg>
    ),
  },
  {
    label: 'Iconic Cities',
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/>
        <path d="M9 21v-4h6v4"/><path d="M9 9h1"/><path d="M14 9h1"/>
        <path d="M9 13h1"/><path d="M14 13h1"/>
      </svg>
    ),
  },
  {
    label: 'Houseboats',
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 18h20"/><path d="M2 14l5-5h10l5 5"/><path d="M8 14V9"/><path d="M16 14V9"/>
        <path d="M12 9V5"/><rect x="9" y="14" width="6" height="4"/>
      </svg>
    ),
  },
  {
    label: 'Countryside',
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <path d="M9 22V12h6v10"/><circle cx="12" cy="7" r="1"/>
      </svg>
    ),
  },
  {
    label: 'Camping',
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 17 9-14 9 14H3z"/><path d="M12 3v14"/><path d="M3 17h18"/>
      </svg>
    ),
  },
  {
    label: 'Castles',
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 22V10h16v12"/><path d="M2 10l10-8 10 8"/>
        <path d="M4 10V4h4v4"/><path d="M16 10V4h4v4"/>
        <path d="M10 22v-6h4v6"/>
      </svg>
    ),
  },
  {
    label: 'Skiing',
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="17" cy="4" r="1.5"/><path d="m3 20 8-8 2 2 4-8 6 6"/>
        <path d="m17 14-4-4"/><path d="m3 20 4-2"/>
      </svg>
    ),
  },
  {
    label: 'Tropical',
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22V12"/><path d="M12 12C8 9 6 6 7 3c3-1 6 1 7 4"/><path d="M12 12c4-3 8-2 9 0-1 3-5 5-9 2"/>
        <path d="M7 22h10"/>
      </svg>
    ),
  },
];

const STATS = [
  { value: '1+', label: 'Years of Trusted Travel Experience' },
  { value: '1000+', label: 'Happy Travelers Booked' },
  { value: '80+', label: 'Destinations Across the Globe' },
];

const LandingCategories = () => (
  <section id="categories" style={{ position: 'relative', fontFamily: "'Poppins', 'Outfit', sans-serif" }}>
    {/* Red bar */}
    <div style={{ background: '#E53935', padding: '32px 0 36px' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 24px' }}>
        {/* Title */}
        <h3 style={{ color: '#fff', fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Top categories</h3>

        {/* Scrollable icon row — stops before stats card on desktop */}
        <div style={{ paddingRight: 340 }}>
          <div className="cat-scroll" style={{ display: 'flex', gap: 28, overflowX: 'auto', scrollbarWidth: 'none' }}>
            {CATEGORIES.map(({ label, svg }) => (
              <button key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.9)', minWidth: 72, transition: 'all 0.2s', padding: '4px 8px', borderRadius: 12 }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'rgba(255,255,255,0.9)'; }}>
                {svg}
                <span style={{ fontSize: 11, fontWeight: 600, textAlign: 'center', whiteSpace: 'nowrap', lineHeight: 1.3 }}>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Overlapping white stats card */}
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
      style={{
        position: 'absolute', top: '50%', right: 'max(24px, calc((100% - 1300px) / 2 + 24px))',
        transform: 'translateY(-50%)',
        background: '#fff',
        borderRadius: 16,
        boxShadow: '0 20px 50px rgba(0,0,0,0.14)',
        padding: '24px 28px',
        display: 'flex', gap: 32,
        zIndex: 10,
        minWidth: 320,
      }}
    >
      {STATS.map(({ value, label }) => (
        <div key={label} style={{ textAlign: 'center', minWidth: 70 }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#E53935', lineHeight: 1 }}>{value}</div>
          <div style={{ fontSize: 11, color: '#555', marginTop: 6, lineHeight: 1.4, maxWidth: 90 }}>{label}</div>
        </div>
      ))}
    </motion.div>
  </section>
);

export default LandingCategories;
