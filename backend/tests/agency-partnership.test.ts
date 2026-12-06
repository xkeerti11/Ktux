import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Types } from 'mongoose';
import { createApp } from '../src/app';
import { Lead } from '../src/models/Lead';
import { User } from '../src/models/User';
import * as activityService from '../src/services/activity.service';
import * as outboxService from '../src/services/outbox.service';
import * as emailService from '../src/services/email.service';

const app = createApp();

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Agency Partnership Lead Ingestion', () => {
  it('validates, scores, strips honeypot, and forwards structured agency lead fields', async () => {
    const adminId = new Types.ObjectId();
    const leadId = new Types.ObjectId();

    vi.spyOn(User, 'findOne').mockReturnValue({
      select: vi.fn().mockResolvedValue({ _id: adminId })
    } as never);

    const leadCreateSpy = vi.spyOn(Lead, 'create').mockImplementation(async (doc: Record<string, unknown>) => ({
      ...doc,
      _id: leadId,
      id: leadId.toString()
    }) as never);

    const activitySpy = vi.spyOn(activityService, 'recordActivity').mockResolvedValue(undefined);
    const outboxSpy = vi.spyOn(outboxService, 'enqueueIntegrationEvent').mockResolvedValue(undefined);
    const emailSpy = vi.spyOn(emailService, 'sendLeadNotification').mockResolvedValue(undefined);

    const res = await request(app)
      .post('/api/v1/leads')
      .send({
        name: 'Sarah Jenkins',
        email: 'Sarah@NorthstarPerformance.co.uk',
        company: 'Northstar Performance Ltd',
        website: 'northstarperformance.co.uk',
        country: 'UK',
        monthlyVideoVolume: '4–8 videos',
        industry: 'Marketing Agency',
        serviceInterested: ['White-Label AI UGC Production'],
        message: 'Interested in a white-label skincare creative pilot for one of our D2C clients.',
        source: 'agency_partnership',
        honeypot: ''
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.company).toBe('Northstar Performance Ltd');
    expect(res.body.data.email).toBe('sarah@northstarperformance.co.uk');
    expect(res.body.data.website).toBe('https://northstarperformance.co.uk');
    expect(res.body.data.country).toBe('UK');
    expect(res.body.data.monthlyVideoVolume).toBe('4–8 videos');
    expect(res.body.data.source).toBe('agency_partnership');

    const persistedArg = leadCreateSpy.mock.calls[0]?.[0] as Record<string, unknown>;
    expect(persistedArg).toBeDefined();
    expect(Number(persistedArg.score)).toBeGreaterThan(0);
    expect(persistedArg).not.toHaveProperty('honeypot');
    expect(activitySpy).toHaveBeenCalledTimes(1);
    expect(outboxSpy).toHaveBeenCalledWith('lead.created', { leadId: leadId.toString() }, `lead.created:${leadId.toString()}`);
    expect(emailSpy).toHaveBeenCalledTimes(1);
  });

  it('requires company (Agency Name) when source is agency_partnership', async () => {
    const res = await request(app)
      .post('/api/v1/leads')
      .send({
        name: 'Alex Morgan',
        email: 'alex@growthagency.us',
        country: 'USA',
        source: 'agency_partnership'
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.fields.company).toBeDefined();
  });

  it('rejects invalid website URLs', async () => {
    const res = await request(app)
      .post('/api/v1/leads')
      .send({
        name: 'Alex Morgan',
        email: 'alex@growthagency.us',
        company: 'Growth Agency US',
        website: 'not-a-valid-domain',
        source: 'agency_partnership'
      });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.fields.website).toBeDefined();
  });

  it('rejects spam submissions when honeypot is populated', async () => {
    const res = await request(app)
      .post('/api/v1/leads')
      .send({
        name: 'Bot User',
        email: 'bot@spam.example',
        company: 'Spam Co',
        source: 'agency_partnership',
        honeypot: 'http://spam-link.example'
      });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.fields.honeypot).toBeDefined();
  });
});
