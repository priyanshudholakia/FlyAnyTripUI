/*
 * Flyanytrip — LandingAbout
 * Trust / About section: left column with copy + images,
 * right column with large hero image + overlapping card.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FlyAnyTripLogo } from './LandingNavbar';

const LandingAbout = () => (
  <section id="about" style={{ padding: '90px 0', background: '#fff', fontFamily: "'Poppins', 'Outfit', sans-serif" }}>
    <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>

        {/* ── Left Column ── */}
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          {/* Tag */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#E53935', display: 'inline-block' }} />
            <span style={{ fontSize: 12, fontWeight: 800, color: '#E53935', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Our Services</span>
          </div>

          {/* Heading */}
          <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 46px)', fontWeight: 800, color: '#1a1a1a', margin: '0 0 20px', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
            Your{' '}
            <span style={{ color: '#E53935' }}>Trusted Partner</span>
            {' '}for<br />Flights, Holidays &amp; Travel
          </h2>

          {/* Description */}
          <p style={{ fontSize: 15, color: '#666', lineHeight: 1.75, marginBottom: 36, maxWidth: 440 }}>
            FlyAnyTrip helps you book flights, plan vacations, and manage travel with ease. From bookings to support, we make every journey smooth and stress-free.
          </p>

          {/* Two small images side by side */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              {
                src: 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?q=80&w=600&auto=format&fit=crop',
                alt: 'Person by harbour',
              },
              {
                src: 'https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?q=80&w=600&auto=format&fit=crop',
                alt: 'Person in plaza',
              },
            ].map(({ src, alt }) => (
              <div key={alt} style={{ borderRadius: 16, overflow: 'hidden', aspectRatio: '4/3' }}>
                <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease', display: 'block' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  onError={e => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x300/f1f5f9/64748b?text=Travel'; }} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Right Column ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{ position: 'relative' }}
        >
          {/* Large Machu Picchu image */}
          <div style={{ borderRadius: 20, overflow: 'hidden', aspectRatio: '4/5' }}>
            <img
              src="https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=800&auto=format&fit=crop"
              alt="Machu Picchu"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              onError={e => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x750/1e293b/ffffff?text=Travel+Destination'; }}
            />
          </div>

          {/* Overlapping white card at bottom */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
            style={{
              position: 'absolute', bottom: -24, left: -24, right: 24,
              background: '#fff',
              borderRadius: 16,
              boxShadow: '0 20px 50px rgba(0,0,0,0.14)',
              padding: '20px 24px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
            }}
          >
            <div style={{ flex: 1 }}>
              <h4 style={{ fontSize: 18, fontWeight: 700, color: '#1a1a1a', margin: '0 0 8px', letterSpacing: '-0.01em' }}>
                Travel stress? Leave it to us
              </h4>
              <p style={{ fontSize: 12, color: '#888', lineHeight: 1.55, margin: '0 0 14px', maxWidth: 280 }}>
                From affordable flight deals to complete travel assistance, we handle everything so you can enjoy your trip without the hassle.
              </p>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 800, color: '#1a1a1a', textTransform: 'uppercase', letterSpacing: '0.1em', padding: 0, fontFamily: "'Poppins', sans-serif", transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#E53935'} onMouseLeave={e => e.currentTarget.style.color = '#1a1a1a'}>
                Explore Services <ArrowRight size={14} />
              </button>
            </div>
            <div style={{ flexShrink: 0, marginLeft: 16 }}>
              <FlyAnyTripLogo size="sm" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default LandingAbout;
