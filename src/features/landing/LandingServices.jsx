/*
 * Flyanytrip — LandingServices
 * 4-column grid of pale-pink service cards.
 */

import React from 'react';
import { motion } from 'framer-motion';

const SERVICES = [
  {
    label: 'Flight Booking',
    desc: 'Book domestic and international flights at the best fares with flexible travel options.',
    svg: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#E53935" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21 4 19.5 2.5h0C18 1 16 1 14.5 2.5L11 6 2.8 4.2l-1 1 6.2 5L5 14l-2.3-.7-1.1 1 3.5 1.5 1.5 3.5 1-1.1L7 16l4-3 5 6.2z"/>
      </svg>
    ),
  },
  {
    label: 'Hotel Booking',
    desc: 'Comfortable stays for every budget, from luxury hotels to affordable rooms.',
    svg: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#E53935" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 7h20"/><rect x="2" y="3" width="20" height="18" rx="2"/>
        <path d="M2 11h3v6H2z"/><path d="M19 11h3v6h-3z"/>
        <path d="M6 15h12"/><path d="M6 19h12"/>
        <rect x="9" y="11" width="6" height="8"/>
      </svg>
    ),
  },
  {
    label: 'Holiday Packages',
    desc: 'Curated holiday packages with flights, hotels & experiences bundled at the best price.',
    svg: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#E53935" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <path d="M9 22V12h6v10"/>
        <circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/>
      </svg>
    ),
  },
  {
    label: 'Train Booking',
    desc: 'Book comfortable train journeys across India & budget-friendly travel options.',
    svg: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#E53935" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3"/>
        <path d="M4 11h16"/><path d="M12 3v8"/>
        <circle cx="8.5" cy="17" r="1.5"/><circle cx="15.5" cy="17" r="1.5"/>
        <path d="M8.5 17H4l-2 4"/><path d="M15.5 17H20l2 4"/>
      </svg>
    ),
  },
];

const LandingServices = () => (
  <section id="services" style={{ padding: '90px 0 80px', background: '#fff', fontFamily: "'Poppins', 'Outfit', sans-serif" }}>
    <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 24px' }}>
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: 52 }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#E53935', display: 'inline-block' }} />
          <span style={{ fontSize: 13, fontWeight: 700, color: '#E53935', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Our Services</span>
        </div>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: '#1a1a1a', margin: 0, letterSpacing: '-0.02em' }}>
          Everything You Need to Travel
        </h2>
        <p style={{ fontSize: 15, color: '#777', marginTop: 12, maxWidth: 480, margin: '12px auto 0', lineHeight: 1.6 }}>
          One platform for all your travel needs — flights, hotels, packages, and more.
        </p>
      </motion.div>

      {/* 4-column grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
        {SERVICES.map(({ label, desc, svg }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="service-card"
            style={{ padding: '32px 24px', cursor: 'pointer' }}
          >
            <div style={{ marginBottom: 20 }}>{svg}</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1a1a1a', margin: '0 0 10px', letterSpacing: '-0.01em' }}>{label}</h3>
            <p style={{ fontSize: 13, color: '#777', lineHeight: 1.65, margin: 0 }}>{desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default LandingServices;
