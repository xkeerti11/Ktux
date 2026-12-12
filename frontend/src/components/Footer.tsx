import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { KtuxLogo } from './KtuxLogo';

const columns = [
  {
    title: 'Resources',
    links: [
      ['Services Overview', '/services'],
      ['Portfolio Showcase', '/portfolio'],
      ['Technical Case Studies', '/case-studies'],
      ['Studio Pricing', '/pricing'],
      ['For Agencies — Partnerships', '/agency-partnership'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About KTUX Studio', '/about'],
      ['Journal & System Notes', '/blog'],
      ['KTUX AI Assistant', '/ai-assistant'],
      ['Contact Studio', '/contact'],
    ],
  },
  {
    title: 'Services',
    links: [
      ['Website Development', '/services/website-development'],
      ['AI Automation Workflows', '/services/ai-automation'],
      ['AI UGC Video Ads', '/services/ai-ugc-ads'],
      ['Brand Identity & Design', '/services/branding'],
      ['Autonomous AI Agents', '/services/ai-agents'],
    ],
  },
];

export function Footer() {
  return (
    <footer
      style={{
        background: '#050507',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        paddingTop: 'clamp(48px, 8vw, 80px)',
        paddingBottom: 'clamp(28px, 5vw, 40px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="site-container" style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Top Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
            gap: 'clamp(24px, 4vw, 40px)',
            paddingBottom: 'clamp(36px, 6vw, 60px)',
          }}
        >
          {/* Brand Col */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Link
              to="/"
              className="ktux-brand-lockup"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
                color: '#FFFFFF',
              }}
              aria-label="KTUX Home"
            >
              <KtuxLogo variant="wordmark" height={28} />
            </Link>
            <p style={{ color: '#8E8E93', fontSize: 13, lineHeight: 1.7, maxWidth: 300 }}>
              Full-stack AI automation & digital engineering ecosystem built for high-growth modern businesses.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#10B981', fontSize: 12, fontWeight: 600 }}>
              <CheckCircle2 size={15} /> Verified System Architecture
            </div>
          </div>

          {/* Nav Link Columns */}
          {columns.map((column) => (
            <div key={column.title} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span style={{ color: '#FFFFFF', fontSize: 13, fontWeight: 700, letterSpacing: '0.02em' }}>
                {column.title}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {column.links.map(([label, href]) => (
                  <Link
                    key={href}
                    to={href}
                    style={{
                      color: '#8E8E93',
                      fontSize: 13,
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#8E8E93')}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Direct Line / Contact Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <span style={{ color: '#FFFFFF', fontSize: 13, fontWeight: 700, letterSpacing: '0.02em' }}>
              Direct Line
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link
                to="/book-consultation"
                style={{
                  color: '#C9A227',
                  fontSize: 13,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  textDecoration: 'none',
                }}
              >
                Book a Free Consultation <ArrowUpRight size={13} />
              </Link>
              <a
                href="https://wa.me/917992497672"
                target="_blank"
                rel="noreferrer noopener"
                style={{
                  color: '#8E8E93',
                  fontSize: 13,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#8E8E93')}
              >
                <Phone size={14} style={{ color: '#10B981', flexShrink: 0 }} /> WhatsApp Quick Chat
              </a>
              <a
                href="mailto:keerti@ktux.me"
                style={{
                  color: '#8E8E93',
                  fontSize: 13,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#8E8E93')}
              >
                <Mail size={14} style={{ color: '#FFFFFF', flexShrink: 0 }} /> keerti@ktux.me
              </a>
              <span style={{ color: '#8E8E93', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={14} style={{ color: '#FFFFFF', flexShrink: 0 }} /> India · Global Delivery
              </span>
            </div>
          </div>
        </div>

        {/* Massive Outlined Metallic Footer Watermark */}
        <div className="talos-footer-watermark">
          KTUX
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 14,
            paddingTop: 24,
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            color: '#71717A',
            fontSize: 12,
          }}
        >
          <span>© {new Date().getFullYear()} KTUX. All rights reserved.</span>
          <span>Designed with high-contrast precision · Built for scale</span>
        </div>
      </div>
    </footer>
  );
}
