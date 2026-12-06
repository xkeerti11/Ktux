import { z } from 'zod';
import { paginationSchema as basePaginationSchema } from '../utils/pagination-base';

const strongPassword = z.string().min(12).max(200).superRefine((password, context) => {
  const rules = [
    [/[A-Z]/, 'Password must contain an uppercase letter'],
    [/[a-z]/, 'Password must contain a lowercase letter'],
    [/\d/, 'Password must contain a number'],
    [/[^A-Za-z0-9]/, 'Password must contain a special character']
  ] as const;
  for (const [rule, message] of rules) {
    if (!rule.test(password)) context.addIssue({ code: 'custom', message });
  }
});

export const passwordSchema = strongPassword;

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254).transform((email) => email.toLowerCase()),
  password: strongPassword
}).strict();

export const loginSchema = z.object({
  email: z.string().trim().email().max(254).transform((email) => email.toLowerCase()),
  password: z.string().min(1).max(200)
}).strict();

const optionalTrimmed = (max: number) =>
  z.preprocess(
    (value) => (typeof value === 'string' && value.trim() === '' ? undefined : value),
    z.string().trim().max(max).optional()
  );

const optionalWebsite = z.preprocess((value) => {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}, z.string().max(254).refine((url) => {
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol) && parsed.hostname.includes('.');
  } catch {
    return false;
  }
}, 'Please enter a valid website URL').optional());

const leadFields = {
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254).transform((email) => email.toLowerCase()),
  phone: optionalTrimmed(40),
  company: optionalTrimmed(160),
  website: optionalWebsite,
  country: optionalTrimmed(80),
  monthlyVideoVolume: optionalTrimmed(80),
  industry: optionalTrimmed(100),
  serviceInterested: z.array(z.string().trim().min(1).max(80)).max(20).default([]),
  budgetRange: optionalTrimmed(100),
  timeline: optionalTrimmed(100),
  message: optionalTrimmed(5000),
  source: z.string().trim().max(100).default('website'),
  utm: z.record(z.string(), z.string().max(200)).optional(),
  honeypot: z.string().max(0, 'Invalid submission').optional()
};

export const createLeadSchema = z.object(leadFields).superRefine((data, ctx) => {
  if (data.source === 'agency_partnership' && (!data.company || data.company.trim().length < 2)) {
    ctx.addIssue({
      code: 'custom',
      path: ['company'],
      message: 'Agency name is required'
    });
  }
});

export const paginationSchema = basePaginationSchema;

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateLeadInput = z.infer<typeof createLeadSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
