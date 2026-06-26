import { PricingTier, CurrencyConfig, TrendData, CalendarAccount, ScheduledAutomation, NotificationLog } from './types';

export const CURRENCY_CONFIGS: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', tariffMultiplier: 1.0 },
  { code: 'EUR', symbol: '€', tariffMultiplier: 0.92 },
  { code: 'INR', symbol: '₹', tariffMultiplier: 82.5 }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter Node',
    baseRateUSD: 29,
    tagline: 'Ideal for small startups and indies automating their initial workflows.',
    ctaText: 'Deploy Starter Node',
    isPopular: false,
    features: [
      'Up to 10,000 runs/month',
      '3 Active AI agents',
      '5-minute workflow polling intervals',
      'Standard pre-built integrations',
      'Community discord support',
      'Simulated push status alert logs',
      'Self-serve CSV reporting'
    ]
  },
  {
    id: 'professional',
    name: 'Production Engine',
    baseRateUSD: 79,
    tagline: 'Our most popular plan. Advanced AI reasoning for growing operations.',
    ctaText: 'Boot Production Engine',
    isPopular: true,
    features: [
      'Up to 100,000 runs/month',
      '15 Active AI agents',
      'Real-time immediate trigger hooks',
      'Advanced conditional branching logic',
      'Priority slack & calendar support',
      'API trend analysis dashboard',
      'Cross-platform device sync',
      'Custom webhook end-points'
    ]
  },
  {
    id: 'enterprise',
    name: 'Hyper-Scale Cluster',
    baseRateUSD: 249,
    tagline: 'Custom limits, full redundancy, and direct enterprise orchestration.',
    ctaText: 'Provision Cluster',
    isPopular: false,
    features: [
      'Unlimited workflow runs',
      'Custom dedicated agent cluster',
      '0.05-sec millisecond execution SLA',
      'Fine-tuned model integrations',
      'Direct dedicated account engineer',
      'Advanced compliance logs & audit trails',
      'Multi-region high availability',
      'Unlimited calendar & push API keys'
    ]
  }
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Jenkins',
    role: 'VP of Engineering, CloudCore',
    quote: 'Nexus transformed our manual lead-scoring completely. What used to take 14 hours of developer time now fires instantly through autonomous workflows.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120'
  },
  {
    name: 'Arjun Mehta',
    role: 'Founder, QuickFlow Labs',
    quote: 'The regional pricing options and dynamic dashboard made onboarding effortless. We save upwards of $4,500 every month on token consumption.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
  },
  {
    name: 'Helena Vance',
    role: 'Head of Operations, SynthIQ',
    quote: 'The real-time latency monitoring has proven itself during extreme spikes. Highly resilient. Our customers never saw a single delayed web-hook.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120'
  }
];

export const WORKFLOWS = [
  { id: 'wf_1', name: 'Smart Lead Enricher & CRM Auto-Sync', description: 'Enriches lead profiles with public intelligence and updates HubSpot.' },
  { id: 'wf_2', name: 'Auto-Support Classifier & Mailbox Router', description: 'Understands customer sentiment, draft response, and forwards.' },
  { id: 'wf_3', name: 'Real-time Security Logs Multi-Audit', description: 'Scans infrastructure logs for anomalies and reports to SIEM.' },
  { id: 'wf_4', name: 'Multi-Platform Social Publisher', description: 'Generates promotional copy, sizes media assets, and publishes.' }
];

export const INITIAL_CALENDARS: CalendarAccount[] = [
  { id: 'cal_g', name: 'Google Workspace Calendar', type: 'google', email: 'kartikks1205@gmail.com', connected: true },
  { id: 'cal_o', name: 'Microsoft Outlook Exchange', type: 'outlook', email: 'v-kartik.mehta@outlook.com', connected: false },
  { id: 'cal_a', name: 'Apple iCloud Calendar', type: 'apple', email: 'kartik_icloud@icloud.com', connected: false }
];

export const INITIAL_SCHEDULED_RUNS: ScheduledAutomation[] = [
  { id: 'run_1', title: 'Smart Lead Enricher', date: '2026-06-27', time: '09:00', calendarId: 'cal_g', status: 'pending', workflowId: 'wf_1' },
  { id: 'run_2', title: 'Auto-Support Classifier', date: '2026-06-27', time: '13:30', calendarId: 'cal_g', status: 'pending', workflowId: 'wf_2' }
];

export const INITIAL_NOTIFICATIONS: NotificationLog[] = [
  { id: 'nt_1', title: 'System Sync Completed', message: 'Auth session synchronized safely with 3 remote nodes (iOS, Android, Linux).', type: 'success', timestamp: '2 mins ago' },
  { id: 'nt_2', title: 'Trigger Fired', message: 'HubSpot Webhook Enrichment run finished successfully. Saving $4.20 in manual APIs.', type: 'info', timestamp: '15 mins ago' },
  { id: 'nt_3', title: 'High API Ingress Spike', message: 'Traffic peaked at 480 req/sec. Automated load auto-balanced perfectly.', type: 'warning', timestamp: '1 hour ago' }
];

// 90 days of detailed historical metric records for precise charts
export const HISTORICAL_METRICS_DATA: TrendData[] = Array.from({ length: 90 }, (_, index) => {
  const dateObj = new Date();
  dateObj.setDate(dateObj.getDate() - (89 - index));
  const dateString = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  
  // Base values with gradual upward growth and weekly cyclic variance
  const dayOfWeek = dateObj.getDay();
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  const cycleFactor = isWeekend ? 0.6 : 1.1; // lower runs on weekend
  
  const growthMultiplier = 1 + (index / 120); // Steady 75% business growth over 90 days
  const noise = 1 + (Math.sin(index / 3) * 0.15) + (Math.random() * 0.08); // dynamic variance

  const executions = Math.floor(1200 * growthMultiplier * cycleFactor * noise);
  const costSavedUSD = parseFloat((executions * 0.12 * noise).toFixed(2));
  const tokenUsage = Math.floor(executions * 1.6 * noise * 1000);

  return {
    date: dateString,
    executions,
    costSavedUSD,
    tokenUsage
  };
});
