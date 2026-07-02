/*
 * Flyanytrip — LandingTimeline
 * "Your Journey, Your Way" section:
 *   - Left side: clean white background with lightly translucent text
 *   - Right side: pure white snowy mountain peaks (no trees, just white peaks)
 *   - Icons ABOVE mountains (not overlapped), with labels on top
 *   - Dotted pathway BELOW the icon circles
 *   - Animated airplane moving along the dotted path
 *
 * Icon layout (left→right, ascending arc):
 *   Search (🔍) → Book (📖) → Fly (✈) → Stay (🛏) → Experiences (📷) → Memories (❤)
 *   All white circles with red icons, except Memories = red circle with white heart
 */

import React from 'react';
import { ArrowRight } from 'lucide-react';

/*
 * Pure white snowy mountain peaks — NO trees, just white/grey rocky peaks.
 * photo-1506905925346 = sharp snowy Alpine peaks
 * photo-1483728642387 = white Himalayan peaks
 */
const MOUNTAIN_PRIMARY = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2800&auto=format&fit=crop';
const MOUNTAIN_FALLBACK = 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=2800&auto=format&fit=crop';

/*
 * SVG Path: curves from bottom-left upward to top-right.
 * Icons sit ABOVE this path; mountains sit BELOW.
 * The path goes through red dots below each icon circle.
 */
const PATH_D = 'M 55,295 C 100,295 130,310 155,305 C 195,296 230,230 265,200 C 295,172 330,232 365,232 C 405,232 435,175 465,158 C 495,140 535,170 575,155 C 610,142 640,175 670,165 C 700,155 725,128 745,118 C 775,104 810,148 840,135 C 858,127 870,98 880,78';

/* ── Custom SVG Icons ── */

/* Search: magnifying glass (red stroke on white) */
const IconSearch = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#E53935" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <line x1="16.5" y1="16.5" x2="21" y2="21" />
  </svg>
);

/* Book: open book (red stroke on white) */
const IconBook = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#E53935" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
);

/* Fly: airplane (red filled) */
const IconFly = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="#E53935">
    <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
  </svg>
);

/* Stay: bed (red stroke on white) */
const IconStay = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#E53935" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 4v16" />
    <path d="M2 8h18a2 2 0 0 1 2 2v10" />
    <path d="M2 17h20" />
    <path d="M6 8v9" />
  </svg>
);

/* Experiences: camera (red filled) */
const IconExperiences = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#E53935" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
);

/* Memories: white heart on red circle */
const IconMemories = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

/*
 * Node positions:
 *   - cardX/cardY = center of the icon circle (ABOVE the path)
 *   - pathX/pathY = red dot ON the dotted path (BELOW the circle)
 *   - Labels go ABOVE the circle
 *   - Dashed red line connects circle bottom to path dot
 *   - Mountains appear BELOW the path
 */
const NODES = [
  { id: 'search',      label: 'Search',      Icon: IconSearch,      cx: 155, cy: 205, px: 155, py: 305, solid: false },
  { id: 'book',        label: 'Book',        Icon: IconBook,        cx: 265, cy: 100, px: 265, py: 200, solid: false },
  { id: 'fly',         label: 'Fly',         Icon: IconFly,         cx: 465, cy: 55,  px: 465, py: 158, solid: false },
  { id: 'stay',        label: 'Stay',        Icon: IconStay,        cx: 575, cy: 48,  px: 575, py: 155, solid: false },
  { id: 'experiences', label: 'Experiences', Icon: IconExperiences, cx: 745, cy: 15,  px: 745, py: 118, solid: false },
  { id: 'memories',    label: 'Memories',    Icon: IconMemories,    cx: 880, cy: 55,  px: 880, py: 78,  solid: true  },
];

/* ── Single node component ── */
const NodeComponent = ({ node }) => {
  const { label, Icon, cx, cy, px, py, solid } = node;
  const r = solid ? 42 : 36;

  return (
    <g style={{ cursor: 'pointer' }}>
      {/* Dashed red connector: circle bottom → path dot */}
      {!solid && (
        <line
          x1={cx} y1={cy + r}
          x2={px} y2={py}
          stroke="#E53935"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
      )}

      {/* Red dot ON the dotted path */}
      <circle
        cx={px} cy={py} r={6}
        fill={solid ? '#E53935' : '#ffffff'}
        stroke="#E53935"
        strokeWidth="2.5"
      />

      {/* Label ABOVE the icon circle */}
      <text
        x={cx}
        y={cy - r - 12}
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill="#1f2937"
        fontFamily="Poppins, sans-serif"
      >
        {label}
      </text>

      {/* Icon circle */}
      <foreignObject
        x={cx - r}
        y={cy - r}
        width={r * 2}
        height={r * 2}
        style={{ overflow: 'visible' }}
      >
        <div style={{
          width: r * 2,
          height: r * 2,
          borderRadius: '50%',
          background: solid ? '#E53935' : '#ffffff',
          border: solid ? 'none' : '1.5px solid rgba(0,0,0,0.08)',
          boxShadow: solid
            ? '0 10px 26px rgba(229,57,53,0.5)'
            : '0 10px 26px rgba(0,0,0,0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Icon />
        </div>
      </foreignObject>
    </g>
  );
};

const LandingTimeline = () => {
  const handleBookClick = () => {
    const el = document.getElementById('booking-widget');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ── CSS for mountain + translucent left overlay ── */}
      <style>{`
        .tl-mountain-wrap {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 75%;
          z-index: 0;
        }
        /* Misty white fog at bottom of mountains */
        .tl-mountain-wrap::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 45%;
          background: linear-gradient(
            to top,
            rgba(255,255,255,0.95) 0%,
            rgba(255,255,255,0.7) 35%,
            rgba(255,255,255,0.3) 65%,
            rgba(255,255,255,0) 100%
          );
          z-index: 1;
          pointer-events: none;
        }
        /* Translucent frosted overlay on left side behind text */
        .tl-left-overlay {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 42%;
          z-index: 2;
          background: rgba(255, 255, 255, 0.55);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          /* Soft fade on the right edge so it blends into the mountains */
          mask-image: linear-gradient(to right, black 70%, transparent 100%);
          -webkit-mask-image: linear-gradient(to right, black 70%, transparent 100%);
        }
      `}</style>

      <section style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: 580,
        background: '#ffffff',
        fontFamily: "'Poppins', 'Outfit', sans-serif",
      }}>

        {/* ── Snow mountains across FULL width ── */}
        <div className="tl-mountain-wrap">
          <img
            src={MOUNTAIN_PRIMARY}
            alt="White snow mountain peaks"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 30%',
              filter: 'grayscale(100%) brightness(155%) contrast(130%)',
            }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = MOUNTAIN_FALLBACK;
            }}
          />
        </div>

        {/* ── Translucent frosted overlay on left side ── */}
        <div className="tl-left-overlay" />

        {/* ── Subtle red accent line at the very bottom ── */}
        <div style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          height: 3,
          background: '#E53935',
          zIndex: 5,
        }} />

        {/* ── Main content container: 2-column grid ── */}
        <div style={{
          position: 'relative', zIndex: 10,
          maxWidth: 1300, margin: '0 auto',
          padding: '75px 32px 85px',
          display: 'grid',
          gridTemplateColumns: '1fr 1.85fr',
          gap: 36,
          alignItems: 'center',
        }}>

          {/* ── Left Column: clean white ground, lightly translucent text ── */}
          <div style={{ maxWidth: 440 }}>
            {/* Red pill tag */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#fde8e8', color: '#d32f2f',
              padding: '6px 14px', borderRadius: 999,
              fontSize: 11, fontWeight: 700, letterSpacing: '0.04em',
              marginBottom: 20, textTransform: 'uppercase',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#d32f2f' }} />
              YOUR JOURNEY, YOUR WAY
            </div>

            {/* Main heading — lightly translucent */}
            <h2 style={{
              fontSize: 'clamp(26px, 3.2vw, 42px)',
              fontWeight: 900,
              color: 'rgba(26, 26, 26, 0.82)',
              margin: '0 0 18px',
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              textTransform: 'uppercase',
            }}>
              WE MAKE EVERY TRIP<br />
              SIMPLE, SMART &amp;{' '}
              <span style={{ color: 'rgba(229, 57, 53, 0.88)' }}>STRESS-FREE.</span>
            </h2>

            {/* Description — lightly translucent */}
            <p style={{
              fontSize: 14.5,
              color: 'rgba(85, 85, 85, 0.78)',
              lineHeight: 1.66,
              marginBottom: 32,
            }}>
              From searching flights to creating unforgettable memories, FlyAnyTrip helps you travel better with transparent pricing seamless booking.
            </p>

            {/* CTA button */}
            <button
              onClick={handleBookClick}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 14,
                padding: '8px 8px 8px 24px',
                borderRadius: 999,
                border: '1.5px solid #d1d5db',
                background: '#ffffff',
                cursor: 'pointer',
                fontSize: 14.5,
                fontWeight: 600,
                color: 'rgba(26, 26, 26, 0.82)',
                boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
                transition: 'all 0.2s ease',
                fontFamily: "'Poppins', sans-serif",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#1a1a1a';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#d1d5db';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.06)';
              }}
            >
              <span>Book You Trip Now</span>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                border: '1px solid #e5e7eb',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'rgba(26, 26, 26, 0.82)',
              }}>
                <ArrowRight size={16} />
              </div>
            </button>
          </div>

          {/* ── Right Column: SVG with icons → dotted path → mountains behind ── */}
          <div style={{ position: 'relative', width: '100%' }}>
            <svg
              viewBox="0 0 940 380"
              style={{ width: '100%', overflow: 'visible', display: 'block' }}
            >
              {/* Path definition for animateMotion */}
              <defs>
                <path id="journey-path" d={PATH_D} />
              </defs>

              {/* The visible dotted journey path */}
              <path
                d={PATH_D}
                fill="none"
                stroke="#222222"
                strokeWidth="2.5"
                strokeDasharray="5 8"
                strokeLinecap="round"
              />

              {/* ── Animated massive 3D ultra-realistic right-facing airliner moving along path ── */}
              <g>
                <animateMotion
                  dur="11s"
                  repeatCount="indefinite"
                  rotate="0"
                  keyPoints="0;1"
                  keyTimes="0;1"
                  calcMode="linear"
                >
                  <mpath href="#journey-path" />
                </animateMotion>
                <image
                  href="/assets/realistic-plane-right.png"
                  width="380"
                  height="190"
                  x="-190"
                  y="-95"
                  style={{ filter: 'drop-shadow(0 18px 32px rgba(0,0,0,0.50))' }}
                />
              </g>

              {/* Journey step icon nodes (rendered ABOVE the path) */}
              {NODES.map((node) => (
                <NodeComponent key={node.id} node={node} />
              ))}
            </svg>
          </div>

        </div>
      </section>
    </>
  );
};

export default LandingTimeline;
