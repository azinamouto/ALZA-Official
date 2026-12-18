import React, { useState, useEffect, useRef } from 'react';
import { Brand } from './Brand';
import { ROUTES, PageRoute } from '../../types';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const scrollSentinelRef = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const sentinel = scrollSentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsScrolled(!entry.isIntersecting);
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const background = document.querySelectorAll<HTMLElement>('main, footer');
    background.forEach(element => { element.inert = true; });
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      background.forEach(element => { element.inert = false; });
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = (Object.keys(ROUTES) as PageRoute[]).map(page => ({ page, label: ROUTES[page] }));

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 64rem)');
    const close = () => setMobileMenuOpen(false);
    wide.addEventListener('change', close);
    window.addEventListener('hashchange', close);
    return () => {
      wide.removeEventListener('change', close);
      window.removeEventListener('hashchange', close);
    };
  }, []);

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <>
    <div ref={scrollSentinelRef} className="absolute top-0 left-0 h-4 w-px" aria-hidden="true" />
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav'
          : 'bg-[#FAFAFA]/72 dark:bg-[#050506]/72 backdrop-blur-xl border-b border-[var(--border)]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-left font-bold text-xl tracking-tight text-[#0E0E10] dark:text-[#F5F5F7] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0 flex items-center gap-0.5 focus-visible:ring-2 focus-visible:ring-[#0E0E10] dark:focus-visible:ring-white rounded-md py-1 cursor-pointer"
          aria-label="ALZA.Net IT Solutions Homepage"
        >
          <Brand />
        </button>

        {/* Zone 2: Clean single-line nav links with animated underline */}
        <nav
          className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium text-[#585860] dark:text-[#9898A2]"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            const isActive = currentPage === link.page;
            return (
              <button
                key={link.page}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(link.page)}
                className={`relative py-1.5 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#0E0E10] dark:text-[#F5F5F7] font-semibold'
                    : 'text-[#585860] dark:text-[#9898A2] hover:text-[#0E0E10] dark:hover:text-[#F5F5F7]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'nav-active-underline'}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#0E0E10] dark:bg-[#F5F5F7] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Polished Monochrome Theme Toggle & 1 Primary Action */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            onClick={toggleTheme}
            className="btn-frosted relative w-9 h-9 flex items-center justify-center rounded-xl text-[#0E0E10] dark:text-[#F5F5F7] cursor-pointer focus-visible:ring-2 focus-visible:ring-[#0E0E10] dark:focus-visible:ring-white overflow-hidden"
            aria-label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? 'sun' : 'moon'}
                initial={prefersReduced ? false : { y: -8, opacity: 0, rotate: -20 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={prefersReduced ? undefined : { y: 8, opacity: 0, rotate: 20 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="flex items-center justify-center"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className="group btn-primary-depth inline-flex items-center justify-center gap-1.5 px-4.5 py-2 text-xs font-semibold text-white dark:text-[#050506] bg-[#0E0E10] dark:bg-[#F5F5F7] hover:bg-[#1E1E22] dark:hover:bg-white rounded-xl whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-[#0E0E10] dark:focus-visible:ring-white cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 text-white/80 dark:text-[#050506]/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Mobile Actions: Theme Toggle + Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="btn-frosted w-11 h-11 flex items-center justify-center rounded-xl text-[#0E0E10] dark:text-[#F5F5F7] cursor-pointer"
            aria-label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            ref={menuButton}
            aria-controls={mobileMenuOpen ? 'mobile-menu' : undefined}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="btn-frosted w-11 h-11 flex items-center justify-center rounded-xl text-[#0E0E10] dark:text-[#F5F5F7] focus-visible:ring-2 focus-visible:ring-[#0E0E10] dark:focus-visible:ring-white cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

    </header>
      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-18 z-40 bg-black/50 dark:bg-black/75 backdrop-blur-md lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={prefersReduced ? false : { y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={prefersReduced ? undefined : { y: -12, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              className="bg-[#FFFFFF]/95 dark:bg-[#0D0D0F]/95 backdrop-blur-2xl border-b border-[var(--border)] p-6 shadow-2xl max-h-[calc(100dvh-4.5rem)] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
              id="mobile-menu"
              role="navigation"
              aria-label="Mobile Navigation"
            >
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  const isActive = currentPage === link.page;
                  return (
                    <button
                      key={link.page}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => handleNavClick(link.page)}
                      className={`text-left text-sm py-3 px-4 rounded-xl transition-colors font-medium flex items-center justify-between ${
                        isActive
                          ? 'bg-[#EFEFF2] dark:bg-[#18181B] text-[#0E0E10] dark:text-[#F5F5F7] font-semibold'
                          : 'text-[#585860] dark:text-[#9898A2] hover:bg-[#F5F5F7] dark:hover:bg-[#141417] hover:text-[#0E0E10] dark:hover:text-[#F5F5F7]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#0E0E10] dark:bg-white" />}
                    </button>
                  );
                })}
              </div>

              <div className="pt-6 mt-4 border-t border-[var(--border)] space-y-3">
                <button
                  onClick={() => handleNavClick('contact')}
                  className="btn-primary-depth w-full flex items-center justify-center gap-2 py-3.5 px-4 text-xs font-semibold text-white dark:text-[#050506] bg-[#0E0E10] dark:bg-[#F5F5F7] rounded-xl cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
