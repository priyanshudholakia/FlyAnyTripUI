/*
 * Flyanytrip
 * MakeMyTrip-inspired Hero Section with Black, Red & White Palette
 */

import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ children }) => (
  <section
    style={{
      position: 'relative',
      minHeight: '80vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: '110px',
      paddingBottom: '90px',
      background: '#FFFFFF',
      backgroundImage: `
        radial-gradient(circle at 20% 25%, rgba(230, 30, 42, 0.06) 0%, transparent 50%),
        radial-gradient(circle at 80% 65%, rgba(0, 0, 0, 0.03) 0%, transparent 50%),
        linear-gradient(180deg, rgba(255, 255, 255, 0.75) 0%, #FFFFFF 100%)
      `,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      overflow: 'hidden',
    }}
  >
    {/* Subtle Red & White Glow Spheres */}
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <motion.div
        animate={{
          x: [0, 25, 0],
          y: [0, -15, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: '38vw',
          height: '38vw',
          background: 'radial-gradient(circle, rgba(230, 30, 42, 0.18) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(95px)',
        }}
      />
      <motion.div
        animate={{
          x: [0, -25, 0],
          y: [0, 20, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '12%',
          right: '12%',
          width: '35vw',
          height: '35vw',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(100px)',
        }}
      />
    </div>

    {/* Content Grid */}
    <div
      style={{
        maxWidth: 1360,
        width: '100%',
        margin: '0 auto',
        padding: '0 24px',
        position: 'relative',
        zIndex: 10,
      }}
    >
      {children}
    </div>
  </section>
);

export default Hero;
