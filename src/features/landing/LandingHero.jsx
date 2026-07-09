/*
 * Flyanytrip — LandingHero (Pixel-Perfect Rebuild)
 *
 * Layout (one full-viewport section):
 *   ┌──────────────────────────────────────────────────────────────┐
 *   │  [Animated airplane background image]                        │
 *   │  [Dark-left gradient overlay for text readability]           │
 *   │                                                              │
 *   │  [Headline left-aligned]                                     │
 *   │  [Glassmorphism Booking Widget — no overflow:hidden]         │
 *   │                                                              │
 *   ├──────────────────────────────────┬───────────────────────────┤
 *   │ [Red Categories Bar — 68% wide]  │ [Frosted Stats Card—32%]  │
 *   └──────────────────────────────────┴───────────────────────────┘
 *
 * Animation: The background airplane image floats gently via @keyframes.
 * Dropdown fix: Section has NO overflow:hidden. Widget has high z-index.
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {
  Plane, Train, Bus, Building2, Palmtree,
  Search, ArrowLeftRight, Calendar, Users, ChevronDown,
} from 'lucide-react';
import { useSearchContext } from '../../context/SearchContext';
import { useNavigate } from 'react-router-dom';

/* ── Hero background image ── */
const HERO_BG  = 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?q=80&w=2070&auto=format&fit=crop';
const HERO_FB  = 'https://images.unsplash.com/photo-1583492967756-5a23a8cb98c4?q=80&w=2070&auto=format&fit=crop';

/* ── Booking widget tabs ── */
const TABS = [
  { id: 'flights', label: 'Flights', Icon: Plane    },
  { id: 'trains',  label: 'Trains',  Icon: Train    },
  { id: 'buses',   label: 'Buses',   Icon: Bus      },
  { id: 'hotels',  label: 'Hotels',  Icon: Building2},
  { id: 'holiday', label: 'Holiday', Icon: Palmtree },
];

const CLASSES = ['Economy', 'Premium Economy', 'Business', 'First'];

/* ── Category icons for the bottom red bar ── */
const CATS = [
  { label: 'Beaches', svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 8A5.5 5.5 0 0 0 7 8c0 5 5 9 5 9s5-4 5.5-9z"/><circle cx="12" cy="8" r="1.5"/><path d="M3 20h18"/><path d="M8 20l-2-4"/><path d="M16 20l2-4"/></svg> },
  { label: 'Deserts', svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 20c3-4 6-6 9-4s6 0 9-4"/><path d="M3 20h18"/><path d="M12 4v4"/><path d="M8 6l4-2 4 2"/></svg> },
  { label: 'Mountains', svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg> },
  { label: 'Iconic Cities', svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-4h6v4"/><path d="M9 9h1"/><path d="M14 9h1"/><path d="M9 13h1"/><path d="M14 13h1"/></svg> },
  { label: 'Houseboats', svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 18h20"/><path d="M2 14l5-5h10l5 5"/><path d="M8 14V9"/><path d="M16 14V9"/><path d="M12 9V5"/><rect x="9" y="14" width="6" height="4"/></svg> },
  { label: 'Countryside', svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg> },
  { label: 'Camping', svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m3 17 9-14 9 14H3z"/><path d="M12 3v14"/><path d="M3 17h18"/></svg> },
  { label: 'Castles', svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22V10h16v12"/><path d="M2 10l10-8 10 8"/><path d="M4 10V4h4v4"/><path d="M16 10V4h4v4"/><path d="M10 22v-6h4v6"/></svg> },
  { label: 'Skiing', svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="17" cy="4" r="1.5"/><path d="m3 20 8-8 2 2 4-8 6 6"/></svg> },
  { label: 'Tropical', svg: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22V12"/><path d="M12 12C8 9 6 6 7 3c3-1 6 1 7 4"/><path d="M12 12c4-3 8-2 9 0-1 3-5 5-9 2"/><path d="M7 22h10"/></svg> },
];

const STATS = [
  { value: '1+',     label: 'Years of Trusted Travel Experience' },
  { value: '1000+',  label: 'Happy Travelers Booked Successfully' },
  { value: '80+',    label: 'Destinations Across the Globe'       },
];

/* ── Airport Dropdown ── */
const AirportDropdown = ({ airports, onSelect, selectedIndex, setSelectedIndex, onSearch, onKeyDown, side }) => (
  <motion.div
    initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
    onClick={e => e.stopPropagation()}
    style={{
      position: 'absolute',
      top: 'calc(100% + 6px)',
      [side === 'right' ? 'right' : 'left']: 0,
      width: 360, background: '#fff',
      borderRadius: 14, boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
      border: '1px solid rgba(0,0,0,0.08)',
      zIndex: 9999, overflow: 'hidden',
    }}
  >
    {/* Search input */}
    <div style={{ padding: '10px 12px', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f5f5f5', borderRadius: 10, padding: '8px 12px' }}>
        <Search size={14} color="#999" />
        <input
          autoFocus
          type="text"
          placeholder="Search city or airport..."
          onChange={e => onSearch(e.target.value)}
          onKeyDown={onKeyDown}
          style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: 13, fontWeight: 600, color: '#1a1a1a', width: '100%', fontFamily: "'Poppins', sans-serif" }}
        />
      </div>
    </div>
    {/* Results */}
    <div style={{ maxHeight: 280, overflowY: 'auto' }}>
      {airports.map((a, idx) => (
        <div key={`${a.iata}-${idx}`}
          id={selectedIndex === idx ? 'selected-airport-item' : undefined}
          onMouseDown={e => { e.preventDefault(); onSelect(a); }}
          onMouseEnter={() => setSelectedIndex(idx)}
          style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', cursor: 'pointer',
            background: selectedIndex === idx ? '#fff5f5' : 'transparent', transition: 'background 0.12s',
          }}
        >
          <div style={{ width: 38, height: 30, borderRadius: 8, background: selectedIndex === idx ? '#fde8e8' : '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ fontSize: 10, fontWeight: 800, color: selectedIndex === idx ? '#E53935' : '#666', letterSpacing: '0.05em' }}>{a.iata}</span>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: selectedIndex === idx ? '#E53935' : '#1a1a1a' }}>{a.city}, {a.country}</div>
            <div style={{ fontSize: 11, color: '#888', marginTop: 1 }}>{a.name}</div>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

/* ── Main Hero Component ── */
const LandingHero = () => {
  const navigate = useNavigate();
  const ctx = useSearchContext();
  const {
    from, to, departureDate, setDepartureDate, dateRange, setDateRange,
    adults, setAdults, children, setChildren, infants, setInfants,
    travelClass, setTravelClass, tripType, setTripType,
    showFromMenu, setShowFromMenu, showToMenu, setShowToMenu,
    showTravelersMenu, setShowTravelersMenu,
    filteredAirports, handleAirportSearch, selectAirport, swapAirports,
    handleSearch, searching, searchError,
  } = ctx;

  const [activeTab, setActiveTab] = useState('flights');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [classOpen, setClassOpen] = useState(false);
  const depRef = useRef(null);
  const retRef = useRef(null);

  const [startDate, endDate] = dateRange;

  const totalTravellers = (adults || 1) + (children || 0) + (infants || 0);
  const travellersLabel = `${totalTravellers} Adult${totalTravellers !== 1 ? 's' : ''}, ${travelClass || 'Economy'}`;

  const handleKeyDown = (e, type) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIndex(p => Math.min(p + 1, filteredAirports.length - 1)); }
    if (e.key === 'ArrowUp')   { e.preventDefault(); setSelectedIndex(p => Math.max(p - 1, 0)); }
    if (e.key === 'Enter' && selectedIndex >= 0) { selectAirport(type, filteredAirports[selectedIndex]); }
    if (e.key === 'Escape') { setShowFromMenu(false); setShowToMenu(false); }
  };

  const closeAllMenus = () => { setShowFromMenu(false); setShowToMenu(false); setShowTravelersMenu(false); setClassOpen(false); };

  const onSearch = () => {
    if (activeTab === 'flights') handleSearch();
    else { const el = document.getElementById('booking-widget'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
  };

  const fmt = d => d ? new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', weekday: 'long' }).format(d) : '—';

  return (
    <>
      {/* ── CSS keyframes injected once ── */}
      <style>{`
        @keyframes heroPlaneFloat {
          0%,100% { transform: translateY(-15px) translateX(0px); }
          25%      { transform: translateY(-5px)  translateX(6px);  }
          50%      { transform: translateY(15px)  translateX(0px);  }
          75%      { transform: translateY(5px)   translateX(-6px); }
        }
        .hero-bg-animate {
          animation: heroPlaneFloat 8s ease-in-out infinite;
          will-change: transform;
        }
        .booking-field-btn:hover { border-color: rgba(229,57,53,0.35) !important; }
        .cat-icon-btn:hover { background: rgba(255,255,255,0.18) !important; }

      `}</style>

      {/*
        ─────────────────────────────────────────────────
        SECTION: full-viewport hero
        NO overflow:hidden — dropdowns must escape freely
        ─────────────────────────────────────────────────
      */}
      <section
        id="hero"
        onClick={closeAllMenus}
        style={{
          position: 'relative',
          width: '100%',
          height: '100vh',          /* Lock to exactly the viewport — nothing peeks below the fold */
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          fontFamily: "'Poppins', 'Outfit', sans-serif",
          /* CRITICAL: no overflow:hidden here */
        }}
      >
        {/* ── Background Video (overflow:hidden only on this inner wrapper) ── */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 20%', /* Shows the upper sky & cruising plane clearly */
              filter: 'contrast(1.08) saturate(1.15) brightness(1.02)',
              transform: 'translateZ(0)',
            }}
          >
            {/* WebM (VP9, no audio) — ~429 KB, served to all modern browsers */}
            <source src="/hero-bg.webm" type="video/webm" />
            {/* MP4 (H.264, no audio) — ~2.5 MB, fallback for older browsers */}
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
          {/* Subtle dark vignette overlay — keeps text readable */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.00) 25%, rgba(0,0,0,0.00) 78%, rgba(0,0,0,0.22) 100%)',
            pointerEvents: 'none',
          }} />
          {/* ── Gemini watermark cover: FlyAnyTrip branded bottom-right badge ── */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: 220,
            height: 70,
            background: 'linear-gradient(135deg, rgba(229,57,53,0.92) 0%, rgba(180,20,20,0.96) 100%)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            borderTopLeftRadius: 18,
            boxShadow: '-4px -4px 24px rgba(229,57,53,0.35)',
            pointerEvents: 'none',
            zIndex: 5,
          }}>
            {/* Plane icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white" style={{ flexShrink: 0 }}>
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
            </svg>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: 13, fontFamily: "'Poppins', sans-serif", letterSpacing: '0.04em' }}>FlyAnyTrip</span>
              <span style={{ color: 'rgba(255,255,255,0.75)', fontWeight: 500, fontSize: 10, fontFamily: "'Poppins', sans-serif" }}>Your sky, your journey</span>
            </div>
          </div>

        </div>

        {/* ── Main content area ── */}
        <div style={{
          position: 'relative', zIndex: 10,
          maxWidth: 1440, width: '100%', margin: '0 auto',
          padding: '130px 16px 180px', /* Hugs the left side even closer */
        }}>
          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}
            style={{ marginBottom: 24 }}
          >
            <h1 style={{
              fontSize: 'clamp(36px, 4.5vw, 58px)', fontWeight: 900,
              lineHeight: 1.1, letterSpacing: '-0.03em',
              color: '#fff', margin: 0,
              textShadow: '0 4px 20px rgba(0,0,0,0.55)',
            }}>
              Book Your Next Trip
            </h1>
            <h1 style={{
              fontSize: 'clamp(36px, 4.5vw, 58px)', fontWeight: 900,
              lineHeight: 1.1, letterSpacing: '-0.03em',
              color: '#fff', margin: 0,
              textShadow: '0 4px 20px rgba(0,0,0,0.55)',
            }}>
              with <span style={{ color: '#E53935' }}>FlyAnyTrip</span>
            </h1>
          </motion.div>

          {/* ─────────────────────────────────────────────
              BOOKING WIDGET (Ultra-Compact & Left-Aligned)
              No overflow:hidden — very high z-index
          ───────────────────────────────────────────── */}
          <motion.div
            id="booking-widget"
            initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}
            style={{
              background: 'rgba(255, 255, 255, 0.35)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
              borderRadius: 20,
              boxShadow: '0 32px 80px rgba(0,0,0,0.22), inset 0 1px 2px rgba(255,255,255,0.7)',
              border: '1px solid rgba(255, 255, 255, 0.65)',
              padding: '16px 18px 48px', /* compact padding for sleeker look */
              maxWidth: 550, /* even more compact width keeps it tightly on the left side */
              width: '100%',
              margin: '0', /* explicitly aligned to left edge */
              position: 'relative',
              /* NO overflow:hidden */
              zIndex: 500,
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* ── Tab Bar ── */}
            <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid rgba(0,0,0,0.07)', marginBottom: 14 }}>
              {TABS.map(({ id, label, Icon }) => {
                const active = activeTab === id;
                return (
                  <button key={id} onClick={() => setActiveTab(id)} style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
                    padding: '6px 12px 8px', border: 'none', background: 'transparent', cursor: 'pointer',
                    color: active ? '#E53935' : '#888',
                    borderBottom: active ? '2px solid #E53935' : '2px solid transparent',
                    marginBottom: -1, transition: 'all 0.18s', fontFamily: "'Poppins', sans-serif",
                    minWidth: 70,
                  }}>
                    <Icon size={16} />
                    <span style={{ fontSize: 11, fontWeight: active ? 700 : 500, letterSpacing: '0.01em' }}>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* ── Trip type radio buttons ── */}
            {activeTab === 'flights' && (
              <div style={{ display: 'flex', gap: 20, marginBottom: 16 }}>
                {['one', 'round', 'multi'].map((type, i) => {
                  const labels = ['One Way', 'Round Trip', 'Multi-City'];
                  const active = tripType === type;
                  return (
                    <label key={type} style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 13, fontWeight: active ? 700 : 500, color: active ? '#E53935' : '#555', fontFamily: "'Poppins', sans-serif" }}>
                      <span style={{
                        width: 16, height: 16, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        border: `2px solid ${active ? '#E53935' : '#ccc'}`,
                        background: '#fff',
                        cursor: 'pointer',
                      }} onClick={() => setTripType(type)}>
                        {active && <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#E53935', display: 'block' }} />}
                      </span>
                      {labels[i]}
                    </label>
                  );
                })}
              </div>
            )}

            {/* ── Row 1: FROM ⇄ TO ── */}
            {activeTab === 'flights' && (
              <>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                  {/* FROM */}
                  <div style={{ flex: 1, position: 'relative' }}>
                    <div
                      className="booking-field-btn"
                      onClick={e => { e.stopPropagation(); setShowFromMenu(!showFromMenu); setShowToMenu(false); setShowTravelersMenu(false); handleAirportSearch(''); }}
                      style={{ border: `1.5px solid ${showFromMenu ? '#E53935' : 'rgba(255,255,255,0.5)'}`, borderRadius: 10, padding: '8px 12px', cursor: 'pointer', transition: 'all 0.18s', background: 'rgba(255, 255, 255, 0.55)', backdropFilter: 'blur(10px)' }}
                    >
                      <div style={{ fontSize: 9, fontWeight: 700, color: '#333', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 2 }}>From</div>
                      <div style={{ fontSize: 14, fontWeight: 800, color: '#1a1a1a', lineHeight: 1.2 }}>{from?.city || 'Delhi'}</div>
                      <div style={{ fontSize: 10, color: '#444', marginTop: 1 }}>({from?.iata || 'DEL'}) {from?.name || 'Indira Gandhi Intl'}</div>
                    </div>
                    <AnimatePresence>
                      {showFromMenu && (
                        <AirportDropdown
                          airports={filteredAirports}
                          onSelect={a => { selectAirport('from', a); setShowFromMenu(false); setSelectedIndex(-1); }}
                          selectedIndex={selectedIndex}
                          setSelectedIndex={setSelectedIndex}
                          onSearch={handleAirportSearch}
                          onKeyDown={e => handleKeyDown(e, 'from')}
                          side="left"
                        />
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Swap button */}
                  <button
                    onClick={e => { e.stopPropagation(); swapAirports(); }}
                    style={{ width: 32, height: 32, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.6)', background: 'rgba(255, 255, 255, 0.65)', backdropFilter: 'blur(8px)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.18s', color: '#E53935' }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#E53935'; e.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.65)'; e.currentTarget.style.color = '#E53935'; }}
                  >
                    <ArrowLeftRight size={13} />
                  </button>

                  {/* TO */}
                  <div style={{ flex: 1, position: 'relative' }}>
                    <div
                      className="booking-field-btn"
                      onClick={e => { e.stopPropagation(); setShowToMenu(!showToMenu); setShowFromMenu(false); setShowTravelersMenu(false); handleAirportSearch(''); }}
                      style={{ border: `1.5px solid ${showToMenu ? '#E53935' : 'rgba(255,255,255,0.5)'}`, borderRadius: 10, padding: '8px 12px', cursor: 'pointer', transition: 'all 0.18s', background: 'rgba(255, 255, 255, 0.55)', backdropFilter: 'blur(10px)' }}
                    >
                      <div style={{ fontSize: 9, fontWeight: 700, color: '#333', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 2 }}>To</div>
                      <div style={{ fontSize: 14, fontWeight: 800, color: '#1a1a1a', lineHeight: 1.2 }}>{to?.city || 'Dubai'}</div>
                      <div style={{ fontSize: 11, color: '#777', marginTop: 2 }}>({to?.iata || 'DXB'}) {to?.name || 'Dubai International'}</div>
                    </div>
                    <AnimatePresence>
                      {showToMenu && (
                        <AirportDropdown
                          airports={filteredAirports}
                          onSelect={a => { selectAirport('to', a); setShowToMenu(false); setSelectedIndex(-1); }}
                          selectedIndex={selectedIndex}
                          setSelectedIndex={setSelectedIndex}
                          onSearch={handleAirportSearch}
                          onKeyDown={e => handleKeyDown(e, 'to')}
                          side="right"
                        />
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* ── Row 2: DEPARTURE | RETURN ── */}
                <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                  {/* Departure */}
                  <div style={{ flex: 1, border: '1.5px solid rgba(255,255,255,0.5)', borderRadius: 10, padding: '8px 12px', cursor: 'pointer', background: 'rgba(255, 255, 255, 0.55)', backdropFilter: 'blur(10px)', position: 'relative' }}>
                    <div style={{ fontSize: 9, fontWeight: 700, color: '#333', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Calendar size={10} /> Departure
                    </div>
                    <DatePicker
                      ref={depRef}
                      selected={tripType === 'round' ? startDate : departureDate}
                      onChange={d => tripType === 'round' ? setDateRange([d, endDate]) : setDepartureDate(d)}
                      minDate={new Date()}
                      dateFormat="dd/MM/yyyy EEEE"
                      className="w-full bg-transparent outline-none cursor-pointer text-[14px] font-extrabold text-gray-900"
                      calendarClassName="z-[9999]"
                      popperPlacement="bottom-start"
                    />
                  </div>

                  {/* Return */}
                  <div
                    style={{ flex: 1, border: `1.5px solid ${tripType === 'one' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.5)'}`, borderRadius: 10, padding: '8px 12px', background: tripType === 'one' ? 'rgba(255, 255, 255, 0.35)' : 'rgba(255, 255, 255, 0.55)', backdropFilter: 'blur(10px)', cursor: tripType === 'one' ? 'default' : 'pointer', position: 'relative', opacity: tripType === 'one' ? 0.7 : 1, transition: 'all 0.18s' }}
                    onClick={() => { if (tripType === 'one') setTripType('round'); }}
                  >
                    <div style={{ fontSize: 9, fontWeight: 700, color: '#333', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Calendar size={10} /> Return
                    </div>
                    {tripType !== 'one' ? (
                      <DatePicker
                        ref={retRef}
                        selected={endDate}
                        onChange={d => setDateRange([startDate, d])}
                        minDate={startDate || new Date()}
                        dateFormat="dd/MM/yyyy EEEE"
                        className="w-full bg-transparent outline-none cursor-pointer text-[14px] font-extrabold text-gray-900"
                        popperPlacement="bottom-end"
                        calendarClassName="z-[9999]"
                      />
                    ) : (
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>Add Return Date</div>
                    )}
                  </div>
                </div>

                {/* ── Row 3: TRAVELLERS & CLASS ── */}
                <div style={{ position: 'relative' }}>
                  <div
                    onClick={e => { e.stopPropagation(); setShowTravelersMenu(!showTravelersMenu); setShowFromMenu(false); setShowToMenu(false); }}
                    style={{ border: `1.5px solid ${showTravelersMenu ? '#E53935' : 'rgba(255,255,255,0.5)'}`, borderRadius: 10, padding: '8px 12px', cursor: 'pointer', background: 'rgba(255, 255, 255, 0.55)', backdropFilter: 'blur(10px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.18s' }}
                  >
                    <div>
                      <div style={{ fontSize: 9, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 3, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Users size={10} /> Travellers &amp; Class
                      </div>
                      <div style={{ fontSize: 15, fontWeight: 800, color: '#1a1a1a' }}>{travellersLabel}</div>
                    </div>
                    <ChevronDown size={16} color="#888" style={{ transform: showTravelersMenu ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
                  </div>

                  <AnimatePresence>
                    {showTravelersMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
                        onClick={e => e.stopPropagation()}
                        style={{
                          position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0,
                          background: '#fff', borderRadius: 14, boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
                          border: '1px solid rgba(0,0,0,0.08)', padding: 16, zIndex: 9999,
                        }}
                      >
                        {/* Traveller counters */}
                        {[
                          { label: 'Adults', sub: '12+ yrs', val: adults, set: setAdults, min: 1 },
                          { label: 'Children', sub: '2–11 yrs', val: children, set: setChildren, min: 0 },
                          { label: 'Infants', sub: 'Under 2', val: infants, set: setInfants, min: 0 },
                        ].map(({ label, sub, val, set, min }) => (
                          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 700, color: '#1a1a1a' }}>{label}</div>
                              <div style={{ fontSize: 11, color: '#999' }}>{sub}</div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                              <button onClick={() => set(v => Math.max(min, v - 1))} style={{ width: 28, height: 28, borderRadius: '50%', border: '1.5px solid rgba(0,0,0,0.15)', background: '#fff', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555' }}>−</button>
                              <span style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a', minWidth: 20, textAlign: 'center' }}>{val}</span>
                              <button onClick={() => set(v => v + 1)} style={{ width: 28, height: 28, borderRadius: '50%', border: '1.5px solid #E53935', background: '#E53935', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>+</button>
                            </div>
                          </div>
                        ))}

                        {/* Cabin class selector */}
                        <div style={{ marginTop: 12 }}>
                          <div style={{ fontSize: 11, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Cabin Class</div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {CLASSES.map(cls => (
                              <button key={cls} onClick={() => setTravelClass(cls)} style={{ padding: '6px 14px', borderRadius: 999, border: `1.5px solid ${travelClass === cls ? '#E53935' : 'rgba(0,0,0,0.12)'}`, background: travelClass === cls ? '#E53935' : '#fff', color: travelClass === cls ? '#fff' : '#555', fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s', fontFamily: "'Poppins', sans-serif" }}>
                                {cls}
                              </button>
                            ))}
                          </div>
                        </div>

                        <button onClick={() => setShowTravelersMenu(false)} style={{ marginTop: 12, width: '100%', padding: '10px', background: '#E53935', color: '#fff', border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: "'Poppins', sans-serif" }}>
                          Apply
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            )}

            {/* Coming Soon placeholder for non-flights tabs */}
            {activeTab !== 'flights' && (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#999' }}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>🚀</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#1a1a1a', marginBottom: 6 }}>
                  {TABS.find(t => t.id === activeTab)?.label} Booking
                </div>
                <div style={{ fontSize: 13 }}>Coming soon — we're working on it!</div>
              </div>
            )}

            {/* ── Red circular search button (bottom right) ── */}
            <motion.button
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
              onClick={onSearch}
              disabled={searching}
              style={{
                position: 'absolute', bottom: 12, right: 16,
                width: 46, height: 46, borderRadius: '50%',
                background: '#E53935', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(229,57,53,0.50)',
                zIndex: 10, transition: 'background 0.18s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#c62828'}
              onMouseLeave={e => e.currentTarget.style.background = '#E53935'}
            >
              {searching
                ? <div style={{ width: 20, height: 20, border: '2.5px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                : <Search size={18} color="#fff" strokeWidth={2.5} />}
            </motion.button>

            {/* Error banner */}
            {searchError && (
              <div style={{ position: 'absolute', bottom: 80, left: 20, right: 20, background: '#fff5f5', border: '1px solid #fecaca', color: '#DC2626', padding: '10px 14px', borderRadius: 10, fontSize: 13, fontWeight: 600 }}>
                ⚠️ {searchError}
              </div>
            )}
          </motion.div>
        </div>

      </section>

      {/* ─────────────────────────────────────────────────────
          BOTTOM BANNER: Red Categories (68%) + Stats Card (32%)
          Lives BELOW the hero in normal flow — only visible on scroll
      ───────────────────────────────────────────────────── */}
      <div style={{
        position: 'relative',
        display: 'flex', height: 150, zIndex: 20,
        width: '100%',
      }}>
          {/* ── Left: Red categories block (Translucent Red Glass) ── */}
          <div style={{
            width: '68%',
            background: 'rgba(229, 57, 53, 0.72)',
            backdropFilter: 'blur(22px)',
            WebkitBackdropFilter: 'blur(22px)',
            borderTop: '1px solid rgba(255, 255, 255, 0.25)',
            padding: '18px 28px 18px',
            display: 'flex', flexDirection: 'column',
          }}>
            <h4 style={{ color: '#fff', fontSize: 13, fontWeight: 700, margin: '0 0 12px', letterSpacing: '0.02em', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
              Top categories
            </h4>
            <div style={{ display: 'flex', gap: 20, overflowX: 'auto', scrollbarWidth: 'none', flex: 1, alignItems: 'flex-start' }}>
              {CATS.map(({ label, svg }) => (
                <button key={label} className="cat-icon-btn" style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'rgba(255,255,255,0.95)', flexShrink: 0, minWidth: 56,
                  padding: '4px 6px', borderRadius: 10, transition: 'background 0.18s',
                }}>
                  {svg}
                  <span style={{ fontSize: 10, fontWeight: 600, whiteSpace: 'nowrap', lineHeight: 1.2, textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Right: Frosted glass stats card (Translucent White Glass) ── */}
          <div style={{
            width: '32%',
            background: 'rgba(255, 255, 255, 0.38)',
            backdropFilter: 'blur(22px)',
            WebkitBackdropFilter: 'blur(22px)',
            borderLeft: '1px solid rgba(255,255,255,0.6)',
            borderTop: '1px solid rgba(255,255,255,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-around',
            padding: '12px 20px',
          }}>
            {STATS.map(({ value, label }) => (
              <div key={label} style={{ textAlign: 'center', flex: 1 }}>
                <div style={{ fontSize: 26, fontWeight: 900, color: '#E53935', lineHeight: 1, textShadow: '0 1px 2px rgba(255,255,255,0.8)' }}>{value}</div>
                <div style={{ fontSize: 10, color: '#1a1a1a', fontWeight: 600, marginTop: 6, lineHeight: 1.4, maxWidth: 90, margin: '6px auto 0', textShadow: '0 1px 2px rgba(255,255,255,0.8)' }}>{label}</div>
              </div>
            ))}
          </div>
      </div>
    </>
  );
};

export default LandingHero;
