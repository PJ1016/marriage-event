import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart } from 'lucide-react';

import { eventDetails } from '../data/eventData';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Our Story', path: '/story' },
  { label: 'Schedule', path: '/schedule' },
  { label: 'Venue', path: '/venue' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'RSVP', path: '/rsvp' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0d0705]/90 backdrop-blur-xl shadow-lg border-b border-[#c9a96e]/15'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Heart
              className="w-5 h-5 text-[#c9a96e] group-hover:scale-110 transition-transform"
              fill="currentColor"
            />
            <span
              className="font-serif text-base xs:text-lg sm:text-xl md:text-2xl text-white tracking-wide truncate max-w-[140px] xs:max-w-[180px] sm:max-w-none block"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              title={`${eventDetails.brideFirstName} & ${eventDetails.groomFirstName}`}
            >
              {eventDetails.brideFirstName} & {eventDetails.groomFirstName}
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`relative px-4 py-2 text-sm font-sans tracking-widest uppercase transition-colors duration-200 ${
                    location.pathname === link.path
                      ? 'text-[#c9a96e]'
                      : 'text-white/80 hover:text-[#c9a96e]'
                  }`}
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-4 right-4 h-px bg-[#c9a96e]"
                    />
                  )}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/rsvp"
                className="ml-4 px-5 py-2 bg-[#c9a96e] text-white text-sm font-sans tracking-widest uppercase rounded-full hover:bg-[#b8935a] transition-colors duration-200"
              >
                RSVP Now
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-white/70 hover:text-[#c9a96e] transition-colors"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0d0705]/95 backdrop-blur-xl border-t border-[#c9a96e]/15 overflow-hidden"
          >
            <ul className="px-4 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className={`block px-4 py-3 rounded-lg text-sm font-sans tracking-widest uppercase transition-colors ${
                      location.pathname === link.path
                        ? 'bg-[#c9a96e]/15 text-[#c9a96e]'
                        : 'text-white/60 hover:bg-[#c9a96e]/10 hover:text-[#c9a96e]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
