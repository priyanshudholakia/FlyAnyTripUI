/*
 * Flyanytrip
 * Modern SaaS & Skyscanner-inspired Home Content Sections
 */

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRightLeft, Users, Plane, Globe2, 
  Headphones, ChevronLeft, ChevronRight, Star, Sparkles, TrendingUp, CheckCircle, Shield
} from 'lucide-react';
import HappyCustomers from './HappyCustomers';

const STATIC_CONTENT = {
  flights: {
    destTitle: "Popular Flight Routes",
    destSub: "Handpicked trending global connections with live best-price guarantees",
    destinations: [
      { city: 'London', iata: 'LHR', name: 'Heathrow Airport', price: '48,000', badge: '🔥 Trending', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&auto=format&fit=crop' },
      { city: 'Dubai', iata: 'DXB', name: 'Dubai International Airport', price: '22,500', badge: '⚡ Best Value', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop' },
      { city: 'Singapore', iata: 'SIN', name: 'Changi Airport', price: '18,000', badge: '🌟 Most Popular', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=800&auto=format&fit=crop' },
      { city: 'New York', iata: 'JFK', name: 'John F. Kennedy Intl', price: '75,900', badge: '✈️ Direct Fares', img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800&auto=format&fit=crop' },
      { city: 'Tokyo', iata: 'HND', name: 'Haneda Airport', price: '64,000', badge: '🌸 Seasonal Deal', img: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop' },
      { city: 'Paris', iata: 'CDG', name: 'Charles de Gaulle', price: '52,000', badge: '✨ Romantic Getaway', img: 'https://images.unsplash.com/photo-1502602898657-3e907614d693?q=80&w=800&auto=format&fit=crop' }
    ],
    actTitle: "Premier Airline Partners",
    actSub: "Fly with top-rated international carriers offering exceptional executive hospitality",
    activities: [
      { name: 'Air India', city: 'New Delhi', price: '5,500', tag: 'Star Alliance', rating: '4.7', reviews: '2,410', img: '/assets/air-lines/air-india.jpg' },
      { name: 'IndiGo', city: 'Bengaluru', price: '4,200', tag: 'Most Punctual', rating: '4.8', reviews: '5,120', img: '/assets/air-lines/indigo.jpg' },
      { name: 'Vistara', city: 'Mumbai', price: '4,800', tag: 'Full Service Choice', rating: '4.9', reviews: '3,840', img: '/assets/air-lines/vistara.jpg' },
      { name: 'Akasa Air', city: 'Ahmedabad', price: '3,500', tag: 'Modern Fleet', rating: '4.6', reviews: '1,150', img: '/assets/air-lines/akasa.jpg' }
    ]
  },
  hotels: {
    destTitle: "Curated Hotel Sanctuary Stays",
    destSub: "Handpicked 5-star properties across iconic destinations with verified ratings",
    destinations: [
      { city: 'Maldives', iata: 'MLE', name: 'Private Overwater Villas', price: '120,000', badge: '💎 Ultra Luxury', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop' },
      { city: 'Paris', iata: 'CDG', name: 'Champs-Élysées Suites', price: '45,500', badge: '🏛️ Iconic View', img: 'https://images.unsplash.com/photo-1502602898657-3e907614d693?q=80&w=800&auto=format&fit=crop' },
      { city: 'Zermatt', iata: 'ZRH', name: 'Swiss Alps Chalet', price: '85,000', badge: '🏔️ Ski-in / Ski-out', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop' },
      { city: 'Ubud', iata: 'DPS', name: 'Bali Rainforest Retreat', price: '28,900', badge: '🌿 Eco Luxury', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop' },
    ],
    actTitle: "Signature Hotel Collection",
    actSub: "Unparalleled hospitality in celebrated properties worldwide",
    activities: [
      { name: 'Burj Al Arab', city: 'Dubai', price: '145,000', tag: 'Iconic 7-Star', rating: '5.0', reviews: '890', img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800&auto=format&fit=crop' },
      { name: 'Marina Bay Sands', city: 'Singapore', price: '58,000', tag: 'Infinity Pool', rating: '4.9', reviews: '3,420', img: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?q=80&w=800&auto=format&fit=crop' },
      { name: 'The Ritz-Carlton', city: 'London', price: '72,000', tag: 'Royal Heritage', rating: '4.9', reviews: '1,560', img: 'https://images.unsplash.com/photo-1542314831-c6a4d1409e1c?q=80&w=800&auto=format&fit=crop' },
      { name: 'Taj Mahal Palace', city: 'Mumbai', price: '25,000', tag: 'Grand Heritage', rating: '4.8', reviews: '4,120', img: 'https://images.unsplash.com/photo-1566733282582-4161f385c54e?q=80&w=800&auto=format&fit=crop' }
    ]
  },
  tours: {
    destTitle: "Curated Bespoke Expeditions",
    destSub: "Tailored private tours designed for discerning global travelers",
    destinations: [
      { city: 'Vietnam', iata: 'HAN', name: 'Halong Bay Private Cruise', price: '48,000', badge: '🚤 All Inclusive', img: '/assets/destinations/vietnam.png' },
      { city: 'Bali', iata: 'DPS', name: 'Spiritual Sanctuary Retreat', price: '42,500', badge: '✨ Top Rated', img: '/assets/destinations/bali.png' },
      { city: 'Oman', iata: 'MCT', name: 'Private Desert & Canyon Escapade', price: '85,000', badge: '🏜️ VIP Adventure', img: '/assets/destinations/oman.png' },
      { city: 'Thailand', iata: 'BKK', name: 'Phuket & Krabi Private Yachts', price: '38,900', badge: '⛵ Private Yacht', img: '/assets/destinations/thailand.png' },
    ],
    actTitle: "Exclusive Experiences",
    actSub: "Unforgettable moments crafted with priority VIP access",
    activities: [
      { name: 'Royal Palace Walk', city: 'Vadodara', price: '1,200', tag: 'Private Guide', rating: '4.8', reviews: '410', img: '/assets/activities/vadodara.png' },
      { name: 'Dune Bashing & Camp', city: 'Dubai', price: '4,500', tag: 'VIP Lounge', rating: '4.9', reviews: '1,890', img: '/assets/activities/dubai.png' },
      { name: 'Yacht Island Hopping', city: 'Phuket', price: '3,800', tag: 'Private Yacht', rating: '4.8', reviews: '920', img: '/assets/activities/island_hopping.png' },
      { name: 'VIP Skydeck Access', city: 'Singapore', price: '2,900', tag: 'Skip-The-Line', rating: '4.7', reviews: '2,100', img: '/assets/activities/skydeck.png' }
    ]
  }
};

const S = {
  section: { padding: '90px 0', background: '#FFFFFF', color: '#0F172A', position: 'relative' },
  maxW: { maxWidth: 1400, margin: '0 auto', padding: '0 32px' },
  pill: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    padding: '6px 16px', borderRadius: 999,
    background: 'rgba(230, 30, 42, 0.08)', border: '1px solid rgba(230, 30, 42, 0.2)',
    marginBottom: 16,
  },
  pillText: { fontSize: 11, fontWeight: 800, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#E61E2A' },
  h2: { fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(32px, 4vw, 46px)', fontWeight: 850, color: '#0F172A', letterSpacing: '-0.03em', margin: '0 0 12px' },
  subText: { fontSize: 16, color: 'rgba(15, 23, 42, 0.65)', fontWeight: 400, lineHeight: 1.6, margin: 0 },
};

/* Modern SaaS Hover Card */
const SaaSCard = ({ style, children, onClick }) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...style,
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 20px 40px rgba(0,0,0,0.06), 0 0 0 1.5px #E61E2A'
          : '0 8px 24px rgba(0,0,0,0.03), 0 1px 2px rgba(0,0,0,0.02)',
        transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
        cursor: 'pointer',
      }}
    >
      {children}
    </div>
  );
};

const HomeContent = ({ activeTab, setTo, setActiveTab }) => {
  const currentTab = STATIC_CONTENT[activeTab] || STATIC_CONTENT.flights;
  const scrollRef = useRef(null);

  const handleDestinationClick = (dest) => {
    if (activeTab !== 'flights') setActiveTab('flights');
    setTo({ city: dest.city || dest.name, iata: dest.iata || 'IXC', name: dest.name || dest.city });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollCarousel = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
    }
  };

  return (
    <div style={{ background: '#FFFFFF', color: '#0F172A', fontFamily: "'Outfit', 'Inter', sans-serif" }}>
      
      {/* ══════════════════════════════════════════
          SECTION 1 — Trending & Popular Routes
      ══════════════════════════════════════════ */}
      <section style={S.section}>
        <div style={S.maxW}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 44, flexWrap: 'wrap', gap: 20 }}>
            <div>
              <div style={S.pill}>
                <TrendingUp size={14} color="#60A5FA" />
                <span style={S.pillText}>Live Trending Fares</span>
              </div>
              <h2 style={S.h2}>{currentTab.destTitle}</h2>
              <p style={S.subText}>{currentTab.destSub}</p>
            </div>

            {/* Controls */}
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                onClick={() => scrollCarousel(-1)}
                style={{
                  width: 44, height: 44, borderRadius: '14px',
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)',
                  color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.3)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => scrollCarousel(1)}
                style={{
                  width: 44, height: 44, borderRadius: '14px',
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)',
                  color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.3)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Swipe Carousel */}
          <div
            ref={scrollRef}
            style={{
              display: 'flex', gap: 24, overflowX: 'auto', paddingBottom: 24,
              scrollSnapType: 'x mandatory', scrollbarWidth: 'none',
            }}
          >
            {currentTab.destinations.map((dest, i) => (
              <div key={i} style={{ minWidth: 330, flex: '0 0 330px', scrollSnapAlign: 'start' }}>
                <SaaSCard
                  onClick={() => handleDestinationClick(dest)}
                  style={{
                    position: 'relative', height: 400, borderRadius: 24, overflow: 'hidden',
                    background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)',
                  }}
                >
                  <img
                    src={dest.img} alt={dest.city || dest.name}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/f1f5f9/0f172a?text=Destination'; }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0.45) 50%, transparent 100%)' }} />

                  {/* Top Badge */}
                  <div style={{ position: 'absolute', top: 18, left: 18 }}>
                    <span
                      style={{
                        background: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(230,30,42,0.2)',
                        color: '#E61E2A',
                        fontSize: 11,
                        fontWeight: 750,
                        padding: '6px 14px',
                        borderRadius: '999px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                      }}
                    >
                      {dest.badge || '🔥 Trending'}
                    </span>
                  </div>

                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24 }}>
                    <div style={{ fontSize: 11, fontWeight: 750, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#E61E2A', marginBottom: 4 }}>
                      Verified Route
                    </div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 26, fontWeight: 800, color: '#0F172A', marginBottom: 16 }}>
                      {dest.city || dest.name}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14, borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                      <div>
                        <div style={{ fontSize: 10, color: 'rgba(15,23,42,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Fares Starting At</div>
                        <div style={{ fontSize: 20, fontWeight: 850, color: '#E61E2A', marginTop: 2 }}>₹{dest.price}</div>
                      </div>
                      <div style={{ padding: '10px 14px', borderRadius: '12px', background: '#E61E2A', display: 'flex', alignItems: 'center', gap: 6, color: '#FFFFFF', fontSize: '12px', fontWeight: 750, boxShadow: '0 4px 12px rgba(230,30,42,0.2)' }}>
                        <span>Book</span>
                        <ArrowRightLeft size={14} />
                      </div>
                    </div>
                  </div>
                </SaaSCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 2 — Premier Airline Partners & Ratings
      ══════════════════════════════════════════ */}
      <section style={{ ...S.section, background: '#FFFFFF', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
        <div style={S.maxW}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div style={S.pill}>
              <span style={S.pillText}>Carrier Trust Score</span>
            </div>
            <h2 style={S.h2}>{currentTab.actTitle}</h2>
            <p style={{ ...S.subText, maxWidth: 540, margin: '0 auto' }}>{currentTab.actSub}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {currentTab.activities.map((act, i) => (
              <SaaSCard
                key={i}
                style={{
                  position: 'relative', borderRadius: 22, overflow: 'hidden',
                  background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)',
                  padding: 24, display: 'flex', flexDirection: 'column', gap: 16,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{
                    background: 'rgba(230, 30, 42, 0.08)', border: '1px solid rgba(230, 30, 42, 0.2)',
                    color: '#E61E2A', fontSize: 10, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase',
                    padding: '5px 12px', borderRadius: 999,
                  }}>
                    {act.tag}
                  </span>

                  {/* Rating Visual */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(0,0,0,0.03)', padding: '4px 10px', borderRadius: 999 }}>
                    <Star size={13} fill="#FACC15" color="#FACC15" />
                    <span style={{ fontSize: 12, fontWeight: 800, color: '#0F172A' }}>{act.rating || '4.8'}</span>
                    <span style={{ fontSize: 11, color: 'rgba(15,23,42,0.5)' }}>({act.reviews || '1.2k'})</span>
                  </div>
                </div>

                <div style={{ height: 160, borderRadius: 16, overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={act.img} alt={act.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/f1f5f9/0f172a?text=Partner'; }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(255,255,255,0.7) 0%, transparent 60%)' }} />
                </div>

                <div>
                  <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 800, color: '#0F172A', margin: '0 0 4px' }}>
                    {act.name}
                  </h3>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(15,23,42,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {act.city} • Direct Hub
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                    <span style={{ fontSize: 15, fontWeight: 800, color: '#E61E2A' }}>
                      Fares from ₹{act.price}
                    </span>
                    <span style={{ fontSize: 12, color: 'rgba(15,23,42,0.6)', fontWeight: 600 }}>Explore Flights →</span>
                  </div>
                </div>
              </SaaSCard>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 3 — Animated Counter Statistics
      ══════════════════════════════════════════ */}
      <section style={{ ...S.section, background: '#F8FAFC' }}>
        <div style={S.maxW}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {[
              { value: '2.5M+', label: 'Verified Global Bookings', Icon: Users, progress: '99%' },
              { value: '350+',  label: 'Direct Airline Partners',  Icon: Plane, progress: '100%' },
              { value: '4.5K+', label: 'Luxury Stays Curated',     Icon: Globe2, progress: '98%' },
              { value: '24/7',  label: 'Live Concierge Response',  Icon: Headphones, progress: '< 2m' },
            ].map((stat, i) => (
              <div
                key={i}
                style={{
                  background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.05)',
                  borderRadius: 24, padding: '36px 28px', transition: 'all 0.3s',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(230,30,42,0.3)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(230,30,42,0.04)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.05)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.02)'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 16, background: 'rgba(230, 30, 42, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#E61E2A' }}>
                    <stat.Icon size={24} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#10B981', background: 'rgba(16, 185, 129, 0.08)', padding: '4px 10px', borderRadius: 999 }}>
                    Score {stat.progress}
                  </span>
                </div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 42, fontWeight: 850, color: '#0F172A', lineHeight: 1, marginBottom: 8 }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(15,23,42,0.5)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 4 — Traveler Testimonials & Ratings
      ══════════════════════════════════════════ */}
      <section style={{ ...S.section, background: '#FFFFFF', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
        <div style={S.maxW}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div style={S.pill}>
              <span style={S.pillText}>Verified Reviews</span>
            </div>
            <h2 style={S.h2}>What Global Professionals Say</h2>
            <p style={S.subText}>Unfiltered feedback from frequent business & luxury travelers.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
            {[
              { name: "Ananya Sharma", role: "VP Engineering, TechCorp", text: "FlyAnyTrip completely upgraded how our executive team travels. Clean UX, zero hidden pricing, and instant ticket issue.", rating: 5 },
              { name: "Rahul Malhotra", role: "Managing Director, Apex Labs", text: "The live concierge team is worth its weight in gold. Rerouted my international flight in minutes during weather delays.", rating: 5 },
              { name: "Priya Patel", role: "Principal Design Architect", text: "Best UI flow in the industry. Kayak and Skyscanner feel clunky compared to the smooth booking experience here.", rating: 5 }
            ].map((t, i) => (
              <div
                key={i}
                style={{
                  background: '#F8FAFC',
                  border: '1px solid rgba(0,0,0,0.05)',
                  borderRadius: 24, padding: 32,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                }}
              >
                <div style={{ display: 'flex', gap: 4, marginBottom: 18 }}>
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} size={15} fill="#FACC15" color="#FACC15" />
                  ))}
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(15, 23, 42, 0.75)', marginBottom: 26 }}>
                  "{t.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, borderTop: '1px solid rgba(0, 0, 0, 0.06)', paddingTop: 18 }}>
                  <div style={{ width: 42, height: 42, borderRadius: '50%', background: '#E61E2A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', fontWeight: 800, fontSize: 16 }}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: '#0F172A' }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: 'rgba(15,23,42,0.5)', marginTop: 2 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Happy Customers Showcase */}
      <HappyCustomers />

    </div>
  );
};

export default HomeContent;
