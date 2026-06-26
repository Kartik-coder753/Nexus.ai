import React, { useState } from 'react';
import { Cpu, Send, Check } from 'lucide-react';

interface FooterProps {
  onTriggerToast: (title: string, message: string, type: 'success' | 'warning' | 'info') => void;
}

export default function Footer({ onTriggerToast }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setSubscribed(true);
    setEmail('');
    onTriggerToast(
      'Subscription Successful', 
      'You are now enqueued for our weekly AI automation dispatch & developer resources.', 
      'success'
    );
    
    setTimeout(() => {
      setSubscribed(false);
    }, 5000);
  };

  return (
    <footer className="border-t border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-neutral-100 dark:border-neutral-800 pb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2" id="footer-logo">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white">
                <Cpu size={16} />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
                NEXUS<span className="text-violet-600 dark:text-violet-400 font-medium">.AI</span>
              </span>
            </div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-sm leading-relaxed">
              Autonomous AI agent clusters and webhook orchestration tables. Optimized for minimal overhead, extreme throughput, and multi-device handshake state synchronization.
            </p>
          </div>

          {/* Links Column 1 */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white">Node Engine</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Webhook Ingress</a></li>
              <li><a href="#features" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Edge Decision Tree</a></li>
              <li><a href="#pricing" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Regional Tariffs</a></li>
              <li><a href="#demo-dashboard" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Sandbox Workspace</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white">Security & Trust</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">HSM Encryption</a></li>
              <li><a href="#features" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Audit Logging</a></li>
              <li><a href="#testimonials" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">SLA Agreement</a></li>
              <li><a href="#pricing" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">Compliance Certs</a></li>
            </ul>
          </div>

          {/* Newsletter Input */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white">Developer Dispatch</h4>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Stay updated on new model integrations, edge cluster regions, and optimization guides.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                id="footer-email-input"
                type="email"
                required
                placeholder="developer@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs focus:border-violet-500 focus:bg-white focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:focus:border-violet-500 dark:focus:bg-neutral-900 text-neutral-800 dark:text-neutral-100"
              />
              <button
                id="footer-subscribe-btn"
                type="submit"
                className="rounded-xl bg-violet-600 p-2.5 text-white hover:bg-violet-700 transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Subscribe to newsletter"
              >
                {subscribed ? <Check size={14} /> : <Send size={14} />}
              </button>
            </form>
          </div>

        </div>

        {/* Footer Meta */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-neutral-400">
          <p>© 2026 Nexus AI Automation Platform Inc. All rights reserved. Conforming to WCAG AA guidelines.</p>
          <div className="flex gap-6">
            <span className="hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer">Terms of Service</span>
            <span className="hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer">Privacy Matrix Policy</span>
            <span className="hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer">Security Ledger</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
