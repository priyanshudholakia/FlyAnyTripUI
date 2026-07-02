/*
 * Flyanytrip — LandingExplore
 * "Explore India & Beyond" section with 3 large destination cards.
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const DEST_TABS = ['Dubai', 'Goa', 'Bali', 'Thailand', 'Kashmir'];

const DESTINATIONS = [
  {
    city: 'DUBAI',
    title: 'Dubai Luxury Getaway',
    desc: 'Discover iconic skylines, world-class attractions.',
    tags: ['Luxury', 'Shopping', 'Adventure'],
    img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop',
  },
  {
    city: 'KASHMIR',
    title: 'Kashmir Valley Retreat',
    desc: 'Experience breathtaking mountains, peaceful lakes.',
    tags: ['Nature', 'Honeymoon', 'Relaxation'],
    img: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1200&auto=format&fit=crop',
  },
  {
    city: 'GOA',
    title: 'Goa Beach Escape',
    desc: 'Relax on sunny beaches, enjoy nightlife.',
    tags: ['Beach', 'Adventure', 'Relaxation'],
    img: 'https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?q=80&w=1200&auto=format&fit=crop',
  },
];

const LandingExplore = () => {
  const [activeDestTab, setActiveDestTab] = useState('Goa');

  return (
    <section id="explore" style={{ padding: '80px 0 90px', background: '#fafafa', fontFamily: "'Poppins', 'Outfit', sans-serif" }}>
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ marginBottom: 36 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#E53935', display: 'inline-block' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#E53935', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Our Packages</span>
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, color: '#1a1a1a', margin: 0, letterSpacing: '-0.02em' }}>
            Explore <span style={{ color: '#E53935' }}>India</span> &amp; Beyond
          </h2>
        </motion.div>

        {/* Sub nav */}
        <div style={{ display: 'flex', gap: 32, marginBottom: 36, borderBottom: '1px solid rgba(0,0,0,0.08)', paddingBottom: 0 }}>
          {DEST_TABS.map(tab => (
            <button key={tab} onClick={() => setActiveDestTab(tab)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 15, fontWeight: 600, paddingBottom: 12,
              color: activeDestTab === tab ? '#E53935' : '#888',
              borderBottom: activeDestTab === tab ? '2px solid #E53935' : '2px solid transparent',
              marginBottom: -1, transition: 'all 0.2s', fontFamily: "'Poppins', sans-serif",
            }}>{tab}</button>
          ))}
        </div>

        {/* 3 destination cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {DESTINATIONS.map(({ city, title, desc, tags, img }, i) => (
            <motion.div
              key={city}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', height: 420, cursor: 'pointer', boxShadow: '0 12px 40px rgba(0,0,0,0.18)', transition: 'transform 0.3s ease' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              {/* Background image */}
              <img src={img} alt={city} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => { e.target.onerror = null; e.target.src = `https://placehold.co/600x420/1e293b/ffffff?text=${city}`; }} />

              {/* Dark overlay gradient */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.05) 100%)' }} />

              {/* Fat city name — semi-transparent */}
              <div className="fat-hero-text" style={{ position: 'absolute', top: 16, left: 20, right: 60 }}>
                {city}
              </div>

              {/* Top-right arrow button */}
              <button style={{
                position: 'absolute', top: 18, right: 18,
                width: 36, height: 36, borderRadius: '50%',
                background: 'rgba(255,255,255,0.95)', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)', transition: 'all 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = '#E53935'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.95)'}
              >
                <ArrowUpRight size={18} color="#1a1a1a" />
              </button>

              {/* Bottom content */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px 20px 20px' }}>
                <h3 style={{ color: '#fff', fontSize: 20, fontWeight: 700, margin: '0 0 6px', lineHeight: 1.2 }}>{title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, margin: '0 0 14px', lineHeight: 1.4 }}>{desc}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {tags.map(tag => (
                    <span key={tag} style={{
                      background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)',
                      backdropFilter: 'blur(8px)', color: '#fff', fontSize: 12, fontWeight: 600,
                      padding: '5px 12px', borderRadius: 999,
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LandingExplore;
