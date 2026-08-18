export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: 'VIP Gold' | 'Platinum' | 'Standard';
  lifetimeValue: string;
  npsScore: number;
  totalOrders: number;
  openTickets: number;
  avatar: string;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  channel: 'whatsapp' | 'voice' | 'email' | 'webchat';
  direction: 'inbound' | 'outbound' | 'system';
  content: string;
  sender: string;
  intent?: string;
  sentimentScore: number; // -1.0 to +1.0
  sentimentLabel: 'Frustrated' | 'Neutral' | 'Delighted' | 'Urgent';
  mediaUrl?: string;
  audioDuration?: string;
  aiActionSuggested?: string;
  resolved: boolean;
}

export interface RoutingSimulationStep {
  stepName: string;
  status: 'completed' | 'processing' | 'pending';
  detail: string;
  metrics: string;
  latencyMs: number;
}

export const CURRENT_CUSTOMER: CustomerProfile = {
  id: 'CUST-98421',
  name: 'Sarah Jenkins',
  email: 'sarah.j@example.com',
  phone: '+1 (555) 019-2831',
  tier: 'VIP Gold',
  lifetimeValue: '$4,250',
  npsScore: 9,
  totalOrders: 28,
  openTickets: 1,
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
};

export const MOCK_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'evt-101',
    timestamp: 'Today, 14:10 PM',
    channel: 'whatsapp',
    direction: 'inbound',
    sender: 'Sarah Jenkins (+1 555-019-2831)',
    content: 'My package #ORD-9921 arrived damaged! The screen on the monitor is completely shattered inside the shipping box. Here is a photo of the package.',
    intent: 'DAMAGE_CLAIM.MONITOR',
    sentimentScore: -0.78,
    sentimentLabel: 'Frustrated',
    mediaUrl: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=400',
    resolved: true,
  },
  {
    id: 'evt-102',
    timestamp: 'Today, 14:11 PM',
    channel: 'whatsapp',
    direction: 'outbound',
    sender: 'Darwix AI Bot (Auto)',
    content: 'Hi Sarah! We are so sorry to hear that. I have registered your photo proof for package #ORD-9921 under your VIP Gold account. Our system is verifying immediate replacement options.',
    sentimentScore: 0.85,
    sentimentLabel: 'Delighted',
    resolved: true,
  },
  {
    id: 'evt-103',
    timestamp: 'Today, 15:30 PM',
    channel: 'email',
    direction: 'inbound',
    sender: 'sarah.j@example.com',
    content: 'Subject: Re: Package #ORD-9921 Claim Update\n\nThanks for logging it on WhatsApp. I am traveling on Friday morning. Will I receive a replacement before Friday?',
    intent: 'EXCHANGE_DEADLINE.INQUIRY',
    sentimentScore: -0.45,
    sentimentLabel: 'Urgent',
    resolved: true,
  },
  {
    id: 'evt-104',
    timestamp: 'Today, 18:45 PM',
    channel: 'voice',
    direction: 'inbound',
    sender: 'Voice IVR Call (2m 14s)',
    content: 'Call Transcript: Customer called support line. Expressed concern about Friday travel deadline for replacement monitor. Automated IVR gathered order #ORD-9921 and matched caller ID to Sarah Jenkins.',
    intent: 'VOICE_ESCALATION.TIMELINE',
    sentimentScore: -0.62,
    sentimentLabel: 'Frustrated',
    audioDuration: '2 min 14 sec',
    resolved: true,
  },
  {
    id: 'evt-105',
    timestamp: 'Just Now (Active Session)',
    channel: 'webchat',
    direction: 'inbound',
    sender: 'Sarah Jenkins (Web Chat Session)',
    content: 'Hey, I am on the site now. Can I get an expedited exchange instead of waiting for a refund check?',
    intent: 'EXPRESS_REPLACEMENT_REQUEST',
    sentimentScore: -0.65,
    sentimentLabel: 'Urgent',
    aiActionSuggested: 'Approve Priority Free Expedited Replacement Order (#ORD-9990)',
    resolved: false,
  },
];

export const INITIAL_AI_CO_PILOT_DRAFT = {
  suggestedResponse: `Hi Sarah! 

I completely understand your urgency given your upcoming travel on Friday. As a valued VIP Gold customer, I have already approved a priority zero-cost replacement monitor (#ORD-9990) with Overnight Expedited Shipping. 

It will be delivered to your address by Thursday before 12:00 PM. You don't need to return the damaged unit. Have a great trip!`,
  confidenceScore: 94.2,
  nextBestAction: 'Approve Priority Expedited Replacement & Dispatch Tracking',
  primaryPolicyUsed: 'VIP Gold Instant Replacement Policy (REF-204)',
  guardrailStatus: 'PASSED (0.00% Hallucination / 100% PII Masked)',
};
