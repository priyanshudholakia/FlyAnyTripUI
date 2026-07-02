/*
 * Flyanytrip — LandingNavbar (Redesigned)
 * Fixed top navbar: stacked logo | centered links | red "Book Now →" pill
 * Transparent over hero → glassmorphism on scroll.
 * Auth modals preserved from original implementation.
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight, ShieldCheck, UserCircle2, CreditCard } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/* ── Auth Modal (identical logic to Navbar.jsx) ── */
const AuthModal = ({ isOpen, onClose, type = 'personal' }) => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState('');
  const [password, setPassword] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [authMode, setAuthMode] = useState('signup');

  if (!isOpen) return null;
  const isBusiness = type === 'business';

  const handleContinue = async () => {
    if (!inputValue.trim()) { setError('Please enter your details'); return; }
    if (authMode === 'login' && !password.trim()) { setError('Please enter your password'); return; }
    setIsLoading(true); setError('');
    try {
      if (isBusiness) {
        const agents = JSON.parse(localStorage.getItem('registeredAgents') || '{}');
        if (authMode === 'login') {
          if (agents[inputValue] && agents[inputValue].password !== password) {
            setError('Invalid credentials'); setIsLoading(false); return;
          }
        } else {
          agents[inputValue] = { agencyName: inputValue.split('@')[0], email: inputValue, password: password || '123456', status: 'pending', joinedAt: new Date().toISOString() };
          localStorage.setItem('registeredAgents', JSON.stringify(agents));
        }
      }
      await new Promise(r => setTimeout(r, 800));
      let name = inputValue.split('@')[0] || inputValue;
      name = name.charAt(0).toUpperCase() + name.slice(1);
      login({ name: isBusiness ? `${name} (Agent)` : name, email: inputValue.includes('@') ? inputValue : `${inputValue}@example.com`, phone: !inputValue.includes('@') ? inputValue : '', role: isBusiness ? 'agent' : 'user', isAgent: isBusiness });
      onClose();
    } catch { setError('An error occurred'); } finally { setIsLoading(false); }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative w-full max-w-[440px] bg-white rounded-3xl shadow-2xl border border-black/5 overflow-hidden">
        <div className={`h-2.5 w-full ${isBusiness ? 'bg-amber-500' : 'bg-[#E53935]'}`} />
        <button onClick={onClose} className="absolute top-6 right-6 w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-black/40 hover:text-black hover:bg-black/10 transition-colors z-10"><X size={18} /></button>
        <div className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isBusiness ? 'bg-amber-500/10 text-amber-500' : 'bg-[#E53935]/10 text-[#E53935]'}`}>
              {isBusiness ? <ShieldCheck size={26} /> : <UserCircle2 size={26} />}
            </div>
            <div>
              <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full ${isBusiness ? 'bg-amber-500/10 text-amber-500' : 'bg-[#E53935]/10 text-[#E53935]'}`}>{isBusiness ? 'B2B Portal' : 'Traveler Portal'}</span>
              <h3 className="text-[20px] font-black tracking-tight text-gray-900 mt-1">{isBusiness ? 'Agent Login / Register' : 'Sign In / Register'}</h3>
            </div>
          </div>
          <div className="flex bg-black/[0.04] p-1 rounded-xl mb-6">
            {['signup', 'login'].map(m => (
              <button key={m} type="button" onClick={() => setAuthMode(m)} className={`flex-1 py-2 text-[12px] font-black uppercase tracking-wider rounded-lg transition-all ${authMode === m ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-900/40 hover:text-gray-900'}`}>{m === 'signup' ? 'Quick Register' : 'Existing Login'}</button>
            ))}
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1.5">{isBusiness ? 'Agency ID / Email / Phone' : 'Mobile Number or Email'}</label>
              <div className={`flex items-center border-2 rounded-2xl overflow-hidden bg-white ${isFocused ? 'border-[#E53935] ring-4 ring-[#E53935]/10' : 'border-black/10'}`}>
                <input type="text" value={inputValue} onChange={e => { setInputValue(e.target.value); setError(''); }} onFocus={() => setIsFocused(true)} onBlur={() => setIsFocused(false)} placeholder={isBusiness ? 'e.g. AGT-8821 or agency@domain.com' : 'e.g. +91 98765 43210'} className="w-full py-3.5 px-4 text-[14px] font-bold text-gray-900 placeholder:text-black/30 placeholder:font-normal focus:outline-none" />
              </div>
            </div>
            {authMode === 'login' && (
              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1.5">Password / PIN</label>
                <div className={`flex items-center border-2 rounded-2xl overflow-hidden bg-white ${isPasswordFocused ? 'border-[#E53935] ring-4 ring-[#E53935]/10' : 'border-black/10'}`}>
                  <input type="password" value={password} onChange={e => { setPassword(e.target.value); setError(''); }} onFocus={() => setIsPasswordFocused(true)} onBlur={() => setIsPasswordFocused(false)} placeholder="Enter your password" className="w-full py-3.5 px-4 text-[14px] font-bold text-gray-900 placeholder:text-black/30 placeholder:font-normal focus:outline-none" />
                </div>
              </div>
            )}
            {error && <p className="text-[#E53935] text-[12px] font-bold bg-[#E53935]/5 p-3 rounded-xl border border-[#E53935]/10">{error}</p>}
            <button onClick={handleContinue} disabled={isLoading} className={`w-full py-4 rounded-2xl font-black text-[14px] uppercase tracking-widest text-white shadow-lg transition-all flex items-center justify-center gap-2 mt-2 ${isBusiness ? 'bg-amber-500 hover:bg-amber-600' : 'bg-[#E53935] hover:bg-[#c62828]'} disabled:opacity-50`}>
              {isLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><span>{authMode === 'login' ? 'Login' : 'Continue'}</span><ArrowRight size={16} /></>}
            </button>
          </div>
        </div>
        <div className="bg-black/[0.02] border-t border-black/5 px-8 py-4 text-center">
          <p className="text-[11px] text-gray-500">By proceeding you agree to our <a href="#" className="underline font-bold text-gray-900">Terms</a> and <a href="#" className="underline font-bold text-gray-900">Privacy Policy</a>.</p>
        </div>
      </motion.div>
    </div>
  );
};

/* ── Stacked Logo ── */
export const FlyAnyTripLogo = ({ dark = false }) => {
  const textColor = dark ? '#1a1a1a' : '#1a1a1a';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', fontFamily: "'Poppins', sans-serif" }}>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, alignItems: 'flex-start' }}>
        {/* small red airplane above "fly" */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#E53935" style={{ marginBottom: 1 }}>
          <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>
        </svg>
        <span style={{ fontSize: 17, fontWeight: 800, color: textColor, letterSpacing: '-0.02em', lineHeight: 1 }}>fly</span>
        <div style={{ lineHeight: 1 }}>
          <span style={{ fontSize: 17, fontWeight: 800, color: '#E53935', letterSpacing: '-0.02em' }}>any</span>
          <span style={{ fontSize: 17, fontWeight: 800, color: textColor, letterSpacing: '-0.02em' }}>trip</span>
        </div>
      </div>
    </div>
  );
};

/* ── Main LandingNavbar ── */
const LandingNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isB2CModalOpen, setIsB2CModalOpen] = useState(false);
  const [isB2BModalOpen, setIsB2BModalOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home',         href: '#hero',         active: true  },
    { label: 'Services',     href: '#services',     active: false },
    { label: 'About Us',     href: '#about',        active: false },
    { label: 'Blog',         href: '/blog',         active: false },
    { label: 'Testimonials', href: '#testimonials', active: false },
  ];

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else navigate(href);
  };

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        height: 70,
        background: scrolled ? 'rgba(255,255,255,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
        boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.10)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : 'none',
        transition: 'all 0.35s ease',
        fontFamily: "'Poppins', sans-serif",
      }}>
        <div style={{
          maxWidth: 1280, margin: '0 auto',
          padding: '0 32px', height: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* ── Logo ── */}
          <Link to="/" style={{ textDecoration: 'none' }}>
            <FlyAnyTripLogo dark={scrolled} />
          </Link>

          {/* ── Center Nav Links ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 36 }} className="hidden md:flex">
            {navLinks.map(({ label, href, active }) => (
              <button key={label} onClick={() => handleNavClick(href)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontSize: 14,
                  fontWeight: active ? 700 : 500,
                  color: scrolled
                    ? (active ? '#1a1a1a' : '#555')
                    : (active ? '#ffffff' : 'rgba(255,255,255,0.8)'),
                  padding: '4px 0', fontFamily: "'Poppins', sans-serif",
                  transition: 'color 0.2s',
                  borderBottom: active ? `2px solid ${scrolled ? '#E53935' : '#ffffff'}` : '2px solid transparent',
                  paddingBottom: 6,
                }}
                onMouseEnter={e => e.currentTarget.style.color = scrolled ? '#E53935' : '#ffffff'}
                onMouseLeave={e => e.currentTarget.style.color = scrolled ? (active ? '#1a1a1a' : '#555') : (active ? '#ffffff' : 'rgba(255,255,255,0.8)')}
              >
                {label}
              </button>
            ))}
          </div>

          {/* ── Right: Account + Book Now ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* User account button */}
            {user ? (
              <div style={{ position: 'relative' }}>
                <button onClick={() => setIsAccountOpen(!isAccountOpen)} style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '6px 14px 6px 6px', borderRadius: 999,
                  border: `1px solid ${scrolled ? 'rgba(229,57,53,0.2)' : 'rgba(255,255,255,0.4)'}`,
                  background: scrolled ? 'rgba(229,57,53,0.04)' : 'rgba(255,255,255,0.15)',
                  cursor: 'pointer', fontFamily: "'Poppins', sans-serif",
                }}>
                  <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#E53935', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 13 }}>{user.initials}</div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: scrolled ? '#1a1a1a' : '#fff' }}>{(user.name || 'Traveler').split(' ')[0]}</span>
                </button>
                <AnimatePresence>
                  {isAccountOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setIsAccountOpen(false)} />
                      <motion.div initial={{ opacity: 0, y: 8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        style={{ position: 'absolute', top: 'calc(100% + 10px)', right: 0, width: 220, background: '#fff', borderRadius: 16, boxShadow: '0 20px 40px rgba(0,0,0,0.12)', border: '1px solid rgba(0,0,0,0.06)', padding: 8, zIndex: 50 }}>
                        <Link to="/profile" onClick={() => setIsAccountOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, textDecoration: 'none', color: '#1a1a1a', fontSize: 13, fontWeight: 600 }}
                          onMouseEnter={e => e.currentTarget.style.background = '#f9f9f9'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                          <UserCircle2 size={18} color="#E53935" /> My Profile
                        </Link>
                        <Link to="/my-bookings" onClick={() => setIsAccountOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, textDecoration: 'none', color: '#1a1a1a', fontSize: 13, fontWeight: 600 }}
                          onMouseEnter={e => e.currentTarget.style.background = '#f9f9f9'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                          <CreditCard size={18} color="#E53935" /> My Bookings
                        </Link>
                        <div style={{ height: 1, background: 'rgba(0,0,0,0.06)', margin: '4px 8px' }} />
                        <button onClick={() => { logout(); setIsAccountOpen(false); navigate('/'); }} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 10, width: '100%', border: 'none', background: 'transparent', cursor: 'pointer', color: '#E53935', fontSize: 13, fontWeight: 700 }}
                          onMouseEnter={e => e.currentTarget.style.background = '#fff5f5'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                          <X size={18} /> Sign Out
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button onClick={() => setIsB2CModalOpen(true)} style={{
                background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600,
                color: scrolled ? '#555' : 'rgba(255,255,255,0.85)',
                display: 'flex', alignItems: 'center', gap: 6,
                fontFamily: "'Poppins', sans-serif",
              }}>
                <UserCircle2 size={18} color={scrolled ? '#E53935' : '#fff'} /> Login
              </button>
            )}

            {/* Book Now pill */}
            <button
              onClick={() => {
                if (!user) { setIsB2CModalOpen(true); return; }
                const el = document.getElementById('booking-widget');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                background: '#E53935', color: '#fff', border: 'none', borderRadius: 999,
                padding: '10px 22px', fontSize: 14, fontWeight: 700, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 6,
                boxShadow: '0 4px 16px rgba(229,57,53,0.40)',
                transition: 'all 0.2s', fontFamily: "'Poppins', sans-serif", whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#c62828'; e.currentTarget.style.transform = 'scale(1.04)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#E53935'; e.currentTarget.style.transform = 'scale(1)'; }}
            >
              Book Now <ArrowRight size={15} />
            </button>

            {/* Hamburger (mobile) */}
            <button className="flex md:hidden" onClick={() => setMobileOpen(!mobileOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              {mobileOpen
                ? <X size={24} color={scrolled ? '#1a1a1a' : '#fff'} />
                : <Menu size={24} color={scrolled ? '#1a1a1a' : '#fff'} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              style={{ background: '#fff', borderTop: '1px solid rgba(0,0,0,0.06)', overflow: 'hidden' }}>
              <div style={{ padding: '12px 24px 20px', display: 'flex', flexDirection: 'column', gap: 2 }}>
                {navLinks.map(l => (
                  <button key={l.label} onClick={() => handleNavClick(l.href)} style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', padding: '11px 0', fontSize: 15, fontWeight: l.active ? 700 : 500, color: '#1a1a1a', borderBottom: '1px solid rgba(0,0,0,0.05)', fontFamily: "'Poppins', sans-serif" }}>
                    {l.label}
                  </button>
                ))}
                <button onClick={() => { setMobileOpen(false); setIsB2CModalOpen(true); }} style={{ background: '#E53935', color: '#fff', border: 'none', borderRadius: 999, padding: '12px 24px', fontSize: 14, fontWeight: 700, cursor: 'pointer', marginTop: 10, fontFamily: "'Poppins', sans-serif" }}>
                  Book Now →
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Auth Modals */}
      <AnimatePresence>
        {isB2CModalOpen && <AuthModal isOpen={isB2CModalOpen} onClose={() => setIsB2CModalOpen(false)} type="personal" />}
        {isB2BModalOpen && <AuthModal isOpen={isB2BModalOpen} onClose={() => setIsB2BModalOpen(false)} type="business" />}
      </AnimatePresence>
    </>
  );
};

export { AuthModal };
export default LandingNavbar;
