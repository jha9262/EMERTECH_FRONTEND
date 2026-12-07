import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { MegaMenu, MegaMenuType } from './MegaMenu';
import { BrandLogo } from './BrandLogo';

interface SiteHeaderProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

type NavKey =
  | 'home'
  | 'products'
  | 'services'
  | 'solutions'
  | 'demo'
  | 'industries'
  | 'about'
  | 'contact';

function resolveActiveNav(currentPath: string): NavKey | null {
  const clean = currentPath.replace(/\/$/, '') || '/';
  if (clean === '/') return 'home';
  if (
    clean.startsWith('/hardware') ||
    clean.startsWith('/products') ||
    clean.startsWith('/software')
  ) {
    return 'products';
  }
  if (clean.startsWith('/services')) return 'services';
  if (clean.startsWith('/solutions')) return 'solutions';
  if (clean.startsWith('/demo')) return 'demo';
  if (clean.startsWith('/industries')) return 'industries';
  if (clean.startsWith('/about')) return 'about';
  if (clean.startsWith('/contact')) return 'contact';
  return null;
}

export function SiteHeader({ currentPath = '/', onNavigate }: SiteHeaderProps) {
  const [activeMegaMenu, setActiveMegaMenu] = useState<MegaMenuType>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeNav = resolveActiveNav(currentPath);

  // Close mega menu when clicking outside or pressing Escape
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveMegaMenu(null);
        setMobileMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveMegaMenu(null);
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setActiveMegaMenu(null);
    setMobileMenuOpen(false);

    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.href = path;
    }
  };

  const handleMenuMouseEnter = (menuType: MegaMenuType) => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current);
      menuTimeoutRef.current = null;
    }
    setActiveMegaMenu(menuType);
  };

  const handleMenuMouseLeave = () => {
    menuTimeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 220);
  };

  const renderActiveUnderline = (key: NavKey) => {
    if (activeNav !== key) return null;
    return (
      <motion.span
        layoutId="site-nav-active-underline"
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { type: 'spring', stiffness: 420, damping: 32 }
        }
        className="absolute left-2.5 right-2.5 bottom-1 h-[2.5px] rounded-full bg-[#FF6B00] shadow-[0_0_10px_rgba(255,107,0,0.85)]"
        aria-hidden="true"
      />
    );
  };

  const navItemClass = (isActive: boolean, isMenuOpen = false) =>
    `relative px-2.5 xl:px-3.5 py-2 rounded-full text-[13px] xl:text-[13.5px] font-medium whitespace-nowrap transition-all duration-200 flex items-center gap-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] ${
      isActive
        ? 'text-[#FFFFFF] font-semibold'
        : isMenuOpen
          ? 'text-[#FFFFFF] bg-white/[0.12]'
          : 'text-slate-200/90 hover:text-[#FFFFFF] hover:bg-white/[0.08]'
    }`;

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pb-2 pointer-events-none"
      onMouseLeave={handleMenuMouseLeave}
    >
      <div className="relative max-w-[1260px] mx-auto pointer-events-auto">
        {/* DoorPay-inspired Floating Dark Navy Pill Navbar */}
        <div className="preserve-white flex items-center justify-between gap-3 pl-3.5 pr-4 sm:pl-4 sm:pr-5 lg:pl-2 lg:pr-6 h-[62px] rounded-full bg-[#0A1628]/94 backdrop-blur-xl border border-white/12 ring-1 ring-inset ring-white/[0.05] shadow-[0_14px_38px_-10px_rgba(8,15,35,0.45),0_4px_14px_-4px_rgba(15,23,42,0.22)]">
          {/* Left: Mobile Drawer Toggle & Emertech Brand Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-200 hover:text-white hover:bg-white/10 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-white" />
              ) : (
                <div className="w-5 flex flex-col space-y-1.5 py-0.5">
                  <span className="block h-[2px] w-5 bg-white rounded-full" />
                  <span className="block h-[2px] w-3.5 bg-[#FF6B00] rounded-full" />
                </div>
              )}
            </button>

            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="flex items-center group shrink-0"
              aria-label="Emertech Electronics Systems Home"
            >
              <BrandLogo variant="navbar" />
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            {/* 1. Home */}
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              onMouseEnter={() => setActiveMegaMenu(null)}
              className={navItemClass(activeNav === 'home')}
            >
              <span>Home</span>
              {renderActiveUnderline('home')}
            </a>

            {/* 2. Products (Mega Menu Trigger) */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setActiveMegaMenu(activeMegaMenu === 'products' ? null : 'products')
                }
                onMouseEnter={() => handleMenuMouseEnter('products')}
                className={navItemClass(
                  activeNav === 'products',
                  activeMegaMenu === 'products',
                )}
                aria-expanded={activeMegaMenu === 'products'}
                aria-haspopup="true"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 mt-0.5 transition-transform duration-200 ${
                    activeMegaMenu === 'products'
                      ? 'rotate-180 text-[#FF6B00]'
                      : activeNav === 'products'
                        ? 'text-[#FF6B00]'
                        : 'text-slate-300'
                  }`}
                />
                {renderActiveUnderline('products')}
              </button>
            </div>

            {/* 3. Services (Mega Menu Trigger) */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setActiveMegaMenu(activeMegaMenu === 'services' ? null : 'services')
                }
                onMouseEnter={() => handleMenuMouseEnter('services')}
                className={navItemClass(
                  activeNav === 'services',
                  activeMegaMenu === 'services',
                )}
                aria-expanded={activeMegaMenu === 'services'}
                aria-haspopup="true"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 mt-0.5 transition-transform duration-200 ${
                    activeMegaMenu === 'services'
                      ? 'rotate-180 text-[#FF6B00]'
                      : activeNav === 'services'
                        ? 'text-[#FF6B00]'
                        : 'text-slate-300'
                  }`}
                />
                {renderActiveUnderline('services')}
              </button>
            </div>

            {/* 4. Solutions (Mega Menu Trigger) */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setActiveMegaMenu(activeMegaMenu === 'solutions' ? null : 'solutions')
                }
                onMouseEnter={() => handleMenuMouseEnter('solutions')}
                className={navItemClass(
                  activeNav === 'solutions',
                  activeMegaMenu === 'solutions',
                )}
                aria-expanded={activeMegaMenu === 'solutions'}
                aria-haspopup="true"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 mt-0.5 transition-transform duration-200 ${
                    activeMegaMenu === 'solutions'
                      ? 'rotate-180 text-[#FF6B00]'
                      : activeNav === 'solutions'
                        ? 'text-[#FF6B00]'
                        : 'text-slate-300'
                  }`}
                />
                {renderActiveUnderline('solutions')}
              </button>
            </div>

            {/* 5. Demo */}
            <a
              href="/demo/"
              onClick={(e) => handleLinkClick(e, '/demo/')}
              onMouseEnter={() => setActiveMegaMenu(null)}
              className={navItemClass(activeNav === 'demo')}
            >
              <span>Demo</span>
              {renderActiveUnderline('demo')}
            </a>

            {/* 6. Industries (Mega Menu Trigger) */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setActiveMegaMenu(activeMegaMenu === 'industries' ? null : 'industries')
                }
                onMouseEnter={() => handleMenuMouseEnter('industries')}
                className={navItemClass(
                  activeNav === 'industries',
                  activeMegaMenu === 'industries',
                )}
                aria-expanded={activeMegaMenu === 'industries'}
                aria-haspopup="true"
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 mt-0.5 transition-transform duration-200 ${
                    activeMegaMenu === 'industries'
                      ? 'rotate-180 text-[#FF6B00]'
                      : activeNav === 'industries'
                        ? 'text-[#FF6B00]'
                        : 'text-slate-300'
                  }`}
                />
                {renderActiveUnderline('industries')}
              </button>
            </div>

            {/* 7. About Us */}
            <a
              href="/about/"
              onClick={(e) => handleLinkClick(e, '/about/')}
              onMouseEnter={() => setActiveMegaMenu(null)}
              className={navItemClass(activeNav === 'about')}
            >
              <span>About Us</span>
              {renderActiveUnderline('about')}
            </a>

            {/* 8. Contact */}
            <a
              href="/contact/"
              onClick={(e) => handleLinkClick(e, '/contact/')}
              onMouseEnter={() => setActiveMegaMenu(null)}
              className={navItemClass(activeNav === 'contact')}
            >
              <span>Contact</span>
              {renderActiveUnderline('contact')}
            </a>
          </nav>
        </div>

        {/* Full-Width Reusable Mega Menu Component */}
        <MegaMenu
          activeMenu={activeMegaMenu}
          onMouseEnter={() => {
            if (menuTimeoutRef.current) {
              clearTimeout(menuTimeoutRef.current);
              menuTimeoutRef.current = null;
            }
          }}
          onMouseLeave={handleMenuMouseLeave}
          onClose={() => setActiveMegaMenu(null)}
          onNavigate={(path) => {
            setActiveMegaMenu(null);
            setMobileMenuOpen(false);
            if (onNavigate) {
              onNavigate(path);
            } else {
              window.location.href = path;
            }
          }}
        />

        {/* Mobile Responsive Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="preserve-white lg:hidden mt-2.5 rounded-2xl border border-white/12 bg-[#0A1628]/96 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3 max-h-[82vh] overflow-y-auto shadow-2xl">
            <div className="space-y-1.5">
              {/* 1. Home */}
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className={`block px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeNav === 'home'
                    ? 'text-white bg-white/10 border-l-2 border-[#FF6B00]'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                Home
              </a>

              {/* 2. Products Accordion */}
              <div className="pt-1">
                <div className="px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[#FF6B00] font-bold">
                  Products
                </div>
                <div className="pl-3.5 space-y-1 border-l border-white/15 ml-3.5 mt-1">
                  <a
                    href="/hardware/dcn-process-controller/"
                    onClick={(e) =>
                      handleLinkClick(e, '/hardware/dcn-process-controller/')
                    }
                    className="block px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:text-[#FF6B00] hover:bg-white/[0.05] transition-colors"
                  >
                    · DCN &amp; Process Controller
                  </a>
                  <a
                    href="/hardware/central-server/"
                    onClick={(e) => handleLinkClick(e, '/hardware/central-server/')}
                    className="block px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:text-[#FF6B00] hover:bg-white/[0.05] transition-colors"
                  >
                    · Central Server
                  </a>
                  <a
                    href="/hardware/wireless-data-gateway/"
                    onClick={(e) =>
                      handleLinkClick(e, '/hardware/wireless-data-gateway/')
                    }
                    className="block px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:text-[#FF6B00] hover:bg-white/[0.05] transition-colors"
                  >
                    · Wireless Data Gateway
                  </a>
                  <a
                    href="/hardware/specification/"
                    onClick={(e) => handleLinkClick(e, '/hardware/specification/')}
                    className="block px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:text-[#FF6B00] hover:bg-white/[0.05] transition-colors"
                  >
                    · Hardware Specifications &amp; Datasheet
                  </a>
                  <a
                    href="/software/fluxora/"
                    onClick={(e) => handleLinkClick(e, '/software/fluxora/')}
                    className="block px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:text-[#FF6B00] hover:bg-white/[0.05] transition-colors"
                  >
                    · Fluxora PID Monitor
                  </a>
                  <a
                    href="/software/"
                    onClick={(e) => handleLinkClick(e, '/software/')}
                    className="block px-2.5 py-1.5 rounded-lg text-xs text-[#FF6B00] font-semibold"
                  >
                    · All Software Platforms (9) →
                  </a>
                </div>
              </div>

              {/* 3. Services */}
              <a
                href="/services/"
                onClick={(e) => handleLinkClick(e, '/services/')}
                className={`block px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeNav === 'services'
                    ? 'text-white bg-white/10 border-l-2 border-[#FF6B00]'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                Services
              </a>

              {/* 4. Solutions */}
              <a
                href="/solutions/"
                onClick={(e) => handleLinkClick(e, '/solutions/')}
                className={`block px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeNav === 'solutions'
                    ? 'text-white bg-white/10 border-l-2 border-[#FF6B00]'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                Solutions
              </a>

              {/* 5. Demo */}
              <a
                href="/demo/"
                onClick={(e) => handleLinkClick(e, '/demo/')}
                className={`block px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeNav === 'demo'
                    ? 'text-white bg-white/10 border-l-2 border-[#FF6B00]'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                Demo
              </a>

              {/* 6. Industries */}
              <a
                href="/industries/"
                onClick={(e) => handleLinkClick(e, '/industries/')}
                className={`block px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeNav === 'industries'
                    ? 'text-white bg-white/10 border-l-2 border-[#FF6B00]'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                Industries
              </a>

              {/* 7. About Us */}
              <a
                href="/about/"
                onClick={(e) => handleLinkClick(e, '/about/')}
                className={`block px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeNav === 'about'
                    ? 'text-white bg-white/10 border-l-2 border-[#FF6B00]'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                About Us
              </a>

              {/* 8. Contact */}
              <a
                href="/contact/"
                onClick={(e) => handleLinkClick(e, '/contact/')}
                className={`block px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeNav === 'contact'
                    ? 'text-white bg-white/10 border-l-2 border-[#FF6B00]'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
