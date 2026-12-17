import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { Zap, ChevronDown } from 'lucide-react';
import useScrollPosition from '../../hooks/useScrollPosition.js';
import { NAV_CENTER, NAV_INFO } from '../../utils/constants.js';

const link = ({ isActive }) =>
  `relative py-2 text-sm transition-colors ${
    isActive ? 'text-volt' : 'text-snow/80 hover:text-snow'
  }`;

export function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2 font-display text-xl font-extrabold tracking-wider"
      aria-label="VOLT home"
    >
      <Zap size={20} className="text-volt" fill="#B5FF57" />
      VOLT
    </Link>
  );
}

export default function Navbar() {
  const scrolled = useScrollPosition();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const infoActive = NAV_INFO.some((n) => n.to === pathname);

  return (
    <>
      <header
        className={`sticky top-0 z-[10000] h-[72px] border-b transition-all duration-300 ${
          scrolled || open
            ? 'bg-ink/95 backdrop-blur border-white/10'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl h-full px-5 sm:px-8 flex items-center justify-between">

          <Logo />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_CENTER.map((n) =>
              n.external ? (
                <a
                  key={n.label}
                  href={n.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative py-2 text-sm text-snow/80 transition-colors hover:text-snow"
                >
                  {n.label}
                </a>
              ) : (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end
                  className={link}
                >
                  {n.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Desktop Right Navigation */}
          <div className="hidden lg:flex items-center gap-8">

            <div className="relative group">
              <button
                className={`flex items-center gap-1 text-sm py-2 ${
                  infoActive
                    ? 'text-volt'
                    : 'text-snow/80 hover:text-snow'
                }`}
                aria-haspopup="true"
              >
                Safety &amp; FAQ
                <ChevronDown size={14} />
              </button>

              <div className="absolute right-0 top-full hidden group-hover:block group-focus-within:block pt-2">
                <div className="bg-card border border-white/10 min-w-[160px] py-2">
                  {NAV_INFO.map((n) => (
                    <NavLink
                      key={n.to}
                      to={n.to}
                      className={({ isActive }) =>
                        `block px-4 py-2 text-sm ${
                          isActive
                            ? 'text-volt'
                            : 'text-snow/80 hover:text-snow hover:bg-white/5'
                        }`
                      }
                    >
                      {n.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-sm px-5 py-2 border transition-colors ${
                  isActive
                    ? 'border-volt text-volt'
                    : 'border-white/20 hover:border-volt hover:text-volt'
                }`
              }
            >
              Contact
            </NavLink>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden relative z-[10001] p-2 -mr-2"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span className="block w-6 h-5 relative">

              <motion.span
                className="absolute left-0 w-6 h-0.5 bg-snow"
                animate={{
                  top: open ? 9 : 2,
                  rotate: open ? 45 : 0,
                }}
              />

              <motion.span
                className="absolute left-0 top-[9px] w-6 h-0.5 bg-snow"
                animate={{ opacity: open ? 0 : 1 }}
              />

              <motion.span
                className="absolute left-0 w-6 h-0.5 bg-snow"
                animate={{
                  top: open ? 9 : 16,
                  rotate: open ? -45 : 0,
                }}
              />

            </span>
          </button>
        </div>
      </header>

      {/* Mobile Menu - Rendered directly inside document.body */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.nav
                id="mobile-menu"
                aria-label="Mobile Navigation"
                className="lg:hidden fixed left-0 right-0 top-[72px] bottom-0 z-[9999] overflow-y-auto bg-[#080808]"
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <ul className="mx-auto  mt-10 max-w-2xl px-5 py-6 space-y-2">

                  {[...NAV_CENTER, ...NAV_INFO, {
                    to: '/contact',
                    label: 'Contact',
                  }].map((n, i) => (
                    <motion.li
                      key={n.to || n.label}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i }}
                    >
                      {n.external ? (
                        <a
                          href={n.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-xl border border-transparent px-5 py-4 font-display text-2xl font-bold text-snow transition-colors hover:border-white/10 hover:bg-white/5"
                        >
                          <span>{n.label}</span>
                          <span className="font-sans text-xs tracking-[0.2em] text-snow/40">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </a>
                      ) : (
                        <NavLink
                          to={n.to}
                          end
                          className={({ isActive }) =>
                            `flex items-center justify-between rounded-xl border px-5 py-4 font-display text-2xl font-bold transition-colors ${
                              isActive
                                ? 'border-volt/30 bg-volt/10 text-volt'
                                : 'border-transparent text-snow hover:border-white/10 hover:bg-white/5'
                            }`
                          }
                        >
                          <span>{n.label}</span>

                          <span className="font-sans text-xs tracking-[0.2em] text-snow/40">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </NavLink>
                      )}
                    </motion.li>
                  ))}

                </ul>
              </motion.nav>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
