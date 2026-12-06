import { useId, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Film,
  Layers,
  Lock,
  PenTool,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import { AgencyInquiryForm } from '../components/AgencyInquiryForm';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { SectionReveal } from '../components/SectionReveal';
import {
  AGENCY_FAQS,
  AGENCY_RESPONSIBILITIES,
  CONCEPT_DEMOS,
  KTUX_RESPONSIBILITIES,
  PARTNER_CATEGORIES,
  PARTNERSHIP_MODELS,
  PILOT_DELIVERABLES,
  PRODUCTION_SERVICES,
  WHY_KTUX_POINTS,
  WORKFLOW_STEPS,
} from '../data/agencyPartnershipData';

const SERVICE_ICONS = [Video, Layers, Film, PenTool, Copy] as const;

export default function AgencyPartnership() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [inquiryIntent, setInquiryIntent] = useState<'partnership' | 'pilot'>('partnership');
  const [focusPulse, setFocusPulse] = useState(0);
  const faqBaseId = useId();

  const scrollToSection = (id: string, intent?: 'partnership' | 'pilot') => {
    if (intent) {
      setInquiryIntent(intent);
      setFocusPulse((prev) => prev + 1);
    }
    const target = document.getElementById(id);
    if (!target) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const navbarOffset = 88;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - navbarOffset;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'White-Label AI UGC & Video Ad Production for Agencies',
    url: 'https://www.ktux.me/agency-partnership',
    provider: {
      '@type': 'Organization',
      name: 'KTUX',
      url: 'https://www.ktux.me',
      email: 'ktuxkeerti@zohomail.in',
    },
    areaServed: ['US', 'GB'],
    audience: {
      '@type': 'BusinessAudience',
      audienceType: 'Marketing and e-commerce agencies',
    },
    description:
      'KTUX helps US and UK marketing agencies produce AI UGC-style ads, product demonstrations and white-label video advertising creatives.',
  };

  return (
    <>
      <Helmet>
        <title>White-Label AI UGC &amp; Video Ad Production for Agencies | KTUX</title>
        <meta
          name="description"
          content="KTUX helps US and UK marketing agencies produce AI UGC-style ads, product demonstrations and white-label video advertising creatives."
        />
        <link rel="canonical" href="https://www.ktux.me/agency-partnership" />
        <meta
          property="og:title"
          content="White-Label AI UGC & Video Ad Production for Agencies | KTUX"
        />
        <meta
          property="og:description"
          content="KTUX helps US and UK marketing agencies produce AI UGC-style ads, product demonstrations and white-label video advertising creatives."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.ktux.me/agency-partnership" />
        <meta property="og:image" content="https://www.ktux.me/ai-ugc-automation.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="White-Label AI UGC & Video Ad Production for Agencies | KTUX"
        />
        <meta
          name="twitter:description"
          content="KTUX helps US and UK marketing agencies produce AI UGC-style ads, product demonstrations and white-label video advertising creatives."
        />
        <meta name="twitter:image" content="https://www.ktux.me/ai-ugc-automation.png" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* ── SECTION 01: HERO ── */}
      <section
        style={{
          position: 'relative',
          paddingTop: 'clamp(112px, 15vw, 176px)',
          paddingBottom: 'clamp(64px, 8vw, 108px)',
          background:
            'radial-gradient(circle at 78% 18%, rgba(201, 162, 39, 0.08), transparent 44%), radial-gradient(circle at 18% 55%, rgba(255, 255, 255, 0.04), transparent 48%), #050507',
          borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
          overflow: 'hidden',
        }}
      >
        <div className="grid-lines" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.5 }} />

        <div className="site-container" style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div className="agency-hero-grid">
            {/* Left Editorial Copy */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <span className="eyebrow">WHITE-LABEL AI CREATIVE PRODUCTION</span>

              <h1
                style={{
                  fontSize: 'clamp(34px, 5.4vw, 64px)',
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.07,
                  color: '#FAFAF8',
                }}
              >
                Your Creative Production Partner,{' '}
                <span className="luxury gold" style={{ fontWeight: 400 }}>
                  Behind the Scenes.
                </span>
              </h1>

              <p
                style={{
                  color: '#E4E4E7',
                  fontSize: 'clamp(16px, 1.9vw, 19px)',
                  lineHeight: 1.7,
                  maxWidth: 560,
                }}
              >
                We help performance marketing and e-commerce agencies create AI-powered UGC-style video ads, product
                demonstrations and advertising creatives for their clients.
              </p>

              {/* Scroll CTAs */}
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginTop: 4 }}>
                <button
                  type="button"
                  onClick={() => scrollToSection('our-work')}
                  className="button-white mobile-btn-full"
                >
                  Explore Our Work <ArrowDown size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('partnership-inquiry', 'partnership')}
                  className="button-glass-play mobile-btn-full"
                >
                  Start a Partnership <ArrowRight size={14} />
                </button>
              </div>

              {/* Agency Positioning Note */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '10px 22px',
                  paddingTop: 18,
                  marginTop: 6,
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#8E8E93',
                  fontSize: 13,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: '#E4E4E7', fontWeight: 600 }}>
                  <ShieldCheck size={15} style={{ color: '#C9A227', flexShrink: 0 }} />
                  Built for US &amp; UK Agencies (2–50 Employees)
                </span>
                <span>You keep strategy, client ownership, and campaign management.</span>
              </div>
            </div>

            {/* Right Composition: Actual Video Demo Thumbnails (9:16 Triptych) */}
            <div
              style={{
                background: 'linear-gradient(160deg, rgba(20, 20, 26, 0.9) 0%, rgba(10, 10, 14, 0.95) 100%)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: 24,
                padding: 'clamp(14px, 2.5vw, 22px)',
                boxShadow: '0 30px 70px rgba(0, 0, 0, 0.65)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 16,
                  gap: 10,
                }}
              >
                <span className="mono" style={{ fontSize: 11, color: '#C9A227', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Concept Demo Previews · 9:16
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSection('our-work')}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#E4E4E7',
                    fontSize: 12,
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: '4px 0',
                  }}
                >
                  Watch Demos <ArrowDown size={12} />
                </button>
              </div>

              <div className="agency-hero-triptych">
                {CONCEPT_DEMOS.map((demo, index) => (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => scrollToSection(demo.id)}
                    aria-label={`Jump to ${demo.title} (${demo.category} Concept Demo)`}
                    className={`agency-hero-thumb ${index === 1 ? 'agency-hero-thumb--center' : ''}`}
                    style={{
                      border:
                        index === 1
                          ? '1px solid rgba(201, 162, 39, 0.55)'
                          : '1px solid rgba(255, 255, 255, 0.14)',
                      boxShadow:
                        index === 1
                          ? '0 18px 36px rgba(0, 0, 0, 0.75)'
                          : '0 12px 24px rgba(0, 0, 0, 0.45)',
                    }}
                  >
                    <ImageWithFallback
                      src={demo.thumbnailUrl}
                      alt={`${demo.title} — ${demo.category} concept demo thumbnail`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.8)',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(180deg, rgba(5,5,7,0.52) 0%, rgba(5,5,7,0.08) 42%, rgba(5,5,7,0.92) 100%)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        padding: 'clamp(7px, 1.4vw, 10px)',
                      }}
                    >
                      <span
                        className="mono agency-hero-thumb-badge"
                        style={{
                          alignSelf: 'flex-start',
                          fontSize: 9,
                          fontWeight: 700,
                          color: '#FAFAF8',
                          background: 'rgba(12, 12, 16, 0.85)',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                          borderRadius: 999,
                          padding: '3px 7px',
                          letterSpacing: '0.05em',
                        }}
                      >
                        Concept Demo
                      </span>

                      <span
                        aria-hidden="true"
                        style={{
                          alignSelf: 'center',
                          width: 'clamp(28px, 4vw, 36px)',
                          height: 'clamp(28px, 4vw, 36px)',
                          borderRadius: '50%',
                          background: 'rgba(12, 12, 16, 0.72)',
                          border: '1px solid rgba(201, 162, 39, 0.55)',
                          color: '#FAFAF8',
                          display: 'grid',
                          placeItems: 'center',
                          backdropFilter: 'blur(8px)',
                          WebkitBackdropFilter: 'blur(8px)',
                        }}
                      >
                        <Play size={13} fill="#FAFAF8" style={{ marginLeft: 1 }} />
                      </span>

                      <div>
                        <span
                          className="mono"
                          style={{
                            display: 'block',
                            fontSize: 9,
                            color: '#C9A227',
                            letterSpacing: '0.07em',
                            textTransform: 'uppercase',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {demo.category}
                        </span>
                        <span
                          style={{
                            display: 'block',
                            fontSize: 'clamp(10px, 1.3vw, 11.5px)',
                            fontWeight: 700,
                            color: '#FFFFFF',
                            lineHeight: 1.25,
                            marginTop: 2,
                          }}
                        >
                          {demo.demoNumber}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: OUR WORK ── */}
      <section
        id="our-work"
        style={{
          scrollMarginTop: 92,
          background: '#07070A',
          padding: 'clamp(72px, 9vw, 120px) 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="site-container" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionReveal>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 20,
                marginBottom: 44,
              }}
            >
              <div style={{ maxWidth: 660, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span className="eyebrow">Selected Concept Demos</span>
                <h2 style={{ fontSize: 'clamp(30px, 4.6vw, 50px)', fontWeight: 800, color: '#FAFAF8' }}>
                  Creative Work That Speaks for Itself.
                </h2>
                <p style={{ color: '#8E8E93', fontSize: 16, lineHeight: 1.7 }}>
                  Explore our AI-powered advertising concepts across multiple product categories.
                </p>
              </div>
              <span className="talos-pill">
                <span className="talos-pill-dot" /> 9:16 Vertical Concept Demos
              </span>
            </div>
          </SectionReveal>

          <div className="agency-demos-grid">
            {CONCEPT_DEMOS.map((demo, idx) => (
              <SectionReveal key={demo.id} delay={idx * 0.06}>
                <article
                  id={demo.id}
                  className="agency-card"
                  style={{
                    scrollMarginTop: 100,
                    background: '#0C0C10',
                    border: '1px solid rgba(255, 255, 255, 0.09)',
                    borderRadius: 24,
                    padding: 'clamp(14px, 2vw, 18px)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16,
                    height: '100%',
                  }}
                >
                  {/* Header Metadata */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                    <span
                      className="mono"
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: '#C9A227',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {demo.demoNumber} — {demo.category}
                    </span>
                    <span
                      className="mono"
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: '#E4E4E7',
                        background: '#14141A',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        borderRadius: 999,
                        padding: '4px 10px',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Concept Demo
                    </span>
                  </div>

                  {/* 9:16 Lazy-Loaded YouTube Embed */}
                  <div className="agency-demo-frame">
                    <iframe
                      src={demo.embedUrl}
                      title={`${demo.title} (${demo.category} Concept Demo)`}
                      loading="lazy"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      style={{
                        width: '100%',
                        height: '100%',
                        border: 'none',
                        display: 'block',
                        background: '#050507',
                      }}
                    />
                  </div>

                  {/* Card Footer Copy */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                    <h3 style={{ fontSize: 19, fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                      {demo.title}
                    </h3>
                    <p style={{ color: '#8E8E93', fontSize: 13.5, lineHeight: 1.65, flex: 1 }}>{demo.summary}</p>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: 12,
                        marginTop: 4,
                        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                        gap: 10,
                      }}
                    >
                      <span className="mono" style={{ fontSize: 11, color: '#71717A' }}>
                        {demo.aspectLabel}
                      </span>
                      <a
                        href={demo.youtubeUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        style={{
                          color: '#E4E4E7',
                          fontSize: 12,
                          fontWeight: 600,
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                        }}
                      >
                        Open on YouTube <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 03: WHAT WE PRODUCE ── */}
      <section
        style={{
          background: '#050507',
          padding: 'clamp(72px, 9vw, 120px) 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="site-container" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionReveal>
            <div style={{ maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 48 }}>
              <span className="eyebrow">Production Capabilities</span>
              <h2 style={{ fontSize: 'clamp(30px, 4.6vw, 50px)', fontWeight: 800, color: '#FAFAF8' }}>
                Creative Production Built for Modern Advertising.
              </h2>
              <p style={{ color: '#8E8E93', fontSize: 16, lineHeight: 1.7 }}>
                Structured short-form deliverables engineered to fit directly inside agency creative calendars—from
                script concepts to modular variation packs.
              </p>
            </div>
          </SectionReveal>

          <div className="agency-services-grid">
            {PRODUCTION_SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[index] ?? Video;
              return (
                <article
                  key={service.title}
                  className="agency-service-card agency-card"
                  style={{
                    background: '#0C0C10',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: 24,
                    padding: 'clamp(22px, 3vw, 28px)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16,
                  }}
                >
                  {/* Visual Architectural Header Frame */}
                  <div
                    style={{
                      background: 'linear-gradient(145deg, #14141A 0%, #09090D 100%)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: 16,
                      padding: '16px 18px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 12,
                        background: 'rgba(201, 162, 39, 0.1)',
                        border: '1px solid rgba(201, 162, 39, 0.3)',
                        color: '#C9A227',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <div style={{ textAlign: 'right', minWidth: 0 }}>
                      <span className="mono" style={{ display: 'block', fontSize: 10, color: '#71717A', letterSpacing: '0.08em' }}>
                        CAPABILITY {service.number}
                      </span>
                      <span style={{ fontSize: 11.5, color: '#E4E4E7', fontWeight: 600 }}>{service.specLabel}</span>
                    </div>
                  </div>

                  <h3 style={{ fontSize: 20, fontWeight: 800, color: '#FFFFFF' }}>{service.title}</h3>
                  <p style={{ color: '#A1A1AA', fontSize: 14, lineHeight: 1.65 }}>{service.description}</p>

                  <ul
                    style={{
                      listStyle: 'none',
                      padding: '14px 0 0',
                      margin: 'auto 0 0',
                      borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 9,
                    }}
                  >
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        style={{ display: 'flex', alignItems: 'center', gap: 9, color: '#E4E4E7', fontSize: 13 }}
                      >
                        <Check size={14} style={{ color: '#C9A227', flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center' }}>
            <Link
              to="/services/ai-ugc-ads"
              style={{
                color: '#A1A1AA',
                fontSize: 13,
                fontWeight: 600,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
              }}
            >
              Explore our broader AI UGC Ads overview <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: WHO WE PARTNER WITH ── */}
      <section
        style={{
          background: '#07070A',
          padding: 'clamp(72px, 9vw, 120px) 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="site-container" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionReveal>
            <div style={{ maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 46 }}>
              <span className="eyebrow">Ideal Agency Partners</span>
              <h2 style={{ fontSize: 'clamp(30px, 4.6vw, 50px)', fontWeight: 800, color: '#FAFAF8' }}>
                Built for Agencies That Manage Growing Brands.
              </h2>
              <p style={{ color: '#8E8E93', fontSize: 16, lineHeight: 1.7 }}>
                Designed for 2–50 person agencies across the US and UK that need reliable behind-the-scenes creative
                production without adding full-time studio overhead.
              </p>
            </div>
          </SectionReveal>

          <div className="agency-2col-grid">
            {PARTNER_CATEGORIES.map((category) => (
              <article
                key={category.title}
                className="agency-card"
                style={{
                  background: '#0C0C10',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 24,
                  padding: 'clamp(22px, 3vw, 28px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      background: '#14141A',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#FFFFFF',
                      flexShrink: 0,
                    }}
                  >
                    <Building2 size={18} />
                  </div>
                  <span
                    className="mono"
                    style={{
                      fontSize: 10.5,
                      color: '#C9A227',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      textAlign: 'right',
                    }}
                  >
                    {category.focusTag}
                  </span>
                </div>

                <h3 style={{ fontSize: 21, fontWeight: 800, color: '#FFFFFF' }}>{category.title}</h3>
                <p style={{ color: '#A1A1AA', fontSize: 14, lineHeight: 1.65 }}>{category.description}</p>
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 14,
                    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                    color: '#E4E4E7',
                    fontSize: 13,
                    lineHeight: 1.6,
                  }}
                >
                  <strong style={{ color: '#C9A227', fontWeight: 700 }}>Workflow Fit: </strong>
                  {category.workflowFit}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 05: WHY KTUX ── */}
      <section
        style={{
          background: '#050507',
          padding: 'clamp(72px, 9vw, 120px) 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="site-container" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="agency-split-grid" style={{ alignItems: 'start', gap: 'clamp(28px, 5vw, 52px)' }}>
            {/* Left Heading + Confidentiality Commitment */}
            <div className="agency-sticky-col" style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <span className="eyebrow">Why Partner With KTUX</span>
              <h2 style={{ fontSize: 'clamp(30px, 4.5vw, 48px)', fontWeight: 800, color: '#FAFAF8' }}>
                Expand Your Creative Production{' '}
                <span className="luxury gold" style={{ fontWeight: 400 }}>
                  Without Expanding Your Team.
                </span>
              </h2>
              <p style={{ color: '#8E8E93', fontSize: 16, lineHeight: 1.7 }}>
                Keep account management, strategic positioning, and ad buying inside your agency while relying on KTUX
                as a discreet creative production partner.
              </p>

              {/* Prominent Agency-Client Relationship Statement */}
              <div
                style={{
                  background: 'linear-gradient(155deg, rgba(201, 162, 39, 0.12) 0%, #0C0C10 100%)',
                  border: '1px solid rgba(201, 162, 39, 0.4)',
                  borderRadius: 20,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#C9A227' }}>
                  <Lock size={18} />
                  <span className="mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Client Protection &amp; NDA Policy
                  </span>
                </div>
                <p style={{ color: '#FFFFFF', fontSize: 16, fontWeight: 700, lineHeight: 1.55 }}>
                  “KTUX respects agency-client relationships. We do not contact agency clients directly without prior
                  permission.”
                </p>
                <p style={{ color: '#E4E4E7', fontSize: 13.5, lineHeight: 1.65 }}>
                  Mutual NDA and confidentiality arrangements can be discussed prior to sharing client briefs, product
                  information, or brand guidelines.
                </p>
              </div>
            </div>

            {/* Right 7-Point Capability List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {WHY_KTUX_POINTS.map((point) => (
                <div
                  key={point.title}
                  className="agency-card"
                  style={{
                    background: '#0C0C10',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: 16,
                    padding: '18px 20px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      background: 'rgba(201, 162, 39, 0.12)',
                      border: '1px solid rgba(201, 162, 39, 0.3)',
                      color: '#C9A227',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <Check size={14} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF' }}>{point.title}</h3>
                    <p style={{ color: '#8E8E93', fontSize: 13.5, lineHeight: 1.6, marginTop: 4 }}>{point.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: HOW IT WORKS ── */}
      <section
        style={{
          background: '#07070A',
          padding: 'clamp(72px, 9vw, 120px) 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="site-container" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionReveal>
            <div style={{ textAlign: 'center', maxWidth: 660, margin: '0 auto 52px', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
              <span className="eyebrow">6-Step Production Process</span>
              <h2 style={{ fontSize: 'clamp(30px, 4.6vw, 50px)', fontWeight: 800, color: '#FAFAF8' }}>
                A Simple Production Workflow.
              </h2>
              <p style={{ color: '#8E8E93', fontSize: 16, lineHeight: 1.7 }}>
                Clear approval gates from initial product brief to white-label final files, keeping your agency in
                control at every step.
              </p>
            </div>
          </SectionReveal>

          {/* 6-Step Grid */}
          <div className="agency-workflow-grid">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.step}
                className="agency-card"
                style={{
                  background: '#0C0C10',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 20,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="mono" style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF' }}>
                    {step.step}
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: step.owner === 'KTUX' ? 'rgba(201, 162, 39, 0.14)' : 'rgba(255, 255, 255, 0.06)',
                      border:
                        step.owner === 'KTUX'
                          ? '1px solid rgba(201, 162, 39, 0.35)'
                          : '1px solid rgba(255, 255, 255, 0.12)',
                      color: step.owner === 'KTUX' ? '#C9A227' : '#E4E4E7',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {step.owner}
                  </span>
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.35 }}>{step.title}</h3>
                <p style={{ color: '#8E8E93', fontSize: 13.5, lineHeight: 1.65 }}>{step.detail}</p>
              </div>
            ))}
          </div>

          {/* Responsibility Distinction */}
          <div className="agency-2col-grid" style={{ marginTop: 28 }}>
            <div
              style={{
                background: '#0C0C10',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: 22,
                padding: 'clamp(22px, 3vw, 28px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Users size={18} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                <h3 style={{ fontSize: 19, fontWeight: 800, color: '#FFFFFF' }}>Agency Responsibilities</h3>
              </div>
              <p style={{ color: '#8E8E93', fontSize: 13.5, lineHeight: 1.6 }}>
                Client communication, campaign strategy, advertising management.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '4px 0 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {AGENCY_RESPONSIBILITIES.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#E4E4E7', fontSize: 14 }}>
                    <Check size={14} style={{ color: '#FFFFFF', flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                background: 'linear-gradient(155deg, rgba(201, 162, 39, 0.08) 0%, #0C0C10 100%)',
                border: '1px solid rgba(201, 162, 39, 0.35)',
                borderRadius: 22,
                padding: 'clamp(22px, 3vw, 28px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Sparkles size={18} style={{ color: '#C9A227', flexShrink: 0 }} />
                <h3 style={{ fontSize: 19, fontWeight: 800, color: '#FFFFFF' }}>KTUX Responsibilities</h3>
              </div>
              <p style={{ color: '#A1A1AA', fontSize: 13.5, lineHeight: 1.6 }}>
                Creative concepts, AI video production, approved revisions and final delivery.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '4px 0 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {KTUX_RESPONSIBILITIES.map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#FAFAF8', fontSize: 14 }}>
                    <Check size={14} style={{ color: '#C9A227', flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: PAID PILOT PROJECT ── */}
      <section
        style={{
          background: '#050507',
          padding: 'clamp(72px, 9vw, 120px) 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="site-container" style={{ maxWidth: 1040, margin: '0 auto' }}>
          <div
            style={{
              background:
                'radial-gradient(circle at 85% 15%, rgba(201, 162, 39, 0.14), transparent 50%), #0C0C10',
              border: '1px solid rgba(201, 162, 39, 0.4)',
              borderRadius: 28,
              padding: 'clamp(24px, 5vw, 52px)',
              boxShadow: '0 28px 70px rgba(0, 0, 0, 0.65)',
            }}
          >
            <div className="agency-split-grid" style={{ alignItems: 'center', gap: 'clamp(28px, 5vw, 48px)' }}>
              {/* Left Pilot Pitch */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <span className="eyebrow">Paid Creative Pilot</span>
                <h2 style={{ fontSize: 'clamp(30px, 4.4vw, 46px)', fontWeight: 800, color: '#FAFAF8' }}>
                  Start With One Creative Pilot.
                </h2>
                <p style={{ color: '#E4E4E7', fontSize: 15.5, lineHeight: 1.7 }}>
                  Evaluate our production workflow, creative quality, and white-label handoff on a single product
                  before committing to monthly batches.
                </p>
                <p style={{ color: '#8E8E93', fontSize: 13.5, lineHeight: 1.65 }}>
                  Final pricing and turnaround depend on the approved brief and production requirements.
                </p>

                <div style={{ marginTop: 6 }}>
                  <button
                    type="button"
                    onClick={() => scrollToSection('partnership-inquiry', 'pilot')}
                    className="button-white mobile-btn-full"
                    style={{ minHeight: 48 }}
                  >
                    Request a Pilot Quote <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              {/* Right Deliverables List */}
              <div
                style={{
                  background: '#14141A',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 20,
                  padding: 'clamp(20px, 3vw, 26px)',
                }}
              >
                <span
                  className="mono"
                  style={{
                    display: 'block',
                    fontSize: 11,
                    color: '#C9A227',
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                    marginBottom: 16,
                  }}
                >
                  Pilot Deliverables Included
                </span>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  {PILOT_DELIVERABLES.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        color: '#FFFFFF',
                        fontSize: 14.5,
                        fontWeight: 600,
                      }}
                    >
                      <span
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          background: 'rgba(201, 162, 39, 0.16)',
                          color: '#C9A227',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Check size={13} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: MONTHLY PRODUCTION PARTNERSHIP ── */}
      <section
        style={{
          background: '#07070A',
          padding: 'clamp(72px, 9vw, 120px) 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="site-container" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionReveal>
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 50px', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
              <span className="eyebrow">Collaboration Models</span>
              <h2 style={{ fontSize: 'clamp(30px, 4.6vw, 50px)', fontWeight: 800, color: '#FAFAF8' }}>
                Your Long-Term Creative Production Partner.
              </h2>
              <p style={{ color: '#8E8E93', fontSize: 16, lineHeight: 1.7 }}>
                Choose the structure that aligns with your agency roster. Video volume, turnaround, revisions, usage
                rights, and pricing are agreed in advance.
              </p>
            </div>
          </SectionReveal>

          <div className="agency-models-grid">
            {PARTNERSHIP_MODELS.map((model, idx) => (
              <article
                key={model.title}
                className={`agency-card ${idx === 1 ? 'agency-card--highlight' : ''}`}
                style={{
                  background: '#0C0C10',
                  border:
                    idx === 1
                      ? '1px solid rgba(201, 162, 39, 0.45)'
                      : '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 24,
                  padding: 'clamp(22px, 3vw, 30px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: '#C9A227',
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                  }}
                >
                  {model.tag}
                </span>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF' }}>{model.title}</h3>
                <p style={{ color: '#A1A1AA', fontSize: 14, lineHeight: 1.65 }}>{model.summary}</p>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: '16px 0 0',
                    margin: 'auto 0 0',
                    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  {model.highlights.map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 9, color: '#E4E4E7', fontSize: 13.5 }}>
                      <Check size={14} style={{ color: '#C9A227', flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 09: FAQ ── */}
      <section
        style={{
          background: '#050507',
          padding: 'clamp(72px, 9vw, 120px) 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="site-container" style={{ maxWidth: 1120, margin: '0 auto' }}>
          <div className="agency-split-grid" style={{ alignItems: 'start', gap: 'clamp(28px, 5vw, 52px)' }}>
            <div className="agency-sticky-col" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <span className="eyebrow">Agency FAQ</span>
              <h2 style={{ fontSize: 'clamp(30px, 4.4vw, 46px)', fontWeight: 800, color: '#FAFAF8' }}>
                Clear Answers Before You Brief Us.
              </h2>
              <p style={{ color: '#8E8E93', fontSize: 15.5, lineHeight: 1.7 }}>
                Practical details on white-label delivery, client ownership, NDAs, synthetic presenters, and monthly
                production workflows.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {AGENCY_FAQS.map((faq, index) => {
                const isOpen = activeFaq === index;
                const buttonId = `${faqBaseId}-trigger-${index}`;
                const panelId = `${faqBaseId}-panel-${index}`;
                return (
                  <div
                    key={faq.question}
                    style={{
                      background: isOpen ? '#14141A' : '#0C0C10',
                      border: isOpen
                        ? '1px solid rgba(201, 162, 39, 0.45)'
                        : '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: 16,
                      overflow: 'hidden',
                      transition: 'background-color 0.25s ease, border-color 0.25s ease',
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: 15 }}>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setActiveFaq(isOpen ? null : index)}
                        style={{
                          width: '100%',
                          minHeight: 56,
                          padding: '16px 20px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                          background: 'transparent',
                          border: 'none',
                          color: '#FFFFFF',
                          fontSize: 15,
                          fontWeight: 700,
                          textAlign: 'left',
                          cursor: 'pointer',
                        }}
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          size={16}
                          aria-hidden="true"
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.25s ease',
                            color: isOpen ? '#C9A227' : '#8E8E93',
                            flexShrink: 0,
                          }}
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isOpen}
                      className="agency-faq-panel"
                      data-open={isOpen}
                    >
                      <div className="agency-faq-inner">
                        <div style={{ padding: '0 20px 20px', color: '#E4E4E7', fontSize: 14, lineHeight: 1.7 }}>
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: PARTNERSHIP INQUIRY FORM ── */}
      <section
        id="partnership-inquiry"
        style={{
          scrollMarginTop: 92,
          background: '#07070A',
          padding: 'clamp(72px, 9vw, 120px) 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="site-container" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="agency-split-grid" style={{ alignItems: 'start', gap: 'clamp(28px, 5vw, 52px)' }}>
            {/* Left Partnership Overview */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <span className="eyebrow">Start a Conversation</span>
              <h2 style={{ fontSize: 'clamp(32px, 4.6vw, 50px)', fontWeight: 800, color: '#FAFAF8' }}>
                Let’s Build Something Together.
              </h2>
              <p style={{ color: '#A1A1AA', fontSize: 16, lineHeight: 1.7 }}>
                Tell us about your agency, target client verticals, and whether you would like to start with a paid
                pilot or explore ongoing creative production batches.
              </p>

              <div
                style={{
                  background: '#0C0C10',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 20,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <span className="mono" style={{ fontSize: 11, color: '#C9A227', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  What Happens Next
                </span>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
                  {[
                    'We review your agency brief and expected monthly volume.',
                    'If needed, we put an NDA in place before reviewing client products.',
                    'We align on pilot scope or monthly batch deliverables and pricing.',
                  ].map((step) => (
                    <li key={step} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, color: '#E4E4E7', fontSize: 14, lineHeight: 1.55 }}>
                      <Check size={14} style={{ color: '#C9A227', flexShrink: 0, marginTop: 4 }} />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ color: '#8E8E93', fontSize: 13.5, lineHeight: 1.65 }}>
                Need full-stack web development or AI workflow automation instead?{' '}
                <Link to="/contact" style={{ color: '#FFFFFF', fontWeight: 600, textDecoration: 'underline' }}>
                  Use our general project contact form
                </Link>
                .
              </div>
            </div>

            {/* Right Interactive Form */}
            <AgencyInquiryForm
              inquiryIntent={inquiryIntent}
              focusPulse={focusPulse}
              onClearPilotIntent={() => setInquiryIntent('partnership')}
            />
          </div>
        </div>
      </section>

      {/* ── SECTION 11: FINAL CTA ── */}
      <section
        style={{
          background:
            'radial-gradient(circle at 50% 25%, rgba(201, 162, 39, 0.1), transparent 58%), #050507',
          padding: 'clamp(80px, 11vw, 132px) 0',
          textAlign: 'center',
        }}
      >
        <div
          className="site-container"
          style={{
            maxWidth: 780,
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <span className="eyebrow">White-Label Agency Collaboration</span>
          <h2 style={{ fontSize: 'clamp(32px, 5.5vw, 58px)', fontWeight: 900, color: '#FAFAF8', lineHeight: 1.1 }}>
            Your Next Creative Production Partner Is Here.
          </h2>
          <p style={{ color: '#A1A1AA', fontSize: 'clamp(15px, 2vw, 18px)', lineHeight: 1.7, maxWidth: 540 }}>
            Let’s help your agency deliver more creative possibilities for the brands you manage.
          </p>
          <div style={{ marginTop: 8, width: '100%', display: 'flex', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => scrollToSection('partnership-inquiry', 'partnership')}
              className="button-white mobile-btn-full"
              style={{ minHeight: 50, paddingInline: 28, fontSize: 14 }}
            >
              Start an Agency Partnership <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
