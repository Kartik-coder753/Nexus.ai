import { Cpu, Zap, Cloud, Shield, GitBranch, Terminal, RefreshCw, Layers } from 'lucide-react';

export default function Features() {
  const technicalFeatures = [
    {
      icon: <Cpu className="text-violet-500" size={24} />,
      title: 'Cognitive Reasoning Agents',
      description: 'Deploy advanced models that do not just follow strict rules—they read context, understand intent, classify sentiment, and make decision-tree branches autonomously.',
      metric: '94% Semantic Accuracy'
    },
    {
      icon: <Zap className="text-amber-500" size={24} />,
      title: 'Sub-45ms Real-Time Ingress',
      description: 'Our performance-optimized Webhook pipelines are designed for speed. Fire extreme parallel traffic volumes and see triggers activate with zero queue latency.',
      metric: '42ms Global Latency SLA'
    },
    {
      icon: <GitBranch className="text-blue-500" size={24} />,
      title: 'Conditional Branching Logic',
      description: 'Easily orchestrate complex, multi-stage workflows. Split paths based on AI evaluations, carry over context, map arrays, and merge processes safely.',
      metric: 'Unlimited Workflows'
    },
    {
      icon: <Shield className="text-emerald-500" size={24} />,
      title: 'Performance Isolated Encryption',
      description: 'All automation payloads and secret keys are encrypted in-transit and at-rest. Isolated execution sandboxes prevent cross-tenant data leaks completely.',
      metric: 'AES-256 Bit Hardened'
    },
    {
      icon: <RefreshCw className="text-indigo-500" size={24} />,
      title: 'Multi-Device Handshake Sync',
      description: 'Authenticate once and sync your workspace configuration across iOS, Android, and Desktop clients. Immediate state replication allows active monitoring from anywhere.',
      metric: 'Real-Time Sync Engine'
    },
    {
      icon: <Terminal className="text-rose-500" size={24} />,
      title: 'Sandbox Compiler & Logs',
      description: 'Never guess what went wrong. Use our sandbox live output stream to trace execution payloads, audit reasoning outputs, and export transaction logs with ease.',
      metric: 'Instant Web Debugging'
    }
  ];

  return (
    <section className="bg-white py-20 dark:bg-neutral-900 border-y border-neutral-100 dark:border-neutral-800" id="features">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            <Layers size={12} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Hardened Infrastructure Built for Developers
          </h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400">
            The power of dynamic AI orchestration paired with the resiliency of distributed servers. Zero cold-starts, full state synchronization, and absolute reliability.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technicalFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-violet-900"
              id={`feature-card-${idx}`}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm text-neutral-800 dark:text-neutral-100 group-hover:bg-violet-50 dark:group-hover:bg-violet-950/40 transition-colors">
                  {feat.icon}
                </div>
                <span className="font-mono text-[10px] font-bold tracking-wider text-violet-600 bg-violet-50 dark:bg-violet-950/40 dark:text-violet-400 px-2 py-1 rounded-md">
                  {feat.metric}
                </span>
              </div>

              {/* Card Body */}
              <h3 className="text-lg font-bold font-display text-neutral-900 dark:text-white mb-2">
                {feat.title}
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {feat.description}
              </p>

              {/* Decorative hover gradient border overlay */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-violet-500/10 pointer-events-none transition-colors duration-300"></div>
            </div>
          ))}
        </div>

        {/* Inline Social Proof/Logo Banner */}
        <div className="mt-20 pt-10 border-t border-neutral-100 dark:border-neutral-800/60">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-6">
            Trusted by modern, high-volume engineering organizations
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-50 dark:opacity-40 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="font-display text-lg font-extrabold tracking-wider text-neutral-700 dark:text-neutral-200">STRIPE_CONNECT</span>
            <span className="font-display text-lg font-extrabold tracking-wider text-neutral-700 dark:text-neutral-200">VERCEL_EDGE</span>
            <span className="font-display text-lg font-extrabold tracking-wider text-neutral-700 dark:text-neutral-200">SUPABASE_DB</span>
            <span className="font-display text-lg font-extrabold tracking-wider text-neutral-700 dark:text-neutral-200">SLACK_ENTERPRISE</span>
            <span className="font-display text-lg font-extrabold tracking-wider text-neutral-700 dark:text-neutral-200">DATADOG_MONITOR</span>
          </div>
        </div>

      </div>
    </section>
  );
}
