export type CurrencySymbol = '$' | '€' | '₹';
export type CurrencyCode = 'USD' | 'EUR' | 'INR';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: CurrencySymbol;
  tariffMultiplier: number;
}

export type BillingCycle = 'monthly' | 'annual';

export interface PricingTier {
  id: string;
  name: string;
  baseRateUSD: number;
  features: string[];
  isPopular: boolean;
  tagline: string;
  ctaText: string;
}

export interface TrendData {
  date: string;
  executions: number;
  costSavedUSD: number;
  tokenUsage: number;
}

export type TrendMetric = 'executions' | 'costSaved' | 'tokenUsage';

export interface CalendarAccount {
  id: string;
  name: string;
  type: 'google' | 'outlook' | 'apple';
  email: string;
  connected: boolean;
}

export interface ScheduledAutomation {
  id: string;
  title: string;
  time: string;
  date: string;
  calendarId: string;
  status: 'pending' | 'completed' | 'failed';
  workflowId: string;
}

export interface NotificationLog {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'info';
  timestamp: string;
}

export interface UserSession {
  email: string | null;
  name: string | null;
  isLoggedIn: boolean;
  avatar: string | null;
}
