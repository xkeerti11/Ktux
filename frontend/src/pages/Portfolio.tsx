import { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, ArrowUpRight, ExternalLink, Search, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { listCaseStudies } from '../lib/api/endpoints';
import { CASE_STUDIES_DATA, type ExtendedCaseStudy } from '../data/caseStudiesData';
import { ProjectLivePreview } from '../components/ProjectLivePreview';
import { SectionReveal } from '../components/SectionReveal';
import { CoverflowCarousel } from '../components/CoverflowCarousel';

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const categories = [
  'All',
  'AI UGC Ads',
  'Healthcare',
  'Education',
  'Real-Time & Social',
  'Real Estate',
  'Startups',
];

export default function Portfolio() {
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const t = window.setTimeout(() => setQuery(search), 320);
    return () => window.clearTimeout(t);
  }, [search]);

  const { data } = useQuery({
    queryKey: ['portfolio', query, category],
    queryFn: () =>
      listCaseStudies({
        search: query || undefined,
        industry: category === 'All' ? undefined : category,
        page: 1,
        limit: 30,
      }),
    initialData: {
      success: true,
      data: CASE_STUDIES_DATA,
      pagination: { total: CASE_STUDIES_DATA.length, page: 1, limit: 30, pages: 1 },
    },
  });

  const projects = useMemo(() => {
    const apiData = (data?.data as ExtendedCaseStudy[]) || [];
    const source = apiData.length ? apiData : CASE_STUDIES_DATA;

    return source.filter((project) => {
      const matchSearch =
        !query ||
        project.title.toLowerCase().includes(query.toLowerCase()) ||
        project.overview.toLowerCase().includes(query.toLowerCase()) ||
        project.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase()));

      const matchCategory =
        category === 'All' ||
        project.industryTag.toLowerCase().includes(category.toLowerCase()) ||
        (category === 'Education' && project.industryTag.includes('Education')) ||
        (category === 'Healthcare' && project.industryTag.includes('Healthcare')) ||
        (category === 'Real Estate' && project.industryTag.includes('Real Estate')) ||
        (category === 'Real-Time & Social' && project.industryTag.includes('Real-Time'));

      return matchSearch && matchCategory;
    });
  }, [data, query, category]);

  return (
    <>
      <Helmet>
        <title>Portfolio &amp; Production Systems — KTUX</title>
        <meta
          name="description"
          content="Explore our flagship full-stack production platforms, AI voice tutors, real-time WebRTC ecosystems, and luxury digital platforms."
        />
        <link rel="canonical" href="https://www.ktux.me/portfolio" />
      </Helmet>

      {/* ── 1. Hero ── */}
      <section
        style={{
          background: 'radial-gradient(circle at 75% 20%, rgba(255, 255, 255, 0.05), transparent 45%), #050507',
          paddingTop: 'clamp(110px, 16vw, 170px)',
          paddingBottom: 'clamp(40px, 6vw, 70px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
          position: 'relative',
        }}
      >
        <div className="grid-lines" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.6 }} />

        <div className="site-container" style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <SectionReveal>
            <span className="talos-pill" style={{ marginBottom: 18 }}>
              <span className="talos-pill-dot" /> Production Flagship Deployments
            </span>
            <h1
              style={{
                fontSize: 'clamp(32px, 6vw, 64px)',
                fontWeight: 900,
                letterSpacing: '-0.04em',
                lineHeight: 1.1,
                color: '#FFFFFF',
                marginTop: 10,
              }}
            >
              Selected Systems & Work
            </h1>
            <p
              style={{
                color: '#8E8E93',
                fontSize: 'clamp(15px, 2vw, 18px)',
                lineHeight: 1.7,
                marginTop: 14,
                maxWidth: 680,
              }}
            >
              Explore live production platforms spanning healthcare clinical systems, conversational voice AI, sub-50ms WebRTC messaging, and luxury real estate engines.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* ── 3D Flagship Work Coverflow Carousel ── */}
      <section
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(201, 162, 39, 0.08), #050507 70%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingTop: 'clamp(36px, 5vw, 60px)',
          paddingBottom: 'clamp(40px, 6vw, 70px)',
          overflow: 'hidden',
        }}
      >
        <div className="site-container" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionReveal>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <span className="talos-pill" style={{ display: 'inline-flex', marginBottom: 12 }}>
                <span className="talos-pill-dot" /> Flagship Work Showcase
              </span>
              <h2
                style={{
                  fontSize: 'clamp(26px, 4vw, 42px)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: '#FFFFFF',
                  margin: '8px 0',
                }}
              >
                Interactive Production <span style={{ color: 'var(--color-gold, #C9A227)' }}>Showcase</span>
              </h2>
              <p style={{ color: '#8E8E93', fontSize: 15, maxWidth: 560, margin: '8px auto 0' }}>
                Swipe through our live production systems, enterprise architecture, and verified client outcomes.
              </p>
            </div>
          </SectionReveal>

          <CoverflowCarousel
            items={CASE_STUDIES_DATA}
            stageHeight={480}
            renderItem={(study, isActive) => (
              <div className={`cc-card${isActive ? ' active' : ''}`}>
                <div className="cc-stage">
                  <ProjectLivePreview
                    liveUrl={study.liveUrl}
                    title={study.title}
                    industryTag={study.industryTag}
                    height="100%"
                    previewImage={study.images?.[0]}
                    isActiveCard={isActive}
                  />
                </div>

                <div className="cc-bar">
                  <div className="cc-meta">
                    <span className="cc-title">{study.title}</span>
                    <span className="cc-pill">{study.industryTag}</span>
                  </div>

                  <div className="cc-actions">
                    <Link to={`/case-studies/${study.slug}`} className="cc-case-link">
                      Details <ArrowUpRight size={13} />
                    </Link>

                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button-white cc-live-btn"
                      >
                        {study.liveUrl.includes('youtube') || study.liveUrl.includes('youtu.be') ? (
                          <>Watch Video <ExternalLink size={11} /></>
                        ) : (
                          <>Open Live <ExternalLink size={11} /></>
                        )}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          />
        </div>
      </section>

      {/* ── 2. Filters & Search ── */}
      <section style={{ background: '#050507', padding: 'clamp(28px, 5vw, 40px) 0 clamp(60px, 8vw, 100px)' }}>
        <div className="site-container" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 16,
              marginBottom: 36,
              paddingBottom: 20,
              borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
            }}
          >
            {/* Search Bar */}
            <div style={{ flex: '1 1 260px', maxWidth: 420, width: '100%' }}>
              <label
                htmlFor="portfolio-search-input"
                style={{
                  background: '#0C0C10',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 999,
                  padding: '10px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  width: '100%',
                }}
              >
                <Search size={16} style={{ color: '#8E8E93', flexShrink: 0 }} />
                <input
                  id="portfolio-search-input"
                  aria-label="Search projects by title, tech stack, or feature"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by title, tech stack, or feature..."
                  style={{
                    color: '#FFFFFF',
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    fontSize: 14,
                    width: '100%',
                  }}
                />
              </label>
            </div>

            {/* Category Filter Pills with touch scrolling */}
            <div className="mobile-scroll-row" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {categories.map((cat) => {
                const isActive = category === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    style={{
                      background: isActive ? '#FFFFFF' : '#0C0C10',
                      border: isActive ? '1px solid #FFFFFF' : '1px solid rgba(255, 255, 255, 0.08)',
                      color: isActive ? '#050507' : '#8E8E93',
                      fontWeight: isActive ? 800 : 600,
                      fontSize: 12,
                      padding: '8px 16px',
                      borderRadius: 999,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project Cards Grid */}
          {projects.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', background: '#0C0C10', borderRadius: 24, border: '1px solid rgba(255,255,255,0.08)' }}>
              <p style={{ color: '#8E8E93', fontSize: 16 }}>No projects matched your search criteria.</p>
              <button
                onClick={() => { setCategory('All'); setSearch(''); }}
                className="button-white"
                style={{ marginTop: 16, cursor: 'pointer' }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="pf-grid">
              {projects.map((project, i) => (
                <SectionReveal key={project._id} delay={i * 0.04}>
                  <div className="pf-card">
                    {/* Live Preview Container */}
                    <div className="pf-preview">
                      <ProjectLivePreview
                        liveUrl={project.liveUrl}
                        title={project.title}
                        industryTag={project.industryTag}
                        height={240}
                        previewImage={project.images?.[0]}
                      />
                    </div>

                    {/* Card Body */}
                    <div className="pf-body">
                      <div className="pf-head">
                        <span className="pf-tag">{project.industryTag}</span>

                        <div className="pf-links">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="pf-live-pill"
                            >
                              Live <ExternalLink size={11} />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="pf-gh-pill"
                              aria-label={`${project.title} GitHub repository`}
                            >
                              <GithubIcon size={12} />
                            </a>
                          )}
                        </div>
                      </div>

                      <Link to={`/case-studies/${project.slug}`} className="pf-title-link">
                        <h2>{project.title}</h2>
                      </Link>

                      <p className="pf-overview">{project.overview}</p>

                      {/* Result metrics */}
                      {project.results?.length > 0 && (
                        <div className="pf-metrics">
                          {project.results.slice(0, 2).map((res) => (
                            <div key={res.label} className="pf-metric-item">
                              <span>{res.value}</span> <span className="pf-metric-label">· {res.label}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Tech stack */}
                      {project.techStack?.length > 0 && (
                        <div className="pf-techs">
                          {project.techStack.slice(0, 4).map((t) => (
                            <span key={t} className="pf-tech-pill">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}

                      <Link to={`/case-studies/${project.slug}`} className="pf-more-link">
                        Explore Case Study <ArrowUpRight size={13} />
                      </Link>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── 3. Bottom CTA ── */}
      <section
        style={{
          background: 'radial-gradient(circle at 50% 30%, rgba(255,255,255,0.06), transparent 60%), #050507',
          padding: 'clamp(80px, 10vw, 120px) 0',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          textAlign: 'center',
        }}
      >
        <div className="site-container" style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <span className="talos-pill">
            <span className="talos-pill-dot" /> Your Project
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, color: '#FFFFFF' }}>
            Ready to Architect Your System?
          </h2>
          <p style={{ color: '#8E8E93', fontSize: 16, maxWidth: 500, lineHeight: 1.7 }}>
            We engineer high-impact digital platforms with velocity, security, and aesthetic craft.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/book-consultation" className="button-white">
              Book Free Consultation <ArrowUpRight size={14} />
            </Link>
            <Link to="/about" className="button-glass-play">
              Meet The Founders →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
