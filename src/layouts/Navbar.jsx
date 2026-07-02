/*
 * Flyanytrip
 * Authors: Gaurav Thakur, Milan Pandavadara
 *
 * Sticky top navigation bar. On the home page, the search tab buttons
 * are hidden while the search card is in view, then smoothly slide in
 * once the user scrolls past it. On all other pages, tabs are always shown.
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, UserCircle2, Plane, Building2, Compass, FileText, Mail, Phone, ArrowRight, X, ShieldCheck, CheckCircle2, Bell, Home } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSearchContext } from '../context/SearchContext';
import LandingNavbar from '../features/landing/LandingNavbar';

// All tab identifiers used across the app
const TABS = [
  { id: 'flights', label: 'Flights', icon: Plane },
  { id: 'hotels', label: 'Hotels', icon: Building2 },
  { id: 'tours', label: 'Packages', icon: Compass },
  { id: 'visa', label: 'Visa', icon: FileText }
];

/**
 * Unified Auth Modal for both Personal (B2C) and Business (B2B) accounts.
 */
const AuthModal = ({ isOpen, onClose, type = 'personal' }) => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [password, setPassword] = useState('');
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [authMode, setAuthMode] = useState('signup'); // 'login' or 'signup'
  
  if (!isOpen) return null;
  const isBusiness = type === 'business';

  const handleContinue = async () => {
    if (!inputValue.trim()) {
      setError('Please enter your details');
      return;
    }
    if (authMode === 'login' && !password.trim()) {
      setError('Please enter your password');
      return;
    }
    setIsLoading(true);
    setError('');

    try {
      if (isBusiness) {
        if (authMode === 'login') {
          const storedAgents = JSON.parse(localStorage.getItem('registeredAgents') || '{}');
          if (storedAgents[inputValue]) {
            if (storedAgents[inputValue].password !== password) {
              setError('Invalid agency login credentials');
              setIsLoading(false);
              return;
            }
          }
        } else {
          const storedAgents = JSON.parse(localStorage.getItem('registeredAgents') || '{}');
          storedAgents[inputValue] = {
            agencyName: inputValue.split('@')[0],
            email: inputValue,
            password: password || '123456',
            status: 'pending',
            joinedAt: new Date().toISOString()
          };
          localStorage.setItem('registeredAgents', JSON.stringify(storedAgents));
        }
      }

      await new Promise(resolve => setTimeout(resolve, 800));
      let userName = inputValue.split('@')[0] || inputValue;
      userName = userName.charAt(0).toUpperCase() + userName.slice(1);
      
      login({
        name: isBusiness ? `${userName} (Agent)` : userName,
        email: inputValue.includes('@') ? inputValue : `${inputValue}@example.com`,
        phone: !inputValue.includes('@') ? inputValue : '',
        role: isBusiness ? 'agent' : 'user',
        isAgent: isBusiness
      });
      onClose();
    } catch (err) {
      setError('An error occurred during verification');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative w-full max-w-[440px] bg-white rounded-3xl shadow-2xl border border-black/5 overflow-hidden"
      >
        <div className={`h-2.5 w-full ${isBusiness ? 'bg-amber-500' : 'bg-brand-red'}`} />
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-black/40 hover:text-black hover:bg-black/10 transition-colors z-10"
        >
          <X size={18} />
        </button>

        <div className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isBusiness ? 'bg-amber-500/10 text-amber-500' : 'bg-brand-red/10 text-brand-red'}`}>
              {isBusiness ? <ShieldCheck size={26} /> : <UserCircle2 size={26} />}
            </div>
            <div>
              <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full ${isBusiness ? 'bg-amber-500/10 text-amber-500' : 'bg-brand-red/10 text-brand-red'}`}>
                {isBusiness ? 'B2B Portal' : 'Traveler Portal'}
              </span>
              <h3 className="text-[20px] font-black tracking-tight text-brand-black mt-1">
                {isBusiness ? 'Agent Login / Register' : 'Sign In / Register'}
              </h3>
            </div>
          </div>

          <div className="flex bg-black/[0.04] p-1 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => setAuthMode('signup')}
              className={`flex-1 py-2 text-[12px] font-black uppercase tracking-wider rounded-lg transition-all ${authMode === 'signup' ? 'bg-white text-brand-black shadow-sm' : 'text-brand-black/40 hover:text-brand-black'}`}
            >
              Quick Register
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-2 text-[12px] font-black uppercase tracking-wider rounded-lg transition-all ${authMode === 'login' ? 'bg-white text-brand-black shadow-sm' : 'text-brand-black/40 hover:text-brand-black'}`}
            >
              Existing Login
            </button>
          </div>

          <p className="text-[13px] text-brand-black/60 font-medium mb-6 leading-relaxed">
            {isBusiness 
              ? 'Enter your Agency ID, registered email, or mobile number to access exclusive trade fares and net B2B rates.'
              : 'Sign in or register with your phone number or email to manage bookings and unlock member-only flight & hotel discounts.'}
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-brand-black/70 uppercase tracking-wider mb-1.5">
                {isBusiness ? 'Agency ID / Email / Phone' : 'Mobile Number or Email'}
              </label>
              <div className={`relative flex items-center border-2 rounded-2xl transition-all duration-200 overflow-hidden bg-white ${isFocused ? (isBusiness ? 'border-amber-500 ring-4 ring-amber-500/10' : 'border-brand-red ring-4 ring-brand-red/10') : 'border-black/10 hover:border-black/20'}`}>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => { setInputValue(e.target.value); setError(''); }}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder={isBusiness ? 'e.g. AGT-8821 or agency@domain.com' : 'e.g. +91 98765 43210 or name@email.com'}
                  className="w-full py-3.5 px-4 text-[14px] font-bold text-brand-black placeholder:text-black/30 placeholder:font-normal focus:outline-none"
                />
              </div>
            </div>

            {authMode === 'login' && (
              <div className="animate-fadeIn">
                <label className="block text-[11px] font-bold text-brand-black/70 uppercase tracking-wider mb-1.5">
                  Password / PIN
                </label>
                <div className={`relative flex items-center border-2 rounded-2xl transition-all duration-200 overflow-hidden bg-white ${isPasswordFocused ? (isBusiness ? 'border-amber-500 ring-4 ring-amber-500/10' : 'border-brand-red ring-4 ring-brand-red/10') : 'border-black/10 hover:border-black/20'}`}>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    onFocus={() => setIsPasswordFocused(true)}
                    onBlur={() => setIsPasswordFocused(false)}
                    placeholder="Enter your password"
                    className="w-full py-3.5 px-4 text-[14px] font-bold text-brand-black placeholder:text-black/30 placeholder:font-normal focus:outline-none"
                  />
                </div>
              </div>
            )}

            {error && (
              <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-brand-red text-[12px] font-bold flex items-center gap-1.5 bg-brand-red/5 p-3 rounded-xl border border-brand-red/10">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red inline-block" />
                {error}
              </motion.div>
            )}

            <button
              onClick={handleContinue}
              disabled={isLoading}
              className={`w-full py-4 rounded-2xl font-black text-[14px] uppercase tracking-widest text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 mt-2 ${isBusiness ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/25' : 'bg-brand-red hover:bg-brand-red/90 shadow-brand-red/25'} disabled:opacity-50`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{authMode === 'login' ? 'Login to Dashboard' : 'Continue'}</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        </div>

        <div className="bg-black/[0.02] border-t border-black/5 px-8 py-4 text-center">
          <p className="text-[11px] text-brand-black/50 font-medium">
            By proceeding, you agree to FlyAnyTrip's <a href="#" className="underline font-bold text-brand-black">Terms of Service</a> and <a href="#" className="underline font-bold text-brand-black">Privacy Policy</a>.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

// Helper button inside the pill
const PillBtn = ({ active = false, onClick, children }) => (
  <button
    onClick={onClick}
    style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '7px 16px', borderRadius: 999, border: 'none', cursor: 'pointer',
      fontFamily: "'Outfit', sans-serif", fontSize: 13, fontWeight: 700,
      letterSpacing: '0.04em', textTransform: 'uppercase', transition: 'all 0.2s',
      background: active ? '#E61E2A' : 'transparent',
      color: active ? '#FFFFFF' : 'rgba(15, 23, 42, 0.75)',
      boxShadow: active ? '0 4px 12px rgba(230, 30, 42, 0.35)' : 'none',
    }}
  >
    {children}
  </button>
);

const Navbar = ({ activeTab, setActiveTab }) => {
  const { user, logout } = useAuth();
  useSearchContext();
  const navigate = useNavigate();
  const [showNavTabs, setShowNavTabs] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isB2CModalOpen, setIsB2CModalOpen] = useState(false);
  const [isB2BModalOpen, setIsB2BModalOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    if (!isHome) {
      setShowNavTabs(true);
      return;
    }

    const sentinel = document.getElementById('search-tabs');
    if (!sentinel) {
      setShowNavTabs(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowNavTabs(!entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0,
        rootMargin: '-64px 0px 0px 0px',
      }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isHome, location.pathname]);

  // On the home route, the new LandingNavbar handles everything
  if (isHome) return <LandingNavbar />;

  return (
    <>
      {false ? (
        <>
          <nav className="pill-nav">
            {/* Logo */}
            <Link to="/" style={{ display: 'flex', alignItems: 'center', marginRight: 10, flexShrink: 0 }}>
              <img
                src="/logos/logo.png" alt="FlyAnyTrip"
                style={{ height: 26, width: 'auto', opacity: 0.95 }}
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/120x26/ffffff/0f172a?text=FlyAnyTrip'; }}
              />
            </Link>

            {/* Divider */}
            <div style={{ width: 1, height: 22, background: 'rgba(15, 23, 42, 0.12)', margin: '0 8px', flexShrink: 0 }} />

            {/* HOME */}
            <PillBtn
              onClick={() => { setActiveTab('flights'); navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              <Home size={13} strokeWidth={2.5} /> Home
            </PillBtn>

            {/* TAB ITEMS */}
            {TABS.map((tab) => (
              <PillBtn
                key={tab.id}
                active={activeTab === tab.id}
                onClick={() => {
                  if (tab.id === 'visa') { window.open('https://askvisa.in', '_blank'); return; }
                  setActiveTab(tab.id);
                }}
              >
                <tab.icon size={13} strokeWidth={2.5} />
                {tab.label}
              </PillBtn>
            ))}
          </nav>

          {/* ACCOUNT & NOTIFICATION — FIXED TOP RIGHT CORNER */}
          <div style={{ position: 'fixed', top: 16, right: 28, zIndex: 1001, display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Notification Bell (logged in only) */}
            {user && (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                  style={{
                    width: 38, height: 38, borderRadius: '50%', border: '1px solid rgba(0, 0, 0, 0.08)', cursor: 'pointer',
                    background: '#FFFFFF', backdropFilter: 'blur(12px)',
                    display: 'flex', alignItems: 'center', justifyCenter: 'center',
                    color: '#0F172A', position: 'relative', flexShrink: 0,
                    transition: 'all 0.2s',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  <Bell size={16} style={{ margin: 'auto' }} />
                  <span style={{ position: 'absolute', top: 8, right: 8, width: 6, height: 6, background: '#E61E2A', borderRadius: '50%', border: '1.5px solid #FFFFFF' }} />
                </button>
                <AnimatePresence>
                  {isNotificationOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setIsNotificationOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        style={{
                          position: 'absolute', top: 'calc(100% + 12px)', right: 0,
                          width: 300, background: '#FFFFFF',
                          border: '1px solid rgba(0, 0, 0, 0.08)',
                          borderRadius: 20, boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                          overflow: 'hidden', zIndex: 50, padding: 12,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, padding: '0 4px' }}>
                          <h3 style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Notifications</h3>
                          <span style={{ fontSize: 10, fontWeight: 700, color: '#E61E2A', textTransform: 'uppercase', letterSpacing: '0.1em', background: 'rgba(230,30,42,0.08)', padding: '3px 8px', borderRadius: 999 }}>2 New</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          <div style={{ padding: '12px', borderRadius: 14, background: 'rgba(230,30,42,0.04)', border: '1px solid rgba(230,30,42,0.1)', cursor: 'pointer' }}>
                            <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', marginBottom: 4 }}>Flight Price Alert</div>
                            <div style={{ fontSize: 11, color: 'rgba(15,23,42,0.6)', lineHeight: 1.5 }}>Prices for Mumbai to Dubai have dropped by 15%.</div>
                            <div style={{ fontSize: 9, fontWeight: 700, color: '#E61E2A', textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: 6 }}>Just now</div>
                          </div>
                          <div style={{ padding: '12px', borderRadius: 14, background: 'rgba(0,0,0,0.02)', cursor: 'pointer' }}>
                            <div style={{ fontSize: 12, fontWeight: 800, color: '#0F172A', marginBottom: 4 }}>Complete your profile</div>
                            <div style={{ fontSize: 11, color: 'rgba(15,23,42,0.6)', lineHeight: 1.5 }}>Add passport details for faster international bookings.</div>
                            <div style={{ fontSize: 9, fontWeight: 700, color: 'rgba(15,23,42,0.4)', textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: 6 }}>2 hours ago</div>
                          </div>
                        </div>
                        <Link to="/dashboard/notifications" onClick={() => setIsNotificationOpen(false)} style={{ display: 'block', textAlign: 'center', marginTop: 12, fontSize: 11, fontWeight: 800, color: '#E61E2A', textTransform: 'uppercase', letterSpacing: '0.12em', textDecoration: 'none' }}>
                          View All
                        </Link>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Account button */}
            <div style={{ position: 'relative', flexShrink: 0 }}>
              {user ? (
                <button
                  onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '4px 12px 4px 6px', borderRadius: 999, border: '1px solid rgba(0, 0, 0, 0.08)',
                    background: '#FFFFFF', cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#E61E2A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 12, boxShadow: '0 4px 12px rgba(230, 30, 42, 0.2)' }}>
                    {user.initials}
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#0F172A', letterSpacing: '-0.01em' }}>{(user.name || 'Traveler').split(' ')[0]}</span>
                </button>
              ) : (
                <button
                  onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '8px 18px', borderRadius: 999, border: '1px solid rgba(0, 0, 0, 0.08)',
                    background: '#FFFFFF', cursor: 'pointer', color: '#0F172A',
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: 12, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
                    transition: 'all 0.2s',
                  }}
                >
                  <UserCircle2 size={15} color="#E61E2A" /> Account
                </button>
              )}

              <AnimatePresence>
                {isAccountMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsAccountMenuOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      style={{
                        position: 'absolute', top: 'calc(100% + 12px)', right: 0,
                        width: 260, background: '#FFFFFF',
                        border: '1px solid rgba(0, 0, 0, 0.08)',
                        borderRadius: 20, boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                        overflow: 'hidden', zIndex: 50, padding: 8,
                      }}
                    >
                      {user ? (
                        <>
                          <Link to="/profile" onClick={() => setIsAccountMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14, borderRadius: 14, textDecoration: 'none', transition: 'background 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.03)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(230,30,42,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <UserCircle2 size={22} color="#E61E2A" />
                            </div>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.01em' }}>My Profile</div>
                              <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(15,23,42,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>View &amp; Edit Details</div>
                            </div>
                          </Link>
                          <Link to="/my-bookings" onClick={() => setIsAccountMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14, borderRadius: 14, textDecoration: 'none', transition: 'background 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.03)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(230,30,42,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <CreditCard size={22} color="#E61E2A" />
                            </div>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.01em' }}>My Bookings</div>
                              <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(15,23,42,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Travel History</div>
                            </div>
                          </Link>
                          <div style={{ height: 1, background: 'rgba(0,0,0,0.06)', margin: '4px 12px' }} />
                          <button
                            onClick={() => { logout(); setIsAccountMenuOpen(false); navigate('/'); }}
                            style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14, borderRadius: 14, width: '100%', border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.03)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(230,30,42,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <X size={22} color="#E61E2A" />
                            </div>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 800, color: '#E61E2A', letterSpacing: '-0.01em' }}>Sign Out</div>
                              <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(15,23,42,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Logout of Account</div>
                            </div>
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => { setIsAccountMenuOpen(false); setIsB2CModalOpen(true); }}
                            style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14, borderRadius: 14, width: '100%', border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.03)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(230,30,42,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <UserCircle2 size={22} color="#E61E2A" />
                            </div>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.01em' }}>Personal Account</div>
                              <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(15,23,42,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Login / Sign Up</div>
                            </div>
                          </button>
                          <div style={{ height: 1, background: 'rgba(0,0,0,0.06)', margin: '4px 12px' }} />
                          <button
                            onClick={() => { setIsAccountMenuOpen(false); setIsB2BModalOpen(true); }}
                            style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14, borderRadius: 14, width: '100%', border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.03)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(245,158,11,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <ShieldCheck size={22} color="#f59e0b" />
                            </div>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.01em' }}>Business / Trade</div>
                              <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(15,23,42,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Agent Portal Login</div>
                            </div>
                          </button>
                        </>
                      )}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </>
      ) : (
        <nav
          className="sticky top-0 z-[1100] h-[80px] bg-white border-b border-black/[0.06]"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.04)' }}
        >
          <div className="max-w-[1400px] w-full mx-auto px-8 grid grid-cols-3 h-full items-center">
            {/* Left: Logo */}
            <div className="flex items-center justify-start">
              <Link to="/" className="group flex items-center">
                <div className="relative">
                  <img src="/logos/logo.png" alt="FlyAnyTrip" className="h-11 w-auto cursor-pointer relative z-10" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/160x40/f8f9fa/a8a29e?text=FlyAnyTrip'; }} />
                  <div className="absolute -inset-3 bg-brand-red/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </Link>
            </div>

            {/* Center: Nav Tabs */}
            <div className="flex justify-center items-stretch h-full">
              <AnimatePresence>
                {showNavTabs && (
                  <motion.div
                    className="flex gap-10 h-full"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <button
                      className="relative h-full flex items-center gap-2.5 text-base font-black tracking-tight uppercase transition-all duration-500 group text-brand-black/40 hover:text-brand-black"
                      onClick={(e) => { e.preventDefault(); setActiveTab('flights'); navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    >
                      <Home size={18} strokeWidth={2} className="transition-transform duration-500 group-hover:scale-110 opacity-50 group-hover:opacity-100" />
                      Home
                    </button>
                    {TABS.map((tab) => (
                      <button
                        key={tab.id}
                        className={`relative h-full flex items-center gap-2.5 text-base font-black tracking-tight uppercase transition-all duration-500 group ${activeTab === tab.id ? 'text-brand-red' : 'text-brand-black/40 hover:text-brand-black'}`}
                        onClick={(e) => { e.preventDefault(); if (tab.id === 'visa') { window.open('https://askvisa.in', '_blank'); return; } setActiveTab(tab.id); }}
                      >
                        <tab.icon size={18} className={`transition-transform duration-500 ${activeTab === tab.id ? 'scale-110' : 'group-hover:scale-110 opacity-50 group-hover:opacity-100'}`} />
                        {tab.label}
                        {activeTab === tab.id && (
                          <motion.div layoutId="nav-pill" className="absolute bottom-0 left-0 right-0 h-1 bg-brand-red rounded-t-full shadow-[0_-4px_12px_rgba(230,30,42,0.3)]" transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }} />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right: Action buttons */}
            <div className="flex items-center justify-end gap-8">
              {user && (
                <Link to="/my-bookings" className="flex items-center gap-2.5 text-base font-black uppercase tracking-tight cursor-pointer text-brand-black/50 hover:text-brand-red transition-all duration-300 group">
                  <CheckCircle2 size={18} className="group-hover:scale-110 transition-transform" />
                  <span>Bookings</span>
                </Link>
              )}

              {user && (
                <div className="relative">
                  <button onClick={() => setIsNotificationOpen(!isNotificationOpen)} className="w-10 h-10 rounded-full bg-black/5 hover:bg-brand-red/10 flex items-center justify-center text-brand-black/60 hover:text-brand-red transition-all relative group">
                    <Bell size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-brand-red rounded-full border border-white" />
                  </button>
                  <AnimatePresence>
                    {isNotificationOpen && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setIsNotificationOpen(false)} />
                        <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute top-full right-0 mt-4 w-80 bg-white rounded-3xl shadow-2xl border border-black/5 overflow-hidden z-50 p-4">
                          <div className="flex items-center justify-between mb-4 px-2">
                            <h3 className="text-[14px] font-black uppercase tracking-widest text-brand-black">Notifications</h3>
                            <span className="text-[10px] font-bold text-brand-red uppercase tracking-widest bg-brand-red/10 px-2 py-1 rounded-full">2 New</span>
                          </div>
                          <div className="space-y-2">
                            <div className="p-3 rounded-2xl bg-brand-red/5 hover:bg-brand-red/10 transition-colors cursor-pointer border border-brand-red/10">
                              <h4 className="text-[12px] font-black text-brand-black mb-1">Flight Price Alert</h4>
                              <p className="text-[11px] text-brand-black/60 leading-tight">Prices for Mumbai to Dubai have dropped by 15%.</p>
                              <span className="text-[9px] font-bold text-brand-red uppercase tracking-widest mt-2 block">Just now</span>
                            </div>
                            <div className="p-3 rounded-2xl hover:bg-black/5 transition-colors cursor-pointer">
                              <h4 className="text-[12px] font-black text-brand-black mb-1">Complete your profile</h4>
                              <p className="text-[11px] text-brand-black/60 leading-tight">Add your passport details for faster bookings.</p>
                              <span className="text-[9px] font-bold text-brand-black/40 uppercase tracking-widest mt-2 block">2 hours ago</span>
                            </div>
                          </div>
                          <Link to="/dashboard/notifications" onClick={() => setIsNotificationOpen(false)} className="block mt-4 text-center text-[11px] font-black text-brand-red uppercase tracking-widest hover:underline">View All</Link>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              )}

              <div className="relative">
                {user ? (
                  <div onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)} className="flex items-center gap-3 pl-4 pr-1 py-1 rounded-full bg-brand-red/5 hover:bg-brand-red/10 border border-brand-red/10 transition-all duration-500 cursor-pointer shadow-sm group">
                    <div className="flex flex-col items-end mr-1">
                      <span className="text-[14px] font-black text-brand-black leading-none mb-0.5">{user.name || 'Traveler'}</span>
                      <span className="text-[9px] font-bold text-brand-red uppercase tracking-widest leading-none">My Profile</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-brand-red text-white flex items-center justify-center font-black text-sm shadow-md shadow-brand-red/20 group-hover:scale-105 transition-transform">{user.initials}</div>
                  </div>
                ) : (
                  <div onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)} className="flex items-center gap-3 pl-5 pr-1 py-1 rounded-full bg-brand-black text-white hover:bg-brand-red transition-all duration-500 cursor-pointer shadow-lg hover:shadow-brand-red/20 group">
                    <span className="text-[14px] font-black uppercase tracking-widest">Account</span>
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                      <UserCircle2 size={22} className="text-white" />
                    </div>
                  </div>
                )}
                <AnimatePresence>
                  {isAccountMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setIsAccountMenuOpen(false)} />
                      <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute top-full right-0 mt-4 w-72 bg-white rounded-3xl shadow-2xl border border-black/5 overflow-hidden z-50 p-3">
                        <div className="space-y-1">
                          {user ? (
                            <>
                              <Link to="/profile" onClick={() => setIsAccountMenuOpen(false)} className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-brand-red/[0.03] text-brand-black group transition-all">
                                <div className="w-12 h-12 rounded-xl bg-brand-red/5 text-brand-red flex items-center justify-center group-hover:bg-brand-red group-hover:text-white transition-colors"><UserCircle2 size={24} /></div>
                                <div className="text-left">
                                  <div className="text-[14px] font-black tracking-tight leading-none mb-1">My Profile</div>
                                  <div className="text-[10px] font-bold text-brand-black/40 uppercase tracking-widest">View &amp; Edit Details</div>
                                </div>
                              </Link>
                              <Link to="/my-bookings" onClick={() => setIsAccountMenuOpen(false)} className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-brand-red/[0.03] text-brand-black group transition-all">
                                <div className="w-12 h-12 rounded-xl bg-brand-red/5 text-brand-red flex items-center justify-center group-hover:bg-brand-red group-hover:text-white transition-colors"><CreditCard size={24} /></div>
                                <div className="text-left">
                                  <div className="text-[14px] font-black tracking-tight leading-none mb-1">My Bookings</div>
                                  <div className="text-[10px] font-bold text-brand-black/40 uppercase tracking-widest">Travel History</div>
                                </div>
                              </Link>
                              <div className="h-px bg-black/5 mx-4" />
                              <button onClick={() => { logout(); setIsAccountMenuOpen(false); navigate('/'); }} className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-brand-red/[0.03] text-brand-black group transition-all">
                                <div className="w-12 h-12 rounded-xl bg-black/5 text-brand-black/40 flex items-center justify-center group-hover:bg-brand-black group-hover:text-white transition-colors"><X size={24} /></div>
                                <div className="text-left">
                                  <div className="text-[14px] font-black tracking-tight leading-none mb-1">Sign Out</div>
                                  <div className="text-[10px] font-bold text-brand-black/40 uppercase tracking-widest">Logout of Account</div>
                                </div>
                              </button>
                            </>
                          ) : (
                            <>
                              <button onClick={() => { setIsAccountMenuOpen(false); setIsB2CModalOpen(true); }} className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-brand-red/[0.03] text-brand-black group transition-all">
                                <div className="w-12 h-12 rounded-xl bg-brand-red/5 text-brand-red flex items-center justify-center group-hover:bg-brand-red group-hover:text-white transition-colors"><UserCircle2 size={24} /></div>
                                <div className="text-left">
                                  <div className="text-[14px] font-black tracking-tight leading-none mb-1">Personal Account</div>
                                  <div className="text-[10px] font-bold text-brand-black/40 uppercase tracking-widest">Login / Signup</div>
                                </div>
                              </button>
                              <div className="h-px bg-black/5 mx-4" />
                              <button onClick={() => { setIsAccountMenuOpen(false); setIsB2BModalOpen(true); }} className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-amber-500/[0.03] text-brand-black group transition-all">
                                <div className="w-12 h-12 rounded-xl bg-amber-500/5 text-amber-500 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors"><ShieldCheck size={24} /></div>
                                <div className="text-left">
                                  <div className="text-[14px] font-black tracking-tight leading-none mb-1">Business/Trade Account</div>
                                  <div className="text-[10px] font-bold text-brand-black/40 uppercase tracking-widest">Agent Portal Login</div>
                                </div>
                              </button>
                            </>
                          )}
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </nav>
      )}

      {/* Auth Modals */}
      <AnimatePresence>
        {isB2CModalOpen && <AuthModal isOpen={isB2CModalOpen} onClose={() => setIsB2CModalOpen(false)} type="personal" />}
        {isB2BModalOpen && <AuthModal isOpen={isB2BModalOpen} onClose={() => setIsB2BModalOpen(false)} type="business" />}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
