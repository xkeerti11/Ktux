export interface ConceptDemo {
  id: string;
  demoNumber: string;
  category: string;
  title: string;
  youtubeUrl: string;
  youtubeId: string;
  embedUrl: string;
  thumbnailUrl: string;
  aspectLabel: string;
  summary: string;
}

export interface ProductionService {
  number: string;
  title: string;
  description: string;
  specLabel: string;
  deliverables: string[];
}

export interface PartnerCategory {
  title: string;
  focusTag: string;
  description: string;
  workflowFit: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  owner: 'Agency' | 'KTUX';
  detail: string;
}

export interface PartnershipModel {
  tag: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface AgencyFaqItem {
  question: string;
  answer: string;
}

export const CONCEPT_DEMOS: readonly ConceptDemo[] = [
  {
    id: 'demo-skincare',
    demoNumber: 'DEMO 01',
    category: 'Skincare',
    title: 'AI UGC Skincare Advertisement',
    youtubeUrl: 'https://youtube.com/shorts/Q2t1F9_6Mks?feature=share',
    youtubeId: 'Q2t1F9_6Mks',
    embedUrl: 'https://www.youtube.com/embed/Q2t1F9_6Mks?controls=1&rel=0&playsinline=1',
    thumbnailUrl: 'https://img.youtube.com/vi/Q2t1F9_6Mks/hqdefault.jpg',
    aspectLabel: '9:16 Vertical',
    summary: 'Conversational presenter framing, texture close-ups, and clean editorial pacing for D2C skincare concepts.',
  },
  {
    id: 'demo-jewellery',
    demoNumber: 'DEMO 02',
    category: 'Jewellery',
    title: 'AI Jewellery Product Advertisement',
    youtubeUrl: 'https://youtube.com/shorts/g3Apo0GOGyY?feature=share',
    youtubeId: 'g3Apo0GOGyY',
    embedUrl: 'https://www.youtube.com/embed/g3Apo0GOGyY?controls=1&rel=0&playsinline=1',
    thumbnailUrl: 'https://img.youtube.com/vi/g3Apo0GOGyY/hqdefault.jpg',
    aspectLabel: '9:16 Vertical',
    summary: 'High-contrast specular product framing and luxury storytelling built for fashion-forward jewellery brands.',
  },
  {
    id: 'demo-mens-fashion',
    demoNumber: 'DEMO 03',
    category: "Men's Fashion",
    title: "AI Men's Fashion Advertisement",
    youtubeUrl: 'https://youtube.com/shorts/5tZZ-aXtTdc?feature=share',
    youtubeId: '5tZZ-aXtTdc',
    embedUrl: 'https://www.youtube.com/embed/5tZZ-aXtTdc?controls=1&rel=0&playsinline=1',
    thumbnailUrl: 'https://img.youtube.com/vi/5tZZ-aXtTdc/hqdefault.jpg',
    aspectLabel: '9:16 Vertical',
    summary: 'Lookbook-inspired motion framing and apparel styling sequences tailored for modern menswear labels.',
  },
] as const;

export const PRODUCTION_SERVICES: readonly ProductionService[] = [
  {
    number: '01',
    title: 'AI UGC-Style Ads',
    description: 'Realistic AI-generated presenters and product-focused short-form video advertisements.',
    specLabel: 'Presenter-Led Short Form',
    deliverables: ['Natural conversational pacing', 'Brand-matched wardrobe & setting', 'Clean 9:16 social framing'],
  },
  {
    number: '02',
    title: 'AI Product Demonstrations',
    description: 'Product features, product usage concepts and product-focused storytelling.',
    specLabel: 'Feature & Usage Visuals',
    deliverables: ['Close-up detail callouts', 'Step-by-step usage sequences', 'Visual benefit framing'],
  },
  {
    number: '03',
    title: 'AI Product Commercials',
    description: 'Cinematic AI-generated promotional video advertisements.',
    specLabel: 'Editorial Brand Motion',
    deliverables: ['Studio lighting aesthetics', 'Luxury product atmosphere', 'Sound-designed narrative cuts'],
  },
  {
    number: '04',
    title: 'Ad Scripts & Hooks',
    description: 'Creative concepts, advertising hooks, short-form scripts and CTAs.',
    specLabel: 'Structured Concepting',
    deliverables: ['Angle & brief breakdown', 'Scroll-opening hook options', 'Clear CTA structure'],
  },
  {
    number: '05',
    title: 'Creative Variations',
    description: 'Alternative hooks, opening scenes, presenters and approved video versions.',
    specLabel: 'Modular Asset Sets',
    deliverables: ['Alternative first-3-second hooks', 'Swapped presenter styles', 'Exported clean & captioned cuts'],
  },
] as const;

export const PARTNER_CATEGORIES: readonly PartnerCategory[] = [
  {
    title: 'Performance Marketing Agencies',
    focusTag: 'Paid Social & Acquisition',
    description:
      'Add dedicated short-form video production capacity behind your media buyers so creative output keeps pace with campaign schedules.',
    workflowFit: 'You own ad buying, attribution, and client strategy; KTUX delivers ready-to-launch creative assets.',
  },
  {
    title: 'E-commerce Growth Agencies',
    focusTag: 'D2C & Retail Brands',
    description:
      'Produce SKU-specific demonstrations, presenter concepts, and seasonal product angles without coordinating external creator logistics.',
    workflowFit: 'Ideal for skincare, jewellery, apparel, supplements, and consumer product retainers.',
  },
  {
    title: 'Creative Agencies',
    focusTag: 'Concept & Production',
    description:
      'Extend your art direction and copywriting teams with AI-assisted video production when client calendars demand extra studio output.',
    workflowFit: 'Follows your brand decks, tone guidelines, and approval gates under full white-label confidentiality.',
  },
  {
    title: 'Social Media Agencies',
    focusTag: 'Vertical Video Systems',
    description:
      'Turn monthly content calendars and product briefs into structured vertical video batches ready for Reels, TikTok, and Shorts.',
    workflowFit: 'Consistent visual polish delivered directly to your account team with zero KTUX branding.',
  },
] as const;

export const WHY_KTUX_POINTS: readonly { title: string; detail: string }[] = [
  {
    title: 'White-label production',
    detail: 'All deliverables are prepared without KTUX watermarks or branding so your agency presents them seamlessly as part of your service.',
  },
  {
    title: 'Flexible project-based collaboration',
    detail: 'Start with a single creative pilot or engage per campaign without rigid long-term headcount commitments.',
  },
  {
    title: 'Additional video creative production capacity',
    detail: 'Take on new client briefs and seasonal launches even when your in-house editors and producers are at capacity.',
  },
  {
    title: 'AI presenter advertisements',
    detail: 'Produce synthetic presenter-led video concepts aligned to your client demographics, tone, and script direction.',
  },
  {
    title: 'Product demonstrations',
    detail: 'Showcase texture, silhouette, packaging, and product usage concepts cleanly across vertical formats.',
  },
  {
    title: 'Creative variations',
    detail: 'Receive alternative opening hooks, scenes, and approved edits structured for structured creative testing.',
  },
  {
    title: 'Confidential agency collaboration',
    detail: 'Discreet communication exclusively with your agency stakeholders, backed by NDA options upon request.',
  },
] as const;

export const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    step: '01',
    title: 'Agency submits product and creative brief.',
    owner: 'Agency',
    detail: 'Share product links, brand guidelines, target audience notes, and campaign goals.',
  },
  {
    step: '02',
    title: 'KTUX develops scripts, hooks and concepts.',
    owner: 'KTUX',
    detail: 'We structure visual concepts, opening hook options, and short-form scripts aligned to your brief.',
  },
  {
    step: '03',
    title: 'Agency reviews and approves creative direction.',
    owner: 'Agency',
    detail: 'Your team reviews the concept, script, and visual direction before production begins.',
  },
  {
    step: '04',
    title: 'KTUX produces the video advertisements.',
    owner: 'KTUX',
    detail: 'Our studio generates the scenes, AI presenter/product shots, captions, and sound design.',
  },
  {
    step: '05',
    title: 'Agency reviews the agreed deliverables.',
    owner: 'Agency',
    detail: 'Your team checks the draft cuts and consolidates any adjustments within the agreed scope.',
  },
  {
    step: '06',
    title: 'KTUX delivers the approved final files.',
    owner: 'KTUX',
    detail: 'Receive clean, white-label final exports ready for your agency to deploy or hand off.',
  },
] as const;

export const AGENCY_RESPONSIBILITIES: readonly string[] = [
  'Client communication and account ownership',
  'Campaign strategy and audience positioning',
  'Media buying and advertising management',
  'Client-side creative approvals and feedback',
] as const;

export const KTUX_RESPONSIBILITIES: readonly string[] = [
  'Creative concepts, scripts, and opening hooks',
  'AI video, presenter, and product demonstration production',
  'Agreed revision rounds within project scope',
  'Clean, white-label final file delivery',
] as const;

export const PILOT_DELIVERABLES: readonly string[] = [
  'One product / SKU',
  'One master AI UGC-style video',
  '10–15 seconds',
  'Two alternative opening hooks',
  'One consolidated revision round',
  '9:16 vertical export',
  'White-label delivery',
] as const;

export const PARTNERSHIP_MODELS: readonly PartnershipModel[] = [
  {
    tag: 'Model 01',
    title: 'Project-Based Production',
    summary: 'Scoped per brand campaign, product launch, or seasonal creative sprint with clear deliverables agreed upfront.',
    highlights: [
      'Defined deliverable count and aspect ratios',
      'Agreed revision rounds before kickoff',
      'Ideal for initial client pilots or launch waves',
    ],
  },
  {
    tag: 'Model 02',
    title: 'Monthly Creative Batches',
    summary: 'Predictable monthly creative packs built around your agency retainer cadence across one or multiple client accounts.',
    highlights: [
      'Structured monthly production cycles',
      'Consistent brand style across batches',
      'Pre-agreed volume, turnaround, and pricing',
    ],
  },
  {
    tag: 'Model 03',
    title: 'Ongoing Production Partnership',
    summary: 'Dedicated white-label creative production workflow tailored for agencies scaling active US and UK brand rosters.',
    highlights: [
      'Priority production scheduling',
      'Multi-brand workflow organization',
      'Agreed usage rights, revisions, and commercial terms',
    ],
  },
] as const;

export const AGENCY_FAQS: readonly AgencyFaqItem[] = [
  {
    question: 'Do you provide white-label AI UGC production?',
    answer:
      'Yes. KTUX operates behind the scenes as a white-label production partner. All scripts, video deliverables, and final exports are delivered clean without KTUX branding so your agency can present and manage them under your own client relationship.',
  },
  {
    question: 'Who owns the client relationship?',
    answer:
      'Your agency always retains 100% ownership of the client relationship, marketing strategy, and campaign management. KTUX works exclusively with your agency team and does not contact agency clients directly without prior permission.',
  },
  {
    question: 'Can we work on a monthly basis?',
    answer:
      'Yes. After starting with a paid pilot or project-based engagement, agencies can move into Monthly Creative Batches or an Ongoing Production Partnership. Video volume, turnaround, revisions, usage rights, and pricing are agreed in advance.',
  },
  {
    question: 'Which industries do you support?',
    answer:
      'We focus on consumer and e-commerce categories commonly managed by US and UK agencies—including skincare, beauty, jewellery, fashion and apparel, wellness, home goods, and consumer accessories. Share your client category in the brief and we will confirm creative feasibility upfront.',
  },
  {
    question: 'Can you create multiple advertisement versions?',
    answer:
      'Yes. We regularly structure deliverables around modular creative variations—such as alternative 3-second opening hooks, different opening scenes, presenter variations, or adjusted CTA endings—based on your approved project scope.',
  },
  {
    question: 'Do you require physical product samples?',
    answer:
      'In most cases, no. We can work from high-resolution product photography, packshots, brand guidelines, and existing visual assets. If a specific physical product or custom packaging detail requires a studio reference, we will discuss options during brief review.',
  },
  {
    question: 'Can you sign an NDA?',
    answer:
      'Yes. Mutual confidentiality and NDA arrangements can be discussed and put in place before sharing client briefs, brand assets, or campaign details.',
  },
  {
    question: 'Are AI presenters real customers?',
    answer:
      'No. AI presenters are synthetic creative representations produced for advertising concepts and visual storytelling. KTUX does not fabricate genuine customer experiences, fake reviews, or real-person endorsements—agencies remain responsible for compliance and ad disclosures in their target markets.',
  },
] as const;

export const COUNTRY_OPTIONS = ['USA', 'UK', 'Other'] as const;

export const MONTHLY_VIDEO_OPTIONS = [
  '1–3 videos',
  '4–8 videos',
  '9–15 videos',
  '15+ videos',
  'Not sure yet',
] as const;
