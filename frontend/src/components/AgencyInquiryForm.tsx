import { useEffect, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, ArrowRight, CheckCircle2, ChevronDown, Lock, Sparkles, X } from 'lucide-react';
import { useForm, type FieldErrors } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';
import {
  COUNTRY_OPTIONS,
  MONTHLY_VIDEO_OPTIONS,
} from '../data/agencyPartnershipData';
import { client } from '../lib/api/client';

function isValidOptionalUrl(value?: string): boolean {
  if (!value || !value.trim()) return true;
  const normalized = /^https?:\/\//i.test(value.trim()) ? value.trim() : `https://${value.trim()}`;
  try {
    const parsed = new URL(normalized);
    return ['http:', 'https:'].includes(parsed.protocol) && parsed.hostname.includes('.');
  } catch {
    return false;
  }
}

const agencyInquirySchema = z.object({
  agencyName: z.string().trim().min(2, 'Agency name is required (at least 2 characters)').max(160),
  contactName: z.string().trim().min(2, 'Contact person name is required').max(120),
  businessEmail: z.string().trim().email('Please enter a valid business email address').max(254),
  agencyWebsite: z
    .string()
    .trim()
    .max(254)
    .optional()
    .refine(isValidOptionalUrl, 'Please enter a valid website URL (e.g. agency.co.uk)'),
  country: z.enum(COUNTRY_OPTIONS, { message: 'Please select your country' }),
  monthlyRequirements: z.enum(MONTHLY_VIDEO_OPTIONS, {
    message: 'Please select expected monthly video requirements',
  }),
  message: z.string().trim().max(5000, 'Message cannot exceed 5,000 characters').optional(),
  honeypot: z.string().max(0).optional(),
});

type AgencyInquiryValues = z.infer<typeof agencyInquirySchema>;

interface AgencyInquiryFormProps {
  inquiryIntent: 'partnership' | 'pilot';
  focusPulse?: number;
  onClearPilotIntent?: () => void;
}

const inputBaseStyle: React.CSSProperties = {
  width: '100%',
  background: '#14141A',
  border: '2px solid rgba(255, 255, 255, 0.12)',
  borderRadius: 12,
  padding: '11px 14px',
  color: '#FFFFFF',
  fontSize: 16,
  lineHeight: 1.4,
  outline: 'none',
  minHeight: 48,
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
};

const labelStyle: React.CSSProperties = {
  color: '#E4E4E7',
  fontSize: 13,
  fontWeight: 700,
  display: 'block',
  marginBottom: 8,
};

export function AgencyInquiryForm({
  inquiryIntent,
  focusPulse = 0,
  onClearPilotIntent,
}: AgencyInquiryFormProps) {
  const [submittedAgency, setSubmittedAgency] = useState<{ agencyName: string; email: string } | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [highlightPulse, setHighlightPulse] = useState(false);
  const mountedAtRef = useRef<number>(Date.now());
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    setFocus,
    reset,
    formState: { errors },
  } = useForm<AgencyInquiryValues>({
    resolver: zodResolver(agencyInquirySchema),
    defaultValues: {
      agencyName: '',
      contactName: '',
      businessEmail: '',
      agencyWebsite: '',
      country: 'USA',
      monthlyRequirements: '4–8 videos',
      message: '',
      honeypot: '',
    },
  });

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (focusPulse <= 0) return;
    setHighlightPulse(true);
    const pulseTimer = window.setTimeout(() => setHighlightPulse(false), 1200);
    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus({ preventScroll: true });
    }, 450);
    return () => {
      window.clearTimeout(pulseTimer);
      window.clearTimeout(focusTimer);
    };
  }, [focusPulse]);

  const { ref: registerAgencyRef, ...agencyNameRegister } = register('agencyName');

  const mutation = useMutation({
    mutationFn: async (values: AgencyInquiryValues) => {
      const normalizedWebsite = values.agencyWebsite?.trim()
        ? /^https?:\/\//i.test(values.agencyWebsite.trim())
          ? values.agencyWebsite.trim()
          : `https://${values.agencyWebsite.trim()}`
        : undefined;

      const intentLabel = inquiryIntent === 'pilot' ? 'Paid Creative Pilot Quote Request' : 'Agency Partnership Inquiry';
      const formattedMessage = values.message?.trim()
        ? `[${intentLabel}] ${values.message.trim()}`
        : `[${intentLabel}] Country: ${values.country} | Expected monthly volume: ${values.monthlyRequirements}`;

      return client.post('/leads', {
        name: values.contactName.trim(),
        email: values.businessEmail.trim(),
        company: values.agencyName.trim(),
        website: normalizedWebsite,
        country: values.country,
        monthlyVideoVolume: values.monthlyRequirements,
        industry: 'Marketing Agency',
        serviceInterested:
          inquiryIntent === 'pilot'
            ? ['White-Label AI UGC Production', 'Paid Pilot Project']
            : ['White-Label AI UGC Production'],
        budgetRange: values.monthlyRequirements,
        timeline: inquiryIntent === 'pilot' ? 'Paid Pilot Scope' : 'Monthly / Ongoing Partnership',
        message: formattedMessage,
        source: 'agency_partnership',
        honeypot: values.honeypot ?? '',
      });
    },
    onSuccess: (_res, variables) => {
      setServerError(null);
      setSubmittedAgency({
        agencyName: variables.agencyName.trim(),
        email: variables.businessEmail.trim(),
      });
      reset();
      toast.success('Partnership inquiry received. We will review your brief and follow up promptly.');
    },
    onError: (error: unknown) => {
      const err = error as {
        code?: string;
        response?: {
          data?: {
            error?: {
              message?: string;
              fields?: Record<string, string[]>;
            };
          };
        };
      };
      const fields = err?.response?.data?.error?.fields;
      if (fields?.company?.[0]) {
        setError('agencyName', { message: fields.company[0] });
      }
      if (fields?.email?.[0]) {
        setError('businessEmail', { message: fields.email[0] });
      }
      if (fields?.website?.[0]) {
        setError('agencyWebsite', { message: fields.website[0] });
      }

      const fallbackMessage =
        err?.code === 'ECONNABORTED'
          ? 'The server took too long to respond. Please try again in a moment.'
          : err?.response?.data?.error?.message ||
            'Unable to submit your inquiry right now. Please check your details and try again.';

      setServerError(fallbackMessage);
      toast.error(fallbackMessage);
    },
  });

  const onSubmit = (values: AgencyInquiryValues) => {
    setServerError(null);

    if (values.honeypot && values.honeypot.length > 0) {
      setServerError('Unable to verify your submission. Please refresh and try again.');
      return;
    }

    if (Date.now() - mountedAtRef.current < 1200) {
      setServerError('Please review your agency details briefly before submitting.');
      return;
    }

    mutation.mutate(values);
  };

  const onValidationError = (fieldErrors: FieldErrors<AgencyInquiryValues>) => {
    const firstKey = Object.keys(fieldErrors)[0] as keyof AgencyInquiryValues | undefined;
    if (firstKey) {
      setFocus(firstKey);
    }
  };

  if (submittedAgency) {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          background: '#0C0C10',
          border: '1px solid rgba(201, 162, 39, 0.35)',
          borderRadius: 24,
          padding: 'clamp(28px, 5vw, 48px)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: '50%',
            background: 'rgba(34, 197, 94, 0.14)',
            border: '1px solid rgba(34, 197, 94, 0.35)',
            color: '#22C55E',
            display: 'grid',
            placeItems: 'center',
            margin: '0 auto 20px',
          }}
        >
          <CheckCircle2 size={28} />
        </div>
        <span className="eyebrow" style={{ justifyContent: 'center', marginBottom: 12 }}>
          Inquiry Submitted
        </span>
        <h3 style={{ fontSize: 'clamp(22px, 3vw, 28px)', fontWeight: 800, color: '#FFFFFF' }}>
          Thank you, {submittedAgency.agencyName}.
        </h3>
        <p style={{ color: '#A1A1AA', fontSize: 15, lineHeight: 1.7, maxWidth: 500, margin: '12px auto 24px' }}>
          Your agency partnership inquiry has been logged for review. We will follow up directly at{' '}
          <strong style={{ color: '#FFFFFF' }}>{submittedAgency.email}</strong>—never with your end clients.
        </p>
        <button
          type="button"
          className="button-glass-play"
          onClick={() => {
            setSubmittedAgency(null);
            mountedAtRef.current = Date.now();
            window.setTimeout(() => firstInputRef.current?.focus(), 60);
          }}
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit, onValidationError)}
      noValidate
      aria-label="Agency Partnership Inquiry Form"
      style={{
        background: '#0C0C10',
        border: highlightPulse
          ? '1px solid rgba(201, 162, 39, 0.65)'
          : '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: highlightPulse ? '0 0 0 3px rgba(201, 162, 39, 0.14)' : 'none',
        borderRadius: 24,
        padding: 'clamp(20px, 4vw, 40px)',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        position: 'relative',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      {/* Hidden Honeypot Spam Field */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: -9999,
          width: 1,
          height: 1,
          overflow: 'hidden',
          opacity: 0,
          pointerEvents: 'none',
        }}
      >
        <label htmlFor="agency-hp-field">Leave this field blank</label>
        <input
          id="agency-hp-field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('honeypot')}
        />
      </div>

      {/* Form Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <span className="mono" style={{ fontSize: 11, color: '#C9A227', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Confidential B2B Intake
          </span>
          <h3 style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF', marginTop: 4 }}>
            Agency Partnership Brief
          </h3>
        </div>

        {inquiryIntent === 'pilot' && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(201, 162, 39, 0.12)',
              border: '1px solid rgba(201, 162, 39, 0.35)',
              color: '#F5D67B',
              borderRadius: 999,
              padding: '6px 12px',
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            <Sparkles size={13} />
            <span>Paid Pilot Quote Request</span>
            {onClearPilotIntent && (
              <button
                type="button"
                onClick={onClearPilotIntent}
                aria-label="Clear pilot selection"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#F5D67B',
                  padding: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={13} />
              </button>
            )}
          </div>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 10,
            padding: '12px 14px',
            borderRadius: 12,
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.35)',
            color: '#FCA5A5',
            fontSize: 13,
            lineHeight: 1.5,
          }}
        >
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{serverError}</span>
        </div>
      )}

      {/* Row 1: Agency Name & Contact Person Name */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 16 }}>
        <div>
          <label htmlFor="agency-name" style={labelStyle}>
            Agency Name <span style={{ color: '#C9A227' }}>*</span>
          </label>
          <input
            id="agency-name"
            type="text"
            autoComplete="organization"
            autoCapitalize="words"
            placeholder="e.g. Northstar Performance Media"
            aria-required="true"
            aria-invalid={Boolean(errors.agencyName)}
            aria-describedby={errors.agencyName ? 'agency-name-error' : undefined}
            style={{
              ...inputBaseStyle,
              borderColor: errors.agencyName ? '#EF4444' : 'rgba(255, 255, 255, 0.12)',
            }}
            {...agencyNameRegister}
            ref={(el) => {
              registerAgencyRef(el);
              firstInputRef.current = el;
            }}
          />
          {errors.agencyName && (
            <small id="agency-name-error" role="alert" style={{ color: '#EF4444', fontSize: 12, marginTop: 6, display: 'block' }}>
              {errors.agencyName.message}
            </small>
          )}
        </div>

        <div>
          <label htmlFor="contact-person-name" style={labelStyle}>
            Contact Person Name <span style={{ color: '#C9A227' }}>*</span>
          </label>
          <input
            id="contact-person-name"
            type="text"
            autoComplete="name"
            autoCapitalize="words"
            placeholder="e.g. Sarah Jenkins"
            aria-required="true"
            aria-invalid={Boolean(errors.contactName)}
            aria-describedby={errors.contactName ? 'contact-person-error' : undefined}
            style={{
              ...inputBaseStyle,
              borderColor: errors.contactName ? '#EF4444' : 'rgba(255, 255, 255, 0.12)',
            }}
            {...register('contactName')}
          />
          {errors.contactName && (
            <small id="contact-person-error" role="alert" style={{ color: '#EF4444', fontSize: 12, marginTop: 6, display: 'block' }}>
              {errors.contactName.message}
            </small>
          )}
        </div>
      </div>

      {/* Row 2: Business Email & Agency Website */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 16 }}>
        <div>
          <label htmlFor="business-email" style={labelStyle}>
            Business Email <span style={{ color: '#C9A227' }}>*</span>
          </label>
          <input
            id="business-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="sarah@youragency.co.uk"
            aria-required="true"
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={errors.businessEmail ? 'business-email-error' : undefined}
            style={{
              ...inputBaseStyle,
              borderColor: errors.businessEmail ? '#EF4444' : 'rgba(255, 255, 255, 0.12)',
            }}
            {...register('businessEmail')}
          />
          {errors.businessEmail && (
            <small id="business-email-error" role="alert" style={{ color: '#EF4444', fontSize: 12, marginTop: 6, display: 'block' }}>
              {errors.businessEmail.message}
            </small>
          )}
        </div>

        <div>
          <label htmlFor="agency-website" style={labelStyle}>
            Agency Website
          </label>
          <input
            id="agency-website"
            type="url"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="https://youragency.com"
            aria-invalid={Boolean(errors.agencyWebsite)}
            aria-describedby={errors.agencyWebsite ? 'agency-website-error' : undefined}
            style={{
              ...inputBaseStyle,
              borderColor: errors.agencyWebsite ? '#EF4444' : 'rgba(255, 255, 255, 0.12)',
            }}
            {...register('agencyWebsite')}
          />
          {errors.agencyWebsite && (
            <small id="agency-website-error" role="alert" style={{ color: '#EF4444', fontSize: 12, marginTop: 6, display: 'block' }}>
              {errors.agencyWebsite.message}
            </small>
          )}
        </div>
      </div>

      {/* Row 3: Country & Expected Monthly Video Requirements */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 16 }}>
        <div>
          <label htmlFor="agency-country" style={labelStyle}>
            Country
          </label>
          <div style={{ position: 'relative' }}>
            <select
              id="agency-country"
              className="agency-form-select"
              aria-invalid={Boolean(errors.country)}
              style={{
                ...inputBaseStyle,
                cursor: 'pointer',
              }}
              {...register('country')}
            >
              {COUNTRY_OPTIONS.map((option) => (
                <option key={option} value={option} style={{ background: '#0C0C10', color: '#FFFFFF' }}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: 14,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#A1A1AA',
                pointerEvents: 'none',
              }}
            />
          </div>
          {errors.country && (
            <small role="alert" style={{ color: '#EF4444', fontSize: 12, marginTop: 6, display: 'block' }}>
              {errors.country.message}
            </small>
          )}
        </div>

        <div>
          <label htmlFor="monthly-video-requirements" style={labelStyle}>
            Expected Monthly Video Requirements
          </label>
          <div style={{ position: 'relative' }}>
            <select
              id="monthly-video-requirements"
              className="agency-form-select"
              aria-invalid={Boolean(errors.monthlyRequirements)}
              style={{
                ...inputBaseStyle,
                cursor: 'pointer',
              }}
              {...register('monthlyRequirements')}
            >
              {MONTHLY_VIDEO_OPTIONS.map((option) => (
                <option key={option} value={option} style={{ background: '#0C0C10', color: '#FFFFFF' }}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: 14,
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#A1A1AA',
                pointerEvents: 'none',
              }}
            />
          </div>
          {errors.monthlyRequirements && (
            <small role="alert" style={{ color: '#EF4444', fontSize: 12, marginTop: 6, display: 'block' }}>
              {errors.monthlyRequirements.message}
            </small>
          )}
        </div>
      </div>

      {/* Row 4: Project Details / Message */}
      <div>
        <label htmlFor="agency-project-details" style={labelStyle}>
          Project Details / Message
        </label>
        <textarea
          id="agency-project-details"
          rows={4}
          placeholder="Tell us about your client categories, whether you are exploring a paid pilot or monthly batch workflow, or if you need an NDA before sharing briefs..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'agency-message-error' : undefined}
          style={{
            ...inputBaseStyle,
            resize: 'vertical',
            minHeight: 116,
            borderColor: errors.message ? '#EF4444' : 'rgba(255, 255, 255, 0.12)',
          }}
          {...register('message')}
        />
        {errors.message && (
          <small id="agency-message-error" role="alert" style={{ color: '#EF4444', fontSize: 12, marginTop: 6, display: 'block' }}>
            {errors.message.message}
          </small>
        )}
      </div>

      {/* Confidentiality Note & Submit */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="button-white"
          style={{ width: '100%', minHeight: 50, justifyContent: 'center', fontSize: 14 }}
        >
          {mutation.isPending ? (
            'Submitting Partnership Inquiry...'
          ) : (
            <>
              {inquiryIntent === 'pilot' ? 'Request Paid Pilot Quote' : 'Submit Partnership Inquiry'} <ArrowRight size={15} />
            </>
          )}
        </button>

        <p
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            color: '#8E8E93',
            fontSize: 12,
            lineHeight: 1.5,
            textAlign: 'center',
          }}
        >
          <Lock size={13} style={{ color: '#C9A227', flexShrink: 0 }} />
          <span>Confidential agency intake. We never contact your end clients without prior permission.</span>
        </p>
      </div>
    </form>
  );
}
