/*
 * Flyanytrip
 * Authors: Gaurav Thakur, Milan Pandavadara
 *
 * Refactored "Happy Customers" section.
 * Aligned with the project's premium design: clean backgrounds,
 * extrabold typography, and glass-card effects.
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Sliders, Tag, MessageSquare, ArrowRight } from 'lucide-react';

const customerFeatures = [
  {
    title: "Pay What You See",
    icon: Search,
    description: "FlyAnyTrip's \"Pay What You See\" ensures transparent pricing with no hidden fees, zero convenience fees, and no last-minute surprises.",
    images: ["c-9.jpg", "c-8.jpg"],
    reverse: false
  },
  {
    title: "Freedom to Customization",
    icon: Sliders,
    description: "Customize your travel experience exactly how you want. From flexible dates to personalized itineraries, we put you in control.",
    images: ["c-5.jpg", "c-10.jpg"],
    reverse: true
  },
  {
    title: "Unbelievable Pricing Deals",
    icon: Tag,
    description: "Get the best travel deals at unbeatable prices. Our direct partnerships with airlines and hotels ensure you get the lowest rates globally.",
    images: ["c-11.jpg", "c-12.jpg"],
    reverse: false
  },
  {
    title: "Dedicated Customer Assistance",
    icon: MessageSquare,
    description: "24/7 expert support to help you throughout your journey. Whether it's a rescheduling or a surprise destination change, we've got your back.",
    images: ["c-13.jpg", "c-14.jpg"],
    reverse: true
  }
];

/**
 * Renders the "Happy Customers" informational section.
 * This component uses an alternating 2-column layout to highlight key
 * company value propositions with associated customer photos.
 *
 * @returns {JSX.Element} The rendered section.
 */
/* Image panel with JS hover for float effect */
const ImageHoverCard = ({ src, alt }) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: 1, aspectRatio: '3/4', borderRadius: 20, overflow: 'hidden', cursor: 'pointer',
        boxShadow: hovered ? '0 24px 48px rgba(0,0,0,0.13)' : '0 8px 30px rgba(0,0,0,0.07)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'all 0.3s cubic-bezier(0.25,0.8,0.25,1)',
        border: '1px solid rgba(0,0,0,0.05)',
      }}
    >
      <img
        src={src} alt={alt}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block',
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.7s ease',
        }}
        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x800/f8f9fa/a8a29e?text=Customer'; }}
      />
    </div>
  );
};

/**
 * Renders the "Happy Customers" informational section.
 */
const HappyCustomers = () => {
  return (
    <section style={{ padding: '96px 0', background: '#fff' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        
        {/* Section Heading */}
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 16px', borderRadius: 999,
            background: 'rgba(230,30,42,0.06)', border: '1px solid rgba(230,30,42,0.14)',
            marginBottom: 20,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#E61E2A', flexShrink: 0 }} />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#E61E2A' }}>Why Choose Us</span>
          </div>
          <h2 style={{ fontSize: 'clamp(32px,4vw,52px)', fontWeight: 900, color: '#111111', letterSpacing: '-0.03em', margin: '0 0 12px' }}>
            Happy <span style={{ color: '#E61E2A' }}>Customers</span>
          </h2>
          <p style={{ fontSize: 17, color: 'rgba(17,17,17,0.45)', fontWeight: 500, lineHeight: 1.7, margin: 0 }}>
            Explore More Spend Less.
          </p>
        </div>

        {/* Feature Blocks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
          {customerFeatures.map((block, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                flexDirection: block.reverse ? 'row-reverse' : 'row',
                alignItems: 'center',
                gap: 64,
              }}
            >
              {/* Text card */}
              <div style={{ flex: 1 }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  style={{
                    padding: '48px 44px', borderRadius: 20,
                    background: 'rgba(255,255,255,0.92)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.6)',
                    boxShadow: '0 16px 40px rgba(0,0,0,0.06)',
                  }}
                >
                  <div style={{ marginBottom: 20, padding: 16, background: 'rgba(230,30,42,0.06)', borderRadius: 16, width: 'fit-content' }}>
                    <block.icon style={{ color: '#E61E2A' }} size={28} />
                  </div>
                  <h4 style={{ fontSize: 22, fontWeight: 800, color: '#111111', marginBottom: 14, letterSpacing: '-0.02em' }}>
                    {block.title}
                  </h4>
                  <p style={{ fontSize: 16, color: 'rgba(17,17,17,0.6)', lineHeight: 1.75, marginBottom: 28, fontWeight: 500 }}>
                    {block.description}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#E61E2A', fontWeight: 700, fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
                    Learn More <ArrowRight size={16} />
                  </div>
                </motion.div>
              </div>

              {/* Images Side */}
              <div style={{ flex: 1, display: 'flex', gap: 20 }}>
                {block.images.map((img, i) => (
                  <ImageHoverCard key={i} src={`/assets/customer/${img}`} alt={`Customer ${index + i + 1}`} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HappyCustomers;
