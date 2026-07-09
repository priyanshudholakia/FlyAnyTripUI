/*
 * Flyanytrip
 * Authors: Gaurav Thakur, Milan Pandavadara
 *
 * Site-wide footer — redesigned to match the cinematic dark-red mountain theme.
 * Layout:
 *   ┌── Brand col ── Travel Services ── Holiday Deals ── Support ── Company ──┐
 *   │  Logo + tagline + social icons   (4 link columns with red underline)     │
 *   ├─────────────────────────────────────────────────────────────────────────┤
 *   │  App-download bar  (phone icon | App Store | Google Play)               │
 *   └─────────────────────────────────────────────────────────────────────────┘
 */

import React from 'react';

/* ── Social icon SVGs ── */
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const XIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#111" />
  </svg>
);
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
  </svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);
const AppleIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);
const PlayStoreIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M3 20.5v-17c0-.83 1-.9 1.37-.44L19.63 11.5c.4.33.4.96 0 1.29L4.37 20.94C4 21.4 3 21.33 3 20.5z" />
  </svg>
);

/* ── Link column data ── */
const COLUMNS = [
  {
    title: 'Travel Services',
    links: ['Flights', 'Hotels', 'Trains', 'Bus Tickets', 'Tour Packages', 'Car Rentals', 'Cab Booking'],
  },
  {
    title: 'Holiday Deals',
    links: ['International Tours', 'Domestic Tours', 'Honeymoon', 'Adventure', 'Family Holidays', 'Beach Packages'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'Contact Us', 'Refund Policy', 'Cancel Booking', 'PNR Status', "FAQ's"],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Press', 'Blog', 'Partners', 'Investors'],
  },
];

const SOCIALS = [
  { Icon: FacebookIcon,  label: 'Facebook'  },
  { Icon: InstagramIcon, label: 'Instagram' },
  { Icon: XIcon,         label: 'X'         },
  { Icon: YoutubeIcon,   label: 'YouTube'   },
  { Icon: LinkedinIcon,  label: 'LinkedIn'  },
];

/* ─────────────────────────── Footer ─────────────────────────── */
const Footer = () => (
  <footer
    id="site-footer"
    style={{
      position: 'relative',
      backgroundImage: 'url(/footer-bg.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'local',
      fontFamily: "'Poppins', 'Outfit', sans-serif",
      overflow: 'hidden',
    }}
  >
    {/* Dark overlay so text stays readable over the image */}
    <div
      aria-hidden="true"
      style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(10,2,2,0.45) 0%, rgba(10,2,2,0.30) 40%, rgba(10,2,2,0.65) 100%)',
        zIndex: 0,
      }}
    />


    {/* ─────────────────── Main content ─────────────────── */}
    <div style={{ position: 'relative', zIndex: 2, maxWidth: 1280, margin: '0 auto', padding: '56px 40px 32px' }}>

      {/* ── 5-column grid ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.8fr 1fr 1fr 1fr 1fr',
        gap: '40px',
        marginBottom: 40,
      }}>

        {/* Brand column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Logo image */}
          <img
            src="/logos/logo.png"
            alt="FlyAnyTrip"
            style={{ height: 40, width: 'auto', objectFit: 'contain', display: 'block' }}
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/160x40/1a1a2e/ffffff?text=FlyAnyTrip'; }}
          />

          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, lineHeight: 1.7, maxWidth: 240 }}>
            India's complete travel platform — Flights, Hotels, Trains, Tour Packages &amp; Holiday Deals.
            Trusted by 5 million+ travellers.
          </p>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {SOCIALS.map(({ Icon, label }) => (
              <button
                key={label}
                aria-label={label}
                style={{
                  width: 36, height: 36, borderRadius: '50%',
                  border: '1.5px solid rgba(255,255,255,0.18)',
                  background: 'rgba(255,255,255,0.06)',
                  color: 'rgba(255,255,255,0.7)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#E53935'; e.currentTarget.style.borderColor = '#E53935'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {COLUMNS.map(({ title, links }) => (
          <div key={title} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h4 style={{
              color: '#fff', fontSize: 14, fontWeight: 700,
              margin: '0 0 6px',
              paddingBottom: 8,
              borderBottom: '2px solid #E53935',
              display: 'inline-block',
            }}>
              {title}
            </h4>
            {links.map(link => (
              <a
                key={link}
                href="#"
                style={{
                  color: 'rgba(255,255,255,0.55)', fontSize: 13, textDecoration: 'none',
                  transition: 'color 0.18s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
              >
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>

      {/* ── App download bar ── */}
      <div style={{
        background: 'rgba(30,10,8,0.82)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 16,
        padding: '20px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 20,
      }}>
        {/* Left: phone + text */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{
            width: 48, height: 48, borderRadius: '50%',
            background: '#E53935',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <PhoneIcon />
          </div>
          <div>
            <div style={{ color: '#fff', fontSize: 15, fontWeight: 700 }}>
              Download the <span style={{ color: '#E53935' }}>FlyAnyTrip</span> App
            </div>
            <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12, marginTop: 2 }}>
              Exclusive app-only deals + offline access to tickets
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 44, background: 'rgba(255,255,255,0.12)', flexShrink: 0 }} />

        {/* Store buttons */}
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          {/* App Store */}
          <a
            href="#"
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 10, padding: '10px 20px',
              textDecoration: 'none', color: '#fff',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
          >
            <AppleIcon />
            <div>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em' }}>Download on the</div>
              <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.2 }}>App Store</div>
            </div>
          </a>

          {/* Google Play */}
          <a
            href="#"
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 10, padding: '10px 20px',
              textDecoration: 'none', color: '#fff',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
          >
            <PlayStoreIcon />
            <div>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em' }}>GET IT ON</div>
              <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.2 }}>Google Play</div>
            </div>
          </a>
        </div>
      </div>

      {/* ── Copyright bar ── */}
      <div style={{
        marginTop: 24,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 8,
        color: 'rgba(255,255,255,0.25)', fontSize: 12,
        borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: 20,
      }}>
        <span>© 2026 FlyAnyTrip. All rights reserved.</span>
        <div style={{ display: 'flex', gap: 24 }}>
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
            <a key={item} href="#" style={{ color: 'rgba(255,255,255,0.25)', textDecoration: 'none', transition: 'color 0.18s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.25)'}
            >{item}</a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
