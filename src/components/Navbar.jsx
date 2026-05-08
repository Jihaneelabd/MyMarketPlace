import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import { useLang, useTheme } from '../hooks';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout, cart } = useStore();
  const { lang, setLang, t } = useLang();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const cartCount = cart.reduce((s, p) => s + p.qty, 0);

  useEffect(() => setMenuOpen(false), [location]);

  const navLinks = [
    { to: '/products', label: t.nav.shop },
    { to: '/stores', label: t.nav.artisans },
    { to: '/', label: t.nav.story },
    { to: '/', label: t.nav.collections },
  ];

  const isActive = (to, i) => {
    if (i === 0) return location.pathname === '/products';
    if (i === 1) return location.pathname.startsWith('/stores');
    return location.pathname === '/';
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-stone-50/90 backdrop-blur-md border-b border-stone-200/50 shadow-sm">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-20">

        {/* Logo + Nav */}
        <div className="flex items-center gap-12">
          <Link to="/" className="text-2xl font-bold text-orange-950 font-epilogue tracking-tight">
            San3a
          </Link>
          <nav className="hidden md:flex items-center gap-8 font-epilogue tracking-tight">
            {navLinks.map((link, i) => (
              <Link
                key={i} to={link.to}
                className={`text-sm pb-0.5 transition-colors ${isActive(link.to, i)
                  ? 'text-orange-800 font-semibold border-b-2 border-orange-800'
                  : 'text-stone-600 hover:text-orange-900'}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative hidden sm:block">
            <input
              className="bg-surface-container-low border-none rounded-full px-5 py-2 text-sm focus:ring-2 focus:ring-primary w-56 font-jakarta outline-none placeholder:text-on-surface-variant"
              placeholder={t.nav.search}
              type="text"
            />
          </div>

          {/* Lang */}
          <div className="hidden md:flex items-center gap-0.5">
            {['fr', 'ar', 'en'].map((l) => (
              <button key={l} onClick={() => setLang(l)}
                className={`px-2 py-1 text-[11px] font-bold rounded transition-all font-jakarta ${lang === l ? 'text-orange-900 underline underline-offset-2' : 'text-stone-400 hover:text-orange-800'}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Theme toggle */}
          <button onClick={toggleTheme} className="p-2 hover:bg-stone-100/60 rounded-full transition-all text-orange-900">
            <span className="material-symbols-outlined" style={{ fontSize: 22 }}>{theme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
          </button>

          {/* Cart */}
          <Link to="/products" className="relative p-2 hover:bg-stone-100/60 rounded-full transition-all text-orange-900">
            <span className="material-symbols-outlined" style={{ fontSize: 22 }}>shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-primary text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Auth */}
          {user ? (
            <button onClick={logout} className="p-2 hover:bg-stone-100/60 rounded-full transition-all text-orange-900" title={t.nav.logout}>
              <span className="material-symbols-outlined" style={{ fontSize: 22 }}>logout</span>
            </button>
          ) : (
            <Link to="/auth" className="p-2 hover:bg-stone-100/60 rounded-full transition-all text-orange-900">
              <span className="material-symbols-outlined" style={{ fontSize: 22 }}>person</span>
            </Link>
          )}

          {/* Open store CTA */}
          <Link to="/create-store"
            className="hidden lg:flex items-center gap-1.5 ml-1 px-5 py-2.5 bg-primary text-on-primary rounded-full text-label-md font-jakarta hover:shadow-lg transition-all active:scale-95">
            <span className="material-symbols-outlined" style={{ fontSize: 16 }}>storefront</span>
            {t.nav.createStore}
          </Link>

          {/* Mobile toggle */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-orange-900">
            <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-stone-50 border-t border-stone-200/50 overflow-hidden">
            <div className="px-6 py-5 flex flex-col gap-3">
              {navLinks.map((l, i) => <Link key={i} to={l.to} className="text-sm font-semibold text-stone-700 font-epilogue py-1">{l.label}</Link>)}
              <Link to="/create-store" className="mt-2 px-5 py-2.5 bg-primary text-on-primary rounded-full text-label-md font-jakarta text-center">{t.nav.createStore}</Link>
              <div className="flex gap-2 pt-1">
                {['fr', 'ar', 'en'].map((l) => (
                  <button key={l} onClick={() => setLang(l)} className={`px-3 py-1 rounded-full text-xs font-bold border font-jakarta ${lang === l ? 'border-primary text-primary' : 'border-stone-300 text-stone-400'}`}>{l.toUpperCase()}</button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
