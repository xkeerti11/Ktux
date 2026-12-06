import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { KtuxLogo } from './KtuxLogo';

type NavItem = { label: string; href: string; children?: readonly (readonly [string, string])[] };
const LINKS: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/portfolio' },
  { label: 'Process', href: '/services' },
  { label: 'For Agencies', href: '/agency-partnership' },
  { label: 'About', href: '/about' },
  { label: 'Journal', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: 'clamp(8px, 2vw, 16px) clamp(10px, 3vw, 24px)',
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        className="site-container"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          background: scrolled ? 'rgba(10, 10, 14, 0.92)' : 'rgba(12, 12, 16, 0.78)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: 999,
          padding: 'clamp(6px, 1.5vw, 8px) clamp(12px, 2vw, 20px)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: scrolled ? '0 15px 35px rgba(0,0,0,0.6)' : '0 10px 25px rgba(0,0,0,0.3)',
          transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'auto',
          width: '100%',
        }}
      >
        {/* Brand Logo */}
        <Link
          to="/"
          className="ktux-brand-lockup"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
            color: '#FFFFFF',
            flexShrink: 0,
          }}
          aria-label="KTUX Home"
        >
          <KtuxLogo variant="k-mark" height={32} />
          <KtuxLogo variant="wordmark" height={22} className="hide-on-very-small" />
        </Link>

        {/* Center Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hide-on-mobile"
          style={{
            alignItems: 'center',
            gap: 'clamp(10px, 1.35vw, 20px)',
            minWidth: 0,
          }}
        >
          {LINKS.map((link) =>
            link.children ? (
              <div
                key={link.label}
                style={{ position: 'relative' }}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    background: 'transparent',
                    border: 'none',
                    color: '#A1A1AA',
                    fontSize: 'clamp(12px, 1vw, 13px)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    padding: '6px 0',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = servicesOpen ? '#FFFFFF' : '#A1A1AA')}
                >
                  {link.label}
                  <ChevronDown
                    size={13}
                    style={{
                      transform: servicesOpen ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s',
                    }}
                  />
                </button>

                {servicesOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 36,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 220,
                      background: '#0D0D11',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: 16,
                      padding: 8,
                      boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                      zIndex: 100,
                    }}
                  >
                    {link.children.map(([childLabel, childHref]) => (
                      <Link
                        key={childHref}
                        to={childHref}
                        style={{
                          padding: '8px 12px',
                          color: '#A1A1AA',
                          fontSize: 12,
                          fontWeight: 500,
                          textDecoration: 'none',
                          borderRadius: 8,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = '#FFFFFF';
                          e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = '#A1A1AA';
                          e.currentTarget.style.background = 'transparent';
                        }}
                      >
                        {childLabel}
                        <ArrowUpRight size={12} />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={link.label}
                to={link.href}
                end={link.href === '/'}
                style={({ isActive }) => ({
                  color: isActive ? '#FFFFFF' : '#A1A1AA',
                  fontSize: 'clamp(12px, 1vw, 13px)',
                  fontWeight: 600,
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  transition: 'color 0.2s',
                })}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                onMouseLeave={(e) => {
                  const isCurrent =
                    link.href === '/' ? location.pathname === '/' : location.pathname.startsWith(link.href);
                  if (!isCurrent) {
                    e.currentTarget.style.color = '#A1A1AA';
                  }
                }}
              >
                {link.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Right CTA Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <Link
            to="/book-consultation"
            className="button-white hide-on-mobile"
            style={{
              padding: '8px 16px',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              textDecoration: 'none',
              alignItems: 'center',
              gap: 6,
              minHeight: 36,
              whiteSpace: 'nowrap',
            }}
          >
            Book a Free Consultation <ArrowUpRight size={14} />
          </Link>

          {/* Mobile/Tablet Hamburger Toggle with 44px tap target */}
          <button
            type="button"
            className="show-on-mobile"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close Menu' : 'Open Menu'}
            aria-expanded={open}
            aria-controls="ktux-mobile-nav"
            style={{
              background: 'transparent',
              border: 'none',
              color: '#FFFFFF',
              display: 'grid',
              placeItems: 'center',
              width: 44,
              height: 44,
              cursor: 'pointer',
              borderRadius: '50%',
            }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer Menu */}
      {open && (
        <nav
          id="ktux-mobile-nav"
          aria-label="Mobile Navigation"
          style={{
            position: 'absolute',
            top: 'clamp(58px, 10vw, 72px)',
            left: 12,
            right: 12,
            background: 'rgba(13, 13, 17, 0.98)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: 20,
            padding: '16px 20px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            pointerEvents: 'auto',
            boxShadow: '0 20px 50px rgba(0,0,0,0.95)',
            maxHeight: 'calc(100dvh - 85px)',
            overflowY: 'auto',
            WebkitOverflowScrolling: 'touch',
            zIndex: 1001,
          }}
        >
          {LINKS.map((link) => {
            const isCurrent =
              link.href === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.href) && link.label !== 'Process';
            return (
              <div key={link.label}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Link
                    to={link.href}
                    onClick={() => setOpen(false)}
                    style={{
                      color: isCurrent ? '#C9A227' : '#FFFFFF',
                      fontSize: 16,
                      fontWeight: 700,
                      textDecoration: 'none',
                      padding: '11px 0',
                      flex: 1,
                      minHeight: 44,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <button
                      type="button"
                      onClick={() => setServicesOpen(!servicesOpen)}
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        border: 'none',
                        color: '#A1A1AA',
                        width: 40,
                        height: 40,
                        borderRadius: 8,
                        display: 'grid',
                        placeItems: 'center',
                        cursor: 'pointer',
                      }}
                      aria-label="Toggle sub-services"
                      aria-expanded={servicesOpen}
                    >
                      <ChevronDown
                        size={16}
                        style={{ transform: servicesOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
                      />
                    </button>
                  )}
                </div>

                {/* Mobile Services Sub-items */}
                {link.children && servicesOpen && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                      paddingLeft: 14,
                      paddingBottom: 8,
                      borderLeft: '2px solid rgba(201,162,39,0.3)',
                      margin: '4px 0 8px 4px',
                    }}
                  >
                    {link.children.map(([childLabel, childHref]) => (
                      <Link
                        key={childHref}
                        to={childHref}
                        onClick={() => setOpen(false)}
                        style={{
                          color: '#A1A1AA',
                          fontSize: 14,
                          fontWeight: 500,
                          textDecoration: 'none',
                          padding: '6px 0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        {childLabel}
                        <ArrowUpRight size={12} style={{ opacity: 0.7 }} />
                      </Link>
                    ))}
                  </div>
                )}
                <div style={{ height: 1, background: 'rgba(255,255,255,0.05)' }} />
              </div>
            );
          })}

          <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', margin: '8px 0' }} />
          <Link
            to="/book-consultation"
            className="button-white"
            onClick={() => setOpen(false)}
            style={{
              textAlign: 'center',
              justifyContent: 'center',
              padding: '14px 20px',
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 700,
              textDecoration: 'none',
              width: '100%',
              marginTop: 4,
              minHeight: 46,
            }}
          >
            Book a Free Consultation <ArrowUpRight size={15} />
          </Link>
        </nav>
      )}
    </header>
  );
}
