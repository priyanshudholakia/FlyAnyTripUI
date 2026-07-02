/*
 * Flyanytrip
 * Landing Home Page — assembles all new brand sections.
 * The old Hero + feature strip + HomeContent are replaced
 * with the modular fly anytrip landing sections.
 */

import React from 'react';
import LandingHero from '../features/landing/LandingHero';
import LandingServices from '../features/landing/LandingServices';
import LandingExplore from '../features/landing/LandingExplore';
import LandingAbout from '../features/landing/LandingAbout';
import LandingTimeline from '../features/landing/LandingTimeline';

const Home = () => (
  <div style={{ background: '#fff', minHeight: '100vh', fontFamily: "'Poppins', 'Outfit', sans-serif" }}>
    <LandingHero />
    <LandingServices />
    <LandingExplore />
    <LandingAbout />
    <LandingTimeline />
  </div>
);

export default Home;
