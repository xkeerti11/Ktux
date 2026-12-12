import { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Bot, Link as LinkIcon, MessageCircle, RotateCcw, Send, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAiChat } from '../hooks/useAiChat';
import { formatAiMessage } from '../lib/renderMarkdown';

const actions = [
  'Website Speed & Tech',
  'View Pricing & ROI',
  'AI Agent Capabilities',
  'Case Studies & Portfolio',
  'Book Strategy Call',
];

export default function AiAssistant() {
  const [input, setInput] = useState('');
  const bottom = useRef<HTMLDivElement>(null);
  const { messages, isPending, send, reset } = useAiChat();

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isPending]);

  const submit = (value = input) => {
    if (!value.trim()) return;
    send(value);
    setInput('');
  };

  return (
    <>
      <Helmet>
        <title>AI Concierge &amp; Architecture Consultant — KTUX</title>
        <meta
          name="description"
          content="Consult with the KTUX AI Architect about web performance, autonomous AI agents, workflow automation, brand design systems, and agency partnership scoping."
        />
        <link rel="canonical" href="https://www.ktux.me/ai-assistant" />
      </Helmet>

      <div className="assistant-page">
        <div className="assistant-header">
          <div className="site-container assistant-header-inner">
            <div className="assistant-title">
              <span className="chat-avatar" aria-hidden="true">
                <Bot size={21} />
              </span>
              <span>
                <span className="eyebrow">KTUX Intelligence</span>
                <h1 className="assistant-h1">KTUX AI Concierge &amp; Architecture Assistant</h1>
                <small>
                  <i /> Online · Interactive Technical &amp; Creative Scoping
                </small>
              </span>
            </div>
            <button className="button button-ghost" onClick={reset}>
              <RotateCcw size={15} /> New conversation
            </button>
          </div>
        </div>

        <section className="assistant-main" aria-label="AI Architecture Assistant workspace">
          <div className="assistant-stream">
            <div className="assistant-brief">
              <div className="assistant-brief-copy">
                <h2>What the KTUX AI Architecture Assistant Helps You Plan</h2>
                <p>
                  Use this interactive assistant to scope requirements, compare delivery approaches, and identify the right service track before scheduling a technical discovery call. For direct founder input, you can{' '}
                  <Link to="/book-consultation">book a 30-minute strategy consultation</Link> or{' '}
                  <Link to="/contact">submit a project inquiry</Link>.
                </p>
              </div>
              <div className="assistant-brief-grid">
                <div className="assistant-topic">
                  <h3>Web Engineering &amp; Brand Systems</h3>
                  <p>Ask about React and Node.js architecture, page speed optimization, conversion-focused UX, and token-driven design systems built for maintainability.</p>
                </div>
                <div className="assistant-topic">
                  <h3>AI Automation &amp; Autonomous Agents</h3>
                  <p>Explore workflow orchestration, lead qualification pipelines, customer support concierges, and custom API integrations with human-in-the-loop controls.</p>
                </div>
                <div className="assistant-topic">
                  <h3>AI UGC Ads &amp; Agency Partnerships</h3>
                  <p>Review white-label AI video creative production, hook variations, paid creative pilots for marketing agencies, and confidential collaboration models.</p>
                </div>
              </div>
              <nav className="assistant-brief-links" aria-label="Core KTUX solutions">
                <Link to="/services/website-development">Explore Website Development Services</Link>
                <Link to="/services/ai-automation">See AI Automation Solutions</Link>
                <Link to="/services/ai-agents">Explore Autonomous AI Agents</Link>
                <Link to="/services/ai-ugc-ads">Explore AI UGC Video Advertising</Link>
                <Link to="/services/branding">Explore Brand Identity &amp; Design Systems</Link>
                <Link to="/agency-partnership">For Agencies — White-Label Production</Link>
                <Link to="/case-studies">Read Architectural Case Studies</Link>
                <Link to="/pricing">Review Engagement Models &amp; Pricing</Link>
              </nav>
            </div>
            {messages.map((message, index) => (
              <div className={`assistant-message ${message.role}`} key={index}>
                <span className="assistant-avatar">
                  {message.role === 'assistant' ? <Bot size={16} /> : 'U'}
                </span>
                <div className="assistant-message-content">
                  <div
                    className="assistant-bubble"
                    dangerouslySetInnerHTML={{
                      __html: formatAiMessage(message.content),
                    }}
                  />
                  <small>
                    {message.createdAt
                      ? new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      : 'Now'}
                  </small>
                </div>
              </div>
            ))}
            {isPending && (
              <div className="assistant-message">
                <span className="assistant-avatar">
                  <Bot size={16} />
                </span>
                <div className="assistant-bubble typing">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            )}
            <div ref={bottom} />
          </div>
        </section>

        <div className="assistant-composer">
          <div className="site-container">
            <div className="assistant-actions">
              {actions.map((action) => (
                <button key={action} disabled={isPending} onClick={() => submit(action)}>
                  <Sparkles size={13} /> {action}
                </button>
              ))}
            </div>
            <div className="assistant-input">
              <textarea
                aria-label="Message KTUX AI"
                rows={1}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    submit();
                  }
                }}
                placeholder="Ask about website development, autonomous AI agents, pricing, or case studies..."
              />
              <button
                aria-label="Send message"
                disabled={!input.trim() || isPending}
                onClick={() => submit()}
              >
                <Send size={18} />
              </button>
            </div>
            <div className="assistant-footer-note">
              <span>
                <MessageCircle size={12} /> Your conversation is private to this session.
              </span>
              <Link to="/book-consultation">
                Book a 30-minute consultation <LinkIcon size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
