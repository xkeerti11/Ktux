import { Helmet } from 'react-helmet-async';
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Accordion } from '../components/Accordion';
import { CalComBooking } from '../components/CalComBooking';

const faqItems = [
  {
    question: 'Is the consultation really free?',
    answer:
      'Yes. The initial 30-minute discovery call is completely free and focused on understanding your technical goals, operational bottlenecks, and creative or engineering options.',
  },
  {
    question: 'What happens after I choose a time?',
    answer:
      'Cal.com confirms your slot automatically and sends the video meeting link and calendar invite to your email. No back-and-forth scheduling is needed.',
  },
  {
    question: 'What should I bring to the call?',
    answer:
      'Share your current website or campaign URL, key workflows you want to automate, or the product SKU and brief you are exploring for AI UGC creative production.',
  },
  {
    question: 'Who will I speak with during the call?',
    answer:
      'You speak directly with the KTUX engineering and production team rather than a generic sales script, so feasibility, scope, and deliverables can be discussed concretely.',
  },
  {
    question: 'Can I reschedule?',
    answer: 'Yes. Use the reschedule or cancellation link included inside your Cal.com confirmation email at any time.',
  },
];

export default function BookConsultation() {
  return (
    <>
      <Helmet>
        <title>Book a Free 30-Min AI &amp; Web Strategy Consultation | KTUX</title>
        <meta
          name="description"
          content="Schedule a free 30-minute discovery consultation with KTUX to plan website development, AI automation, autonomous agents, or white-label agency video production."
        />
        <link rel="canonical" href="https://www.ktux.me/book-consultation" />
      </Helmet>

      <section className="page-hero light-hero booking-hero">
        <div className="site-container">
          <span className="eyebrow">A useful first conversation</span>
          <h1 className="display">
            Let&apos;s find the<br />
            <span className="luxury gold">right next step.</span>
          </h1>
          <p className="section-copy">
            Thirty minutes with the KTUX engineering and creative team. Leave with a clearer read on architecture options, automation workflows, and practical next deliverables.
          </p>
        </div>
      </section>

      <section className="section booking-section">
        <div className="site-container booking-layout">
          <aside className="booking-progress" aria-label="Booking information">
            <span className="eyebrow">Booking flow</span>
            <div className="booking-step active">
              <span>
                <CalendarDays size={15} />
              </span>
              <strong>Choose a time</strong>
            </div>
            <div className="booking-step">
              <span>
                <Clock3 size={15} />
              </span>
              <strong>Share your context</strong>
            </div>
            <div className="booking-step">
              <span>
                <CheckCircle2 size={15} />
              </span>
              <strong>Get confirmation</strong>
            </div>
            <div className="booking-confirm booking-info-pills">
              <span>
                <Clock3 size={14} /> 30 minutes
              </span>
              <span>
                <Video size={14} /> Online meeting
              </span>
            </div>

            <div className="booking-aside-notes">
              <h2>What we cover together</h2>
              <ul>
                <li>Website speed, conversion bottlenecks, and React or TypeScript platform architecture.</li>
                <li>AI workflow automation opportunities, CRM pipelines, and webhook integrations.</li>
                <li>Custom AI agent scoping with retrieval grounding, escalation rules, and security boundaries.</li>
                <li>White-label AI UGC ad production, product demos, and paid creative pilot planning for marketing agencies.</li>
              </ul>
              <p className="booking-prep-note">
                If you are evaluating a site rebuild, automation buildout, or an agency pilot batch, sharing your existing URL and primary bottleneck helps us focus the 30 minutes directly on practical options and realistic scope.
              </p>
              <nav className="booking-aside-links" aria-label="Explore KTUX services before booking">
                <Link to="/services/website-development">Website Development Services</Link>
                <Link to="/services/ai-automation">AI Automation Workflows</Link>
                <Link to="/services/ai-agents">Autonomous AI Agents</Link>
                <Link to="/services/ai-ugc-ads">AI UGC Video Ads</Link>
                <Link to="/services/branding">Brand Identity &amp; Design Systems</Link>
                <Link to="/agency-partnership">White-Label Agency Partnership</Link>
              </nav>
            </div>
          </aside>

          <div className="booking-card surface-card">
            <span className="eyebrow">Cal.com scheduler</span>
            <h2>
              Pick a moment<br />
              <span className="luxury gold">that works.</span>
            </h2>
            <CalComBooking height={700} />
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="site-container faq-layout">
          <div>
            <span className="eyebrow">Before we talk</span>
            <h2 className="section-title">
              A few useful<br />
              <span className="luxury gold">answers.</span>
            </h2>
            <p className="booking-faq-copy">
              Need an asynchronous scope discussion or already have a brief ready?{' '}
              <Link className="back-link" to="/contact">
                Send a detailed project inquiry <ArrowRight size={14} />
              </Link>{' '}
              or explore our{' '}
              <Link className="back-link" to="/ai-assistant">
                AI Architecture Assistant <ArrowRight size={14} />
              </Link>.
            </p>
          </div>
          <Accordion items={faqItems} />
        </div>
      </section>
    </>
  );
}
