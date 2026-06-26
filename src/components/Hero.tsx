import React, { useState } from 'react';
import { Play, Sparkles, CheckCircle2, ArrowRight, Zap, RefreshCw, Mail, Database, Slack, ArrowRightCircle } from 'lucide-react';

interface HeroProps {
  onWorkflowExecutionSimulated: () => void;
  onOpenAuth: () => void;
}

type TriggerType = 'webhook' | 'calendar' | 'crm';
type ReasonerType = 'sentiment' | 'extract' | 'summarize';
type ActionType = 'slack' | 'hubspot' | 'email';

export default function Hero({ onWorkflowExecutionSimulated, onOpenAuth }: HeroProps) {
  // Simulator Node State
  const [trigger, setTrigger] = useState<TriggerType>('webhook');
  const [reasoner, setReasoner] = useState<ReasonerType>('sentiment');
  const [action, setAction] = useState<ActionType>('slack');
  
  const [simulating, setSimulating] = useState(false);
  const [simStep, setSimStep] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [logs, setLogs] = useState<string[]>([
    'System standby. Awaiting workflow trigger event.'
  ]);

  const triggerConfig = {
    webhook: { label: 'Webhook Ingress', desc: 'Secure HTTPS JSON Inbound', icon: <Database className="text-blue-500" size={16} /> },
    calendar: { label: 'Google Calendar Event', desc: 'Auto-sync Schedule Event', icon: <RefreshCw className="text-emerald-500 animate-spin-slow" size={16} /> },
    crm: { label: 'New Lead Raised', desc: 'HubSpot Inbound Lead Captured', icon: <Mail className="text-violet-500" size={16} /> }
  };

  const reasonerConfig = {
    sentiment: { label: 'Cognitive Classifier', desc: 'Sentiment: Positive (0.94)', icon: <Sparkles className="text-amber-500" size={16} /> },
    extract: { label: 'Entity Extractor', desc: 'Extracted: budget=$15k, intent=high', icon: <Sparkles className="text-indigo-500" size={16} /> },
    summarize: { label: 'Dynamic Summarizer', desc: 'Summarized core query in 12 words', icon: <Sparkles className="text-pink-500" size={16} /> }
  };

  const actionConfig = {
    slack: { label: 'Post Slack Dispatch', desc: '#deals-feed channel alert', icon: <Slack className="text-orange-500" size={16} /> },
    hubspot: { label: 'HubSpot CRM Sync', desc: 'Appends customized enrichment data', icon: <Database className="text-emerald-500" size={16} /> },
    email: { label: 'Draft Gmail Auto-Reply', desc: 'Writes responsive email in draft folder', icon: <Mail className="text-blue-500" size={16} /> }
  };

  const handleSimulate = () => {
    if (simulating) return;
    setSimulating(true);
    setSimStep(1);
    
    // Step 1: Trigger fires
    setLogs([`🚀 Event captured: ${triggerConfig[trigger].label} initiated!`, ...logs]);
    
    // Step 2: Transition to Reasoner (1.2s delay)
    setTimeout(() => {
      setSimStep(2);
      setLogs([`🧠 Routing payload to LLM Cognitive Node. Processing: ${reasonerConfig[reasoner].label}...`, `Trigger payload validated safe.`, ...logs]);
    }, 1200);

    // Step 3: Transition to Action (2.5s delay)
    setTimeout(() => {
      setSimStep(3);
      setLogs([`🎯 AI Analysis finished! Dynamic output routed to Action: ${actionConfig[action].label}...`, `Decisions: ${reasonerConfig[reasoner].desc}`, ...logs]);
    }, 2500);

    // Step 4: Finished (3.8s delay)
    setTimeout(() => {
      setSimStep(4);
      setLogs([`✅ Workflow executed successfully in 42ms. Clean teardown completed!`, `Action dispatched: ${actionConfig[action].desc}`, ...logs]);
      
      // Notify App to increment dashboard KPI
      onWorkflowExecutionSimulated();
    }, 3800);

    // Reset simulator (5.5s delay)
    setTimeout(() => {
      setSimStep(0);
      setSimulating(false);
    }, 5500);
  };

  const scrollToDelete = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-neutral-50 py-20 dark:bg-neutral-950 sm:py-32" id="hero">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] radial-glow pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-[300px] h-[300px] radial-glow-cyan pointer-events-none"></div>
      
      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(120,119,198,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,119,198,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 dark:border-violet-900/40 dark:bg-violet-950/40 dark:text-violet-400">
              <Sparkles size={13} className="animate-spin" style={{ animationDuration: '4s' }} />
              <span>Version 4.2 Is Now Live & Fully Synced</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-5xl md:text-6xl">
              Automate Anything
              <span className="block text-violet-600 dark:text-violet-400 mt-2">
                With Autonomous AI Nodes
              </span>
            </h1>

            <p className="mx-auto lg:mx-0 max-w-xl text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Design, test, and host intelligent workflow nodes in seconds. Connect your external webhooks, analyze payload contents with custom reasoning profiles, and dispatch responses globally. 
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                id="hero-cta-pricing"
                onClick={() => scrollToDelete('pricing')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:bg-violet-700 hover:shadow-violet-500/35 active:scale-95 cursor-pointer"
              >
                <span>Deploy Node Free</span>
                <ArrowRight size={16} />
              </button>

              <button
                id="hero-cta-demo"
                onClick={() => scrollToDelete('demo-dashboard')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-6 py-3.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 transition-all cursor-pointer"
              >
                <Play size={14} fill="currentColor" />
                <span>Interact With Live Sandbox</span>
              </button>
            </div>

            {/* Micro Stats */}
            <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <p className="text-2xl font-bold font-display text-neutral-900 dark:text-white">50M+</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Total Run Runs</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-display text-neutral-900 dark:text-white">42ms</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Avg Execution Time</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-display text-neutral-900 dark:text-white">99.98%</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Network Uptime SLA</p>
              </div>
            </div>
          </div>

          {/* Hero Right Content: Visual Interactive Node Simulator */}
          <div className="lg:col-span-6 relative w-full max-w-xl mx-auto lg:max-w-none">
            <div className="relative rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xl dark:border-neutral-800 dark:bg-neutral-900 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-50/20 via-transparent to-transparent dark:from-violet-950/10 pointer-events-none"></div>
              
              {/* Header of node window */}
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3 mb-5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
                  <span className="text-xs font-mono text-neutral-400 ml-2">sandbox_orchestration.ts</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[9px] font-mono font-bold text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                    ONLINE
                  </span>
                </div>
              </div>

              {/* Node Setup Workspace */}
              <div className="space-y-4">
                {/* TRIGGER NODE */}
                <div className="relative flex items-center justify-between gap-3 p-3 rounded-xl border border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 transition-all">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg bg-white dark:bg-neutral-900 border ${simStep === 1 ? 'border-violet-500 ring-2 ring-violet-500/20' : 'border-neutral-200 dark:border-neutral-800'}`}>
                      {triggerConfig[trigger].icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wide">Step 1: Event Trigger</span>
                        <span className="h-1 w-1 rounded-full bg-violet-400 animate-pulse"></span>
                      </div>
                      <h4 className="text-sm font-bold">{triggerConfig[trigger].label}</h4>
                      <p className="text-xs text-neutral-500">{triggerConfig[trigger].desc}</p>
                    </div>
                  </div>
                  
                  {/* Selector (disabled during run) */}
                  <select
                    id="trigger-selector"
                    value={trigger}
                    disabled={simulating}
                    onChange={(e) => setTrigger(e.target.value as TriggerType)}
                    className="text-xs rounded border border-neutral-200 bg-white px-2 py-1 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 disabled:opacity-50 focus:outline-none"
                  >
                    <option value="webhook">Webhook Link</option>
                    <option value="calendar">Calendar Event</option>
                    <option value="crm">HubSpot Lead</option>
                  </select>
                </div>

                {/* Arrow connector */}
                <div className="flex justify-center -my-2.5">
                  <div className="h-6 w-0.5 bg-neutral-200 dark:bg-neutral-800 relative">
                    {simStep === 1 && (
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-violet-500 animate-bounce"></div>
                    )}
                  </div>
                </div>

                {/* REASONER NODE */}
                <div className="relative flex items-center justify-between gap-3 p-3 rounded-xl border border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 transition-all">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg bg-white dark:bg-neutral-900 border ${simStep === 2 ? 'border-violet-500 ring-2 ring-violet-500/20' : 'border-neutral-200 dark:border-neutral-800'}`}>
                      {reasonerConfig[reasoner].icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wide">Step 2: AI Intelligence Reasoner</span>
                      </div>
                      <h4 className="text-sm font-bold">{reasonerConfig[reasoner].label}</h4>
                      <p className="text-xs text-neutral-500">{simStep >= 2 ? reasonerConfig[reasoner].desc : 'Standby. Awaiting dynamic token payload.'}</p>
                    </div>
                  </div>
                  
                  {/* Selector */}
                  <select
                    id="reasoner-selector"
                    value={reasoner}
                    disabled={simulating}
                    onChange={(e) => setReasoner(e.target.value as ReasonerType)}
                    className="text-xs rounded border border-neutral-200 bg-white px-2 py-1 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 disabled:opacity-50 focus:outline-none"
                  >
                    <option value="sentiment">Sentiment Score</option>
                    <option value="extract">Extract Entities</option>
                    <option value="summarize">Summarize Intent</option>
                  </select>
                </div>

                {/* Arrow connector */}
                <div className="flex justify-center -my-2.5">
                  <div className="h-6 w-0.5 bg-neutral-200 dark:bg-neutral-800 relative">
                    {simStep === 2 && (
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-violet-500 animate-bounce"></div>
                    )}
                  </div>
                </div>

                {/* ACTION NODE */}
                <div className="relative flex items-center justify-between gap-3 p-3 rounded-xl border border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 transition-all">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg bg-white dark:bg-neutral-900 border ${simStep === 3 ? 'border-violet-500 ring-2 ring-violet-500/20' : 'border-neutral-200 dark:border-neutral-800'}`}>
                      {actionConfig[action].icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wide">Step 3: Action Integration Dispatch</span>
                      </div>
                      <h4 className="text-sm font-bold">{actionConfig[action].label}</h4>
                      <p className="text-xs text-neutral-500">{simStep >= 3 ? actionConfig[action].desc : 'Standby. Awaiting final structured payload.'}</p>
                    </div>
                  </div>
                  
                  {/* Selector */}
                  <select
                    id="action-selector"
                    value={action}
                    disabled={simulating}
                    onChange={(e) => setAction(e.target.value as ActionType)}
                    className="text-xs rounded border border-neutral-200 bg-white px-2 py-1 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 disabled:opacity-50 focus:outline-none"
                  >
                    <option value="slack">Post to Slack</option>
                    <option value="hubspot">Update CRM</option>
                    <option value="email">Draft reply email</option>
                  </select>
                </div>
              </div>

              {/* Simulation triggers & live debugger console logs */}
              <div className="mt-6 flex flex-col sm:flex-row gap-4 items-stretch">
                <button
                  id="simulate-trigger-btn"
                  onClick={handleSimulate}
                  disabled={simulating}
                  className={`flex-1 rounded-xl px-4 py-3 text-xs font-bold text-white shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    simulating 
                      ? 'bg-neutral-400 dark:bg-neutral-800 text-neutral-600 cursor-not-allowed' 
                      : 'bg-violet-600 hover:bg-violet-700 hover:shadow-violet-500/25 active:scale-[0.98]'
                  }`}
                >
                  <Zap size={13} className={simulating ? 'animate-bounce' : 'animate-pulse text-amber-300'} />
                  <span>{simulating ? 'Executing Node Graph...' : 'Simulate Automation Run'}</span>
                </button>
              </div>

              {/* Console log window */}
              <div className="mt-4 rounded-xl border border-neutral-100 bg-neutral-950 p-3 text-[11px] font-mono text-neutral-300 dark:border-neutral-800">
                <p className="text-neutral-500 mb-1 border-b border-neutral-800 pb-1 flex justify-between items-center">
                  <span>SANDBOX COMPILER CONSOLE LOGS</span>
                  <span className="rounded bg-violet-950 px-1 text-[8px] text-violet-400">LOG_STREAM</span>
                </p>
                <div className="space-y-1.5 max-h-24 overflow-y-auto pr-1">
                  {logs.map((log, index) => (
                    <p key={index} className="line-clamp-2 leading-relaxed">
                      <span className="text-violet-500 select-none mr-1.5">&gt;</span>
                      {log}
                    </p>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Float visual indicator showing connection to Dashboard */}
            <div className="absolute -bottom-4 right-4 bg-emerald-500 text-white font-mono text-[10px] px-3 py-1.5 rounded-full shadow-lg border-2 border-white dark:border-neutral-900 font-bold flex items-center gap-1.5 animate-float pointer-events-none">
              <ArrowRightCircle size={12} className="animate-spin" style={{ animationDuration: '4s' }} />
              <span>Simulated runs increment Live Demo metrics!</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
