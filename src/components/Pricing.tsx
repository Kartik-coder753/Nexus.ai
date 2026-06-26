import { useState } from 'react';
import { PRICING_TIERS, CURRENCY_CONFIGS } from '../data';
import { CurrencyCode, BillingCycle } from '../types';
import { Check, Info, Sparkles, HelpCircle, RefreshCw } from 'lucide-react';

interface PricingProps {
  onOpenAuth: () => void;
  userSession: { isLoggedIn: boolean };
  deployedNodes: { [key: string]: 'inactive' | 'deploying' | 'active' };
  onDeployNode: (tierId: string, action?: 'deploy' | 'dismount') => void;
  onTriggerToast: (title: string, message: string, type: 'success' | 'warning' | 'info') => void;
}

export default function Pricing({ 
  onOpenAuth, 
  userSession, 
  deployedNodes = {}, 
  onDeployNode,
  onTriggerToast
}: PricingProps) {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');

  const activeCurrencyConfig = CURRENCY_CONFIGS.find((c) => c.code === currency) || CURRENCY_CONFIGS[0];
  const { symbol, tariffMultiplier } = activeCurrencyConfig;

  // Calculates price using multi-dimensional rules
  const calculatePrice = (baseUSD: number) => {
    const monthlyTariffValue = baseUSD * tariffMultiplier;
    
    if (billingCycle === 'monthly') {
      return {
        amount: Math.round(monthlyTariffValue),
        periodText: '/ month',
        subtext: 'Billed monthly',
        savings: 0,
        yearlyTotal: Math.round(monthlyTariffValue * 12)
      };
    } else {
      // Annual discount: Flat 20% discount multiplier (0.8)
      const discountedMonthly = monthlyTariffValue * 0.8;
      const yearlyTotal = discountedMonthly * 12;
      const totalSavings = (monthlyTariffValue * 12) - yearlyTotal;
      
      return {
        amount: Math.round(discountedMonthly),
        periodText: '/ month',
        subtext: 'Billed annually',
        savings: Math.round(totalSavings),
        yearlyTotal: Math.round(yearlyTotal)
      };
    }
  };

  return (
    <section className="bg-neutral-50 py-20 dark:bg-neutral-950 sm:py-32" id="pricing">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700 dark:bg-violet-950/40 dark:text-violet-400">
            <Sparkles size={12} />
            <span>Matrix-Driven Regional Tariffs</span>
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Flexible Scale Nodes, Structured for Growth
          </h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400">
            Dynamically computed regional variables factor in base tier rates, a flat 20% annual billing discount multiplier, and local tariff modifiers instantly.
          </p>
        </div>

        {/* CONTROLS BAR: Currency Switcher & Billing Cycle Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl max-w-2xl mx-auto shadow-sm">
          {/* Currency Switcher */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 flex items-center gap-1">
              Currency Region
              <HelpCircle size={10} title="Tariffs optimized per active billing node location" />
            </span>
            <div className="inline-flex rounded-lg bg-neutral-100 p-0.5 dark:bg-neutral-950 border border-neutral-200/50 dark:border-neutral-800" id="currency-switcher">
              {CURRENCY_CONFIGS.map((c) => (
                <button
                  key={c.code}
                  id={`btn-currency-${c.code}`}
                  onClick={() => setCurrency(c.code)}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    currency === c.code
                      ? 'bg-white text-violet-600 shadow-sm dark:bg-neutral-900 dark:text-violet-400'
                      : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                  }`}
                >
                  {c.code} ({c.symbol})
                </button>
              ))}
            </div>
          </div>

          <div className="hidden sm:block h-8 w-px bg-neutral-200 dark:bg-neutral-800"></div>

          {/* Billing Cycle Switcher */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              Billing Term
            </span>
            <div className="inline-flex items-center gap-2">
              <div className="inline-flex rounded-lg bg-neutral-100 p-0.5 dark:bg-neutral-950 border border-neutral-200/50 dark:border-neutral-800" id="billing-cycle-switcher">
                <button
                  id="btn-billing-monthly"
                  onClick={() => setBillingCycle('monthly')}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    billingCycle === 'monthly'
                      ? 'bg-white text-violet-600 shadow-sm dark:bg-neutral-900 dark:text-violet-400'
                      : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                  }`}
                >
                  Monthly
                </button>
                <button
                  id="btn-billing-annual"
                  onClick={() => setBillingCycle('annual')}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    billingCycle === 'annual'
                      ? 'bg-white text-violet-600 shadow-sm dark:bg-neutral-900 dark:text-violet-400'
                      : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                  }`}
                >
                  Annual (20% Off)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* PRICING CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {PRICING_TIERS.map((tier) => {
            const pricing = calculatePrice(tier.baseRateUSD);
            
            return (
              <div
                key={tier.id}
                id={`pricing-card-${tier.id}`}
                className={`relative rounded-3xl bg-white p-8 border shadow-md flex flex-col justify-between dark:bg-neutral-900 transition-all duration-300 hover:shadow-xl ${
                  tier.isPopular
                    ? 'border-violet-500 ring-2 ring-violet-500/15 dark:border-violet-600'
                    : 'border-neutral-200 dark:border-neutral-800'
                }`}
              >
                {/* Popularity Ribbon */}
                {tier.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-violet-600 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md shadow-violet-500/10">
                    Recommended Production Choice
                  </div>
                )}

                {/* Tier Meta */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-extrabold font-display tracking-tight text-neutral-900 dark:text-white">
                      {tier.name}
                    </h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Pricing Output */}
                  <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold font-display tracking-tight text-neutral-900 dark:text-white">
                        {symbol}{pricing.amount.toLocaleString()}
                      </span>
                      <span className="text-sm text-neutral-400 dark:text-neutral-500">
                        {pricing.periodText}
                      </span>
                    </div>
                    
                    {/* Annual billing cycle helper lines */}
                    {billingCycle === 'annual' ? (
                      <div className="mt-1.5 space-y-1">
                        <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded inline-block">
                          Billed annually: {symbol}{pricing.yearlyTotal.toLocaleString()} / yr
                        </p>
                        <p className="text-[10px] text-neutral-400">
                          Total tariff saving: {symbol}{pricing.savings.toLocaleString()} saved!
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs text-neutral-400 mt-1.5">
                        Billed monthly, cancel anytime.
                      </p>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="border-t border-neutral-100 dark:border-neutral-800/80 my-4"></div>

                  {/* Feature Checklist */}
                  <ul className="space-y-3" aria-label={`Features included in ${tier.name}`}>
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-sm text-neutral-600 dark:text-neutral-400">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400 mt-0.5">
                          <Check size={12} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA trigger */}
                <div className="pt-8">
                  {(() => {
                    const status = deployedNodes[tier.id] || 'inactive';
                    
                    if (status === 'deploying') {
                      return (
                        <button
                          id={`btn-pricing-cta-${tier.id}`}
                          disabled
                          className="w-full rounded-2xl py-3 text-center text-sm font-bold shadow-sm bg-violet-400 dark:bg-violet-800 text-white flex items-center justify-center gap-2 cursor-wait"
                        >
                          <RefreshCw size={14} className="animate-spin" />
                          <span>Initializing Node Core...</span>
                        </button>
                      );
                    }
                    
                    if (status === 'active') {
                      return (
                        <button
                          id={`btn-pricing-cta-${tier.id}`}
                          onClick={() => onDeployNode(tier.id, 'dismount')}
                          className="w-full rounded-2xl py-3 text-center text-sm font-bold shadow-sm bg-emerald-600 text-white hover:bg-rose-600 hover:shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5 group"
                        >
                          <span className="h-2 w-2 rounded-full bg-emerald-200 animate-ping group-hover:hidden"></span>
                          <span className="group-hover:hidden">Node Cluster Online</span>
                          <span className="hidden group-hover:inline">Dismount Core Instance</span>
                        </button>
                      );
                    }
                    
                    return (
                      <button
                        id={`btn-pricing-cta-${tier.id}`}
                        onClick={() => onDeployNode(tier.id, 'deploy')}
                        className={`w-full rounded-2xl py-3 text-center text-sm font-bold shadow-sm transition-all cursor-pointer ${
                          tier.isPopular
                            ? 'bg-violet-600 text-white hover:bg-violet-700 hover:shadow-md'
                            : 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700'
                        }`}
                      >
                        {tier.ctaText}
                      </button>
                    );
                  })()}
                </div>
              </div>
            );
          })}
        </div>

        {/* MATRIX MATRIX TABLE: Technical Comparison */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 shadow-sm">
          <div className="bg-neutral-50 px-6 py-4 border-b border-neutral-200 dark:bg-neutral-950 dark:border-neutral-800">
            <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              Technical Node Comparison Table
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse" id="pricing-matrix-table">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/20">
                  <th className="p-4 font-bold text-neutral-900 dark:text-white">Orchestration Feature</th>
                  <th className="p-4 font-bold text-neutral-600 dark:text-neutral-300">Starter</th>
                  <th className="p-4 font-bold text-violet-600 dark:text-violet-400">Production</th>
                  <th className="p-4 font-bold text-neutral-600 dark:text-neutral-300 font-display">Cluster</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 text-neutral-600 dark:text-neutral-400">
                <tr>
                  <td className="p-4 font-medium text-neutral-900 dark:text-white">Monthly Run Cap</td>
                  <td className="p-4">10,000 runs</td>
                  <td className="p-4 font-semibold text-violet-600 dark:text-violet-400">100,000 runs</td>
                  <td className="p-4 font-mono text-xs">Unlimited</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-neutral-900 dark:text-white">Active Reasoning Agents</td>
                  <td className="p-4">3 active</td>
                  <td className="p-4 font-semibold text-violet-600 dark:text-violet-400">15 active</td>
                  <td className="p-4">Custom Cluster</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-neutral-900 dark:text-white">Trigger Poll Rate</td>
                  <td className="p-4">5 minutes</td>
                  <td className="p-4 font-semibold text-violet-600 dark:text-violet-400">Immediate Real-time</td>
                  <td className="p-4 font-mono text-xs">0.05s SLA</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-neutral-900 dark:text-white">Encryption Sandbox</td>
                  <td className="p-4">Shared Cluster</td>
                  <td className="p-4">Tenant Isolated</td>
                  <td className="p-4 font-semibold text-emerald-600 dark:text-emerald-400">Dedicated HSM Core</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-neutral-900 dark:text-white">Calendar Scheduled Sync</td>
                  <td className="p-4">Manual Sync</td>
                  <td className="p-4 font-semibold text-violet-600 dark:text-violet-400">Auto Calendar Link</td>
                  <td className="p-4 font-mono text-xs">Continuous Sync</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-neutral-900 dark:text-white">Support SLA</td>
                  <td className="p-4">Discord Support</td>
                  <td className="p-4">Priority Slack Channel</td>
                  <td className="p-4">Direct Dedicated SE</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Regional tariff clarification */}
        <div className="mt-6 flex items-start gap-2 rounded-xl bg-neutral-100 p-4 dark:bg-neutral-900">
          <Info size={16} className="text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
            <strong>Dynamic Regional Matrix Notes:</strong> Regional prices are calculated dynamically at checkout on the fly. The conversion factores include regional server tax, isolated zone cooling costs, and local cloud infrastructure tariffs: {CURRENCY_CONFIGS.map(c => `${c.code}: x${c.tariffMultiplier}`).join(', ')}.
          </p>
        </div>

      </div>
    </section>
  );
}
