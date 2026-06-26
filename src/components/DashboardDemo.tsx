import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Calendar, Bell, Download, RefreshCw, Layers, Check, 
  Trash2, AlertCircle, Clock, CheckCircle2, Cloud, Sparkles, Plus, 
  ExternalLink, LogIn, ChevronRight, Activity, CalendarClock, Info,
  Key, Copy, Send, FileText, UserCheck, ShieldCheck
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { HISTORICAL_METRICS_DATA, WORKFLOWS, INITIAL_CALENDARS, INITIAL_SCHEDULED_RUNS, INITIAL_NOTIFICATIONS } from '../data';
import { TrendMetric, CalendarAccount, ScheduledAutomation, NotificationLog, UserSession } from '../types';

// Custom interactive tooltip for Recharts that is styled to match slate theme
const CustomChartTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    const item = data.payload;
    let labelName = data.name;
    let valStr = '';

    if (data.dataKey === 'executions') {
      labelName = 'Orchestrations';
      valStr = `${item.executions.toLocaleString()} runs`;
    } else if (data.dataKey === 'costSavedUSD') {
      labelName = 'Financial Savings';
      valStr = `$${item.costSavedUSD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else if (data.dataKey === 'tokenUsage') {
      labelName = 'Token Ingress';
      valStr = `${(item.tokenUsage / 1000).toLocaleString()}k tokens`;
    } else if (data.dataKey === 'webhookVolume') {
      labelName = 'Webhook Volume';
      valStr = `${item.webhookVolume.toLocaleString()} requests`;
    } else if (data.dataKey === 'webhookLatency') {
      labelName = 'Webhook Latency';
      valStr = `${item.webhookLatency} ms`;
    } else if (data.dataKey === 'webhookSuccessRate') {
      labelName = 'SLA Success';
      valStr = `${item.webhookSuccessRate}%`;
    } else {
      valStr = `${data.value}`;
    }

    return (
      <div className="bg-neutral-950/95 text-white border border-neutral-800 rounded-xl p-3 shadow-xl text-xs space-y-1 backdrop-blur-sm">
        <p className="text-[10px] font-mono text-neutral-400 font-bold uppercase tracking-wider">{item.date}</p>
        <p className="font-extrabold font-mono flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: data.color || '#8b5cf6' }} />
          <span className="text-neutral-300">{labelName}:</span>
          <span className="text-violet-400">{valStr}</span>
        </p>
      </div>
    );
  }
  return null;
};

interface DashboardDemoProps {
  userSession: UserSession;
  onOpenAuth: () => void;
  isDark: boolean;
  onTriggerToast: (title: string, message: string, type: 'success' | 'warning' | 'info') => void;
  // External triggers to sync executions count
  simulatedExecutionCount: number;
  deployedNodes?: { [key: string]: 'inactive' | 'deploying' | 'active' };
  onDeployNode?: (tierId: string, action?: 'deploy' | 'dismount') => void;
}

export default function DashboardDemo({ 
  userSession, 
  onOpenAuth, 
  isDark, 
  onTriggerToast, 
  simulatedExecutionCount,
  deployedNodes = {},
  onDeployNode
}: DashboardDemoProps) {
  
  // Real-time fluctuating states
  const [liveExecutionsBase, setLiveExecutionsBase] = useState(48290);
  const [successRate, setSuccessRate] = useState(99.98);
  const [avgResponseTime, setAvgResponseTime] = useState(42);
  const [liveSlaOffset, setLiveSlaOffset] = useState(0);

  // Client Dashboard Personal States
  const [dashboardRole, setDashboardRole] = useState<'developer' | 'client'>('developer');
  const [clientToken, setClientToken] = useState('sk_live_nexus_7294_af8e920d');
  const [isRotatingToken, setIsRotatingToken] = useState(false);
  const [clientWebhookPayload, setClientWebhookPayload] = useState(
    JSON.stringify({ event: 'transaction.authorized', client: 'Acme Corp', amount: 1540.00, currency: 'USD' }, null, 2)
  );
  const [clientUsageCount, setClientUsageCount] = useState(4189);
  const [isSendingWebhook, setIsSendingWebhook] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [downloadingDocId, setDownloadingDocId] = useState<string | null>(null);

  // Synchronize dynamic hero simulation clicks
  useEffect(() => {
    if (simulatedExecutionCount > 0) {
      setLiveExecutionsBase(prev => prev + 1);
      setSuccessRate(prev => {
        const shift = (Math.random() - 0.5) * 0.04;
        return parseFloat(Math.min(100, Math.max(99.6, prev + shift)).toFixed(2));
      });
      setAvgResponseTime(prev => {
        const shift = Math.floor(Math.random() * 3) - 1;
        return Math.max(38, Math.min(48, prev + shift));
      });
      // Increment client usage if client role is active
      if (dashboardRole === 'client') {
        setClientUsageCount(prev => Math.min(10000, prev + 1));
      }
    }
  }, [simulatedExecutionCount]);

  // Periodic fast live simulation background increment (3-second intervals for visible updates)
  useEffect(() => {
    const interval = setInterval(() => {
      // Determine increment size based on active nodes
      let increment = Math.floor(Math.random() * 2) + 1;
      if (deployedNodes.enterprise === 'active') {
        increment = Math.floor(Math.random() * 120) + 85;
      } else if (deployedNodes.professional === 'active') {
        increment = Math.floor(Math.random() * 20) + 12;
      } else if (deployedNodes.starter === 'active') {
        increment = Math.floor(Math.random() * 4) + 3;
      }

      setLiveExecutionsBase(prev => prev + increment);
      
      // Update offset for both chart points and active KPIs
      setLiveSlaOffset(prev => {
        const drift = (Math.random() - 0.5) * 0.05;
        return Math.max(-0.2, Math.min(0.2, prev + drift));
      });

      setSuccessRate(prev => {
        let minRate = 99.65;
        let maxRate = 100;
        
        if (deployedNodes.enterprise === 'active') {
          minRate = 99.98;
        } else if (deployedNodes.professional === 'active') {
          minRate = 99.92;
        } else if (deployedNodes.starter === 'active') {
          minRate = 99.80;
        }

        const shift = (Math.random() - 0.5) * 0.02;
        const nextRate = prev + shift;
        return parseFloat(Math.min(maxRate, Math.max(minRate, nextRate)).toFixed(2));
      });
      
      setAvgResponseTime(prev => {
        let minTime = 39;
        let maxTime = 45;
        
        if (deployedNodes.enterprise === 'active') {
          minTime = 6;
          maxTime = 12;
        } else if (deployedNodes.professional === 'active') {
          minTime = 18;
          maxTime = 24;
        } else if (deployedNodes.starter === 'active') {
          minTime = 30;
          maxTime = 36;
        }

        const target = Math.floor(Math.random() * (maxTime - minTime + 1)) + minTime;
        // Smooth transition towards target
        return Math.round(prev + (target - prev) * 0.5);
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [deployedNodes]);

  // Sync dashboard role if login occurs
  useEffect(() => {
    if (userSession.isLoggedIn) {
      const isClientEmail = userSession.email?.toLowerCase().includes('client') || userSession.email?.toLowerCase().includes('partner');
      setDashboardRole(isClientEmail ? 'client' : 'developer');
    }
  }, [userSession.isLoggedIn]);

  // Dashboard Filters & State
  const [activeMetric, setActiveMetric] = useState<TrendMetric>('executions');
  const [dateRange, setDateRange] = useState<'7' | '30' | '90'>('30');
  const [chartView, setChartView] = useState<'automation' | 'webhooks'>('automation');
  const [activeWebhookMetric, setActiveWebhookMetric] = useState<'webhookVolume' | 'webhookLatency' | 'webhookSuccessRate'>('webhookVolume');
  
  // Calendars connection state
  const [calendars, setCalendars] = useState<CalendarAccount[]>(INITIAL_CALENDARS);
  
  // Scheduled runs state
  const [scheduledRuns, setScheduledRuns] = useState<ScheduledAutomation[]>(INITIAL_SCHEDULED_RUNS);
  
  // Notifications history list
  const [notifications, setNotifications] = useState<NotificationLog[]>(INITIAL_NOTIFICATIONS);

  // New Scheduler State Form
  const [selectedWorkflowId, setSelectedWorkflowId] = useState(WORKFLOWS[0].id);
  const [customTaskTitle, setCustomTaskTitle] = useState('');
  const [scheduledDate, setScheduledDate] = useState('2026-06-27');
  const [scheduledTime, setScheduledTime] = useState('10:00');
  const [targetCalendarId, setTargetCalendarId] = useState('cal_g');

  // Filters the historical metric array based on selected Date Range and adds webhook performance telemetry
  const enhancedMetrics = useMemo(() => {
    const days = parseInt(dateRange);
    const sliced = HISTORICAL_METRICS_DATA.slice(-days);
    
    return sliced.map((item, index) => {
      const dayHash = (index + days) % 7;
      const isWeekend = dayHash === 0 || dayHash === 6;
      
      const baseLatency = 32; // ms
      const weekendOffset = isWeekend ? -5 : 4;
      const wave = Math.sin(index * 0.4) * 6;
      const noise = (index % 5) * 1.5;
      const webhookLatency = parseFloat((baseLatency + weekendOffset + wave + noise).toFixed(1));

      const errorRate = Math.max(0.01, 0.12 + (Math.sin(index * 0.25) * 0.15) + (index % 4 === 0 ? 0.1 : 0) + liveSlaOffset);
      const webhookSuccessRate = parseFloat((100 - errorRate).toFixed(2));

      const multiplier = 2.1 + (dayHash * 0.05);
      const webhookVolume = Math.floor(item.executions * multiplier);

      return {
        ...item,
        webhookLatency,
        webhookSuccessRate,
        webhookVolume
      };
    });
  }, [dateRange, liveSlaOffset]);

  const filteredMetrics = enhancedMetrics;

  // Compute total cost saved based on execution count
  const computedCostSaved = useMemo(() => {
    return (liveExecutionsBase * 0.12).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }, [liveExecutionsBase]);

  // Toggle calendar connection with sync warnings/alerts
  const handleToggleCalendar = (id: string) => {
    const target = calendars.find(c => c.id === id);
    if (!target) return;
    
    const newState = !target.connected;
    
    // Auth-gate Outlook and iCloud if not authenticated first
    if (newState && (id === 'cal_o' || id === 'cal_a') && !userSession.isLoggedIn) {
      onTriggerToast('Device Sync Needed', 'Please sync your developer account first using the top navbar button.', 'warning');
      onOpenAuth();
      return;
    }

    setCalendars(prev => prev.map(c => c.id === id ? { ...c, connected: newState } : c));
    
    if (newState) {
      onTriggerToast(
        'Calendar Service Synced', 
        `Successfully linked ${target.name}. Polling calendar scheduling slots.`, 
        'success'
      );
      // Append Log
      const newLog: NotificationLog = {
        id: `nt_cal_${Date.now()}`,
        title: 'Calendar Linked',
        message: `External account linked: ${target.email}. Secure token validated.`,
        type: 'success',
        timestamp: 'Just now'
      };
      setNotifications(prev => [newLog, ...prev]);
    } else {
      onTriggerToast(
        'Calendar Unlinked', 
        `Disconnected ${target.name} safely. Tear-down completed.`, 
        'info'
      );
    }
  };

  // Scheduled automation submission
  const handleCreateSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    
    const calendar = calendars.find(c => c.id === targetCalendarId);
    if (!calendar || !calendar.connected) {
      onTriggerToast(
        'Calendar Offline', 
        `The selected calendar node is offline. Connect it in the Calendar Manager panel first.`, 
        'warning'
      );
      return;
    }

    const workflow = WORKFLOWS.find(w => w.id === selectedWorkflowId);
    if (!workflow) return;

    const taskTitle = customTaskTitle.trim() || workflow.name.split(' & ')[0];
    
    const newSchedule: ScheduledAutomation = {
      id: `run_${Date.now()}`,
      title: taskTitle,
      date: scheduledDate,
      time: scheduledTime,
      calendarId: targetCalendarId,
      status: 'pending',
      workflowId: selectedWorkflowId
    };

    setScheduledRuns(prev => [newSchedule, ...prev]);
    setCustomTaskTitle('');

    // Trigger toast notification (Simulating push alert)
    onTriggerToast(
      'Workflow Scheduled Successfully', 
      `"${taskTitle}" slated on ${calendar.name} for ${scheduledDate} at ${scheduledTime}.`, 
      'success'
    );

    // Add notification item
    const newLog: NotificationLog = {
      id: `nt_sch_${Date.now()}`,
      title: 'Automation Synced',
      message: `Enqueued workflow "${taskTitle}" to active cron. Ready to fire.`,
      type: 'success',
      timestamp: 'Just now'
    };
    setNotifications(prev => [newLog, ...prev]);
  };

  // Delete scheduled item
  const handleDeleteSchedule = (id: string, name: string) => {
    setScheduledRuns(prev => prev.filter(r => r.id !== id));
    onTriggerToast('Schedule Removed', `Safely tore-down cron scheduler for "${name}".`, 'info');
  };

  // Clear all notifications list
  const handleClearNotifications = () => {
    setNotifications([]);
    onTriggerToast('Alerts Flushed', 'Notification logs history deleted successfully.', 'info');
  };

  // Dynamic CSV generator for filtered trend reports including webhook performance telemetry
  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Date,Executions,Cost Saved (USD),Token Consumption,Webhook Volume,Webhook Latency (ms),Webhook Success Rate (%)\n";
    
    enhancedMetrics.forEach(point => {
      csvContent += `${point.date},${point.executions},${point.costSavedUSD},${point.tokenUsage},${point.webhookVolume},${point.webhookLatency},${point.webhookSuccessRate}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `nexus_ai_automation_metrics_${dateRange}d.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onTriggerToast('CSV Report Exported', `Retrieved ${dateRange} daily records. File download initiated successfully.`, 'success');
  };

  return (
    <section className="bg-white py-20 dark:bg-neutral-900" id="demo-dashboard">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700 dark:bg-violet-950/40 dark:text-violet-400">
              <Activity size={13} className="animate-pulse" />
              <span>Interactive Sandbox Simulation</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              Live Product Demo & Operations Center
            </h2>
            <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400">
              Test scheduler configurations, monitor real-time mock network latency metrics, query historical API metrics, and dispatch test notifications completely client-side.
            </p>
          </div>
          
          <button
            id="btn-refresh-dashboard"
            onClick={() => {
              setLiveExecutionsBase(48290 + Math.floor(Math.random() * 100));
              onTriggerToast('Metrics Handshake Updated', 'Re-synchronized real-time API counters with remote hypernodes.', 'success');
            }}
            className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-xs font-bold text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw size={12} className="animate-spin-slow" />
            <span>Reset Demo Data</span>
          </button>
        </div>

        {/* PERSPECTIVE SWITCHER BAR */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800/60 rounded-2xl p-4 mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] font-mono text-neutral-400 font-bold uppercase tracking-wider">
              Workspace Profile:
            </span>
            <div className="inline-flex rounded-xl bg-white p-1 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/60 shadow-sm">
              <button
                id="btn-role-developer"
                onClick={() => {
                  setDashboardRole('developer');
                  onTriggerToast('Switched to Developer Console', 'Active core virtualization, cron scheduler, and webhook performance tools.', 'info');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  dashboardRole === 'developer'
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
                }`}
              >
                Developer Hub
              </button>
              <button
                id="btn-role-client"
                onClick={() => {
                  setDashboardRole('client');
                  onTriggerToast('Welcome to Client Portal', 'Access personal API usage budget, live SLA compliance triggers, and credentials managers.', 'success');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer flex items-center gap-1.5 ${
                  dashboardRole === 'client'
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
                }`}
              >
                <span>Client Portal</span>
                <span className="text-[8px] px-1 py-0.2 rounded bg-amber-500 text-neutral-950 font-black tracking-widest uppercase">
                  Personal
                </span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
              {dashboardRole === 'developer' ? '⚡ Full Virtual Environment Active' : '🏆 Platinum SLA Compliant: 99.90%'}
            </span>
          </div>
        </div>

        {/* WORKSPACE CONTENT RENDER */}
        {dashboardRole === 'developer' ? (
          <>
            {/* CORE CLUSTER CORES STATUS CONSOLE */}
            <div className="mb-8 p-6 rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100 dark:border-neutral-800/80 pb-4 mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-2.5 w-2.5 rounded-full bg-violet-600 dark:bg-violet-400 animate-pulse"></span>
                    <h3 className="text-base font-extrabold font-display">Cluster Node Controller</h3>
                  </div>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed font-mono">
                    Monitor orchestration loops, memory threads, and active TLS load balancers in real-time.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono font-bold">
                  <span className="text-neutral-400">Environment status:</span>
                  <span className="px-2 py-0.5 rounded bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-ping"></span>
                    SANDBOX ACTIVE
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Node 1: Starter */}
                {(() => {
                  const status = deployedNodes.starter || 'inactive';
                  return (
                    <div className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                      status === 'active' 
                        ? 'bg-emerald-500/5 border-emerald-500/40 ring-1 ring-emerald-500/10 dark:border-emerald-500/30' 
                        : status === 'deploying'
                        ? 'bg-violet-500/5 border-violet-500/30'
                        : 'bg-neutral-50/50 border-neutral-100 dark:bg-neutral-950/20 dark:border-neutral-800'
                    }`}>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-black uppercase tracking-wider font-mono text-neutral-400">Starter Node</span>
                          {status === 'active' ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-emerald-600 bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                              LIVE
                            </span>
                          ) : status === 'deploying' ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-violet-600 bg-violet-100 dark:bg-violet-950/40 dark:text-violet-400 px-2 py-0.5 rounded-full">
                              <RefreshCw size={10} className="animate-spin" />
                              BOOTING
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-full">
                              OFFLINE
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-neutral-400 mb-3 font-mono leading-relaxed">
                          {status === 'active' 
                            ? '✓ 10k monthly run limit • Polling: 5-mins • Auto-retries active'
                            : status === 'deploying'
                            ? '⚡ Resolving Docker layer... Initializing local database links...'
                            : '⚡ Standard pre-built integrations • Standby configuration'}
                        </p>
                      </div>
                      
                      <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800/80 mt-2 flex items-center justify-between">
                        <span className="text-[10px] text-neutral-400 font-mono">Port: 3010</span>
                        {status === 'active' ? (
                          <button
                            type="button"
                            onClick={() => onDeployNode?.('starter', 'dismount')}
                            className="text-[10px] font-bold text-rose-600 hover:text-rose-700 bg-rose-50 dark:bg-rose-950/30 dark:text-rose-400 px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
                          >
                            Dismount
                          </button>
                        ) : status === 'deploying' ? (
                          <span className="text-[10px] font-semibold text-neutral-400 animate-pulse font-mono">Deploying...</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onDeployNode?.('starter', 'deploy')}
                            className="text-[10px] font-bold text-violet-600 hover:text-violet-700 bg-violet-50 dark:bg-violet-950/30 dark:text-violet-400 px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
                          >
                            Deploy Node
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}

                {/* Node 2: Professional (Production Engine) */}
                {(() => {
                  const status = deployedNodes.professional || 'inactive';
                  return (
                    <div className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                      status === 'active' 
                        ? 'bg-emerald-500/5 border-emerald-500/40 ring-1 ring-emerald-500/10 dark:border-emerald-500/30' 
                        : status === 'deploying'
                        ? 'bg-violet-500/5 border-violet-500/30'
                        : 'bg-neutral-50/50 border-neutral-100 dark:bg-neutral-950/20 dark:border-neutral-800'
                    }`}>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-black uppercase tracking-wider font-mono text-neutral-400">Production Engine</span>
                          {status === 'active' ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-emerald-600 bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                              ACTIVE
                            </span>
                          ) : status === 'deploying' ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-violet-600 bg-violet-100 dark:bg-violet-950/40 dark:text-violet-400 px-2 py-0.5 rounded-full">
                              <RefreshCw size={10} className="animate-spin" />
                              BOOTING
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-full">
                              OFFLINE
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-neutral-400 mb-3 font-mono leading-relaxed">
                          {status === 'active' 
                            ? '✓ 100k runs • Real-time hooks • Latency optimized • SLAs active'
                            : status === 'deploying'
                            ? '⚡ Allocating regional high-memory vCPUs... Mounting certificates...'
                            : '⚡ Advanced conditional routing • Priority support triggers'}
                        </p>
                      </div>
                      
                      <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800/80 mt-2 flex items-center justify-between">
                        <span className="text-[10px] text-neutral-400 font-mono">Port: 3020</span>
                        {status === 'active' ? (
                          <button
                            type="button"
                            onClick={() => onDeployNode?.('professional', 'dismount')}
                            className="text-[10px] font-bold text-rose-600 hover:text-rose-700 bg-rose-50 dark:bg-rose-950/30 dark:text-rose-400 px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
                          >
                            Dismount
                          </button>
                        ) : status === 'deploying' ? (
                          <span className="text-[10px] font-semibold text-neutral-400 animate-pulse font-mono font-mono">Booting...</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onDeployNode?.('professional', 'deploy')}
                            className="text-[10px] font-bold text-violet-600 hover:text-violet-700 bg-violet-50 dark:bg-violet-950/30 dark:text-violet-400 px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
                          >
                            Boot Engine
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}

                {/* Node 3: Enterprise (Hyper-Scale Cluster) */}
                {(() => {
                  const status = deployedNodes.enterprise || 'inactive';
                  return (
                    <div className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                      status === 'active' 
                        ? 'bg-emerald-500/5 border-emerald-500/40 ring-1 ring-emerald-500/10 dark:border-emerald-500/30' 
                        : status === 'deploying'
                        ? 'bg-violet-500/5 border-violet-500/30'
                        : 'bg-neutral-50/50 border-neutral-100 dark:bg-neutral-950/20 dark:border-neutral-800'
                    }`}>
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-black uppercase tracking-wider font-mono text-neutral-400">Hyper-Scale Cluster</span>
                          {status === 'active' ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-emerald-600 bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                              ORCHESTRATING
                            </span>
                          ) : status === 'deploying' ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-violet-600 bg-violet-100 dark:bg-violet-950/40 dark:text-violet-400 px-2 py-0.5 rounded-full">
                              <RefreshCw size={10} className="animate-spin" />
                              PROVISIONING
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-full">
                              OFFLINE
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-neutral-400 mb-3 font-mono leading-relaxed">
                          {status === 'active' 
                            ? '✓ Unlimited runs • HSM encryption Core active • Dedicated Multi-region HA'
                            : status === 'deploying'
                            ? '⚡ Scaling Kubernetes replicaset... Binding regional HSM vaults...'
                            : '⚡ 0.05s continuous executions • Fine-tuned models configuration'}
                        </p>
                      </div>
                      
                      <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800/80 mt-2 flex items-center justify-between">
                        <span className="text-[10px] text-neutral-400 font-mono">Port: 3030</span>
                        {status === 'active' ? (
                          <button
                            type="button"
                            onClick={() => onDeployNode?.('enterprise', 'dismount')}
                            className="text-[10px] font-bold text-rose-600 hover:text-rose-700 bg-rose-50 dark:bg-rose-950/30 dark:text-rose-400 px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
                          >
                            Dismount
                          </button>
                        ) : status === 'deploying' ? (
                          <span className="text-[10px] font-semibold text-neutral-400 animate-pulse font-mono">Provisioning...</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onDeployNode?.('enterprise', 'deploy')}
                            className="text-[10px] font-bold text-violet-600 hover:text-violet-700 bg-violet-50 dark:bg-violet-950/30 dark:text-violet-400 px-2.5 py-1 rounded-lg cursor-pointer transition-colors"
                          >
                            Provision Cluster
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* 1. REAL-TIME KPI SUMMARY WIDGETS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" id="kpi-widget-container">
          
          {/* KPI 1: Executions */}
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-950 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400 text-xs font-bold uppercase tracking-wider">
                <span>Total Orchestrations</span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold font-display text-neutral-900 dark:text-white mt-2 font-mono">
                {liveExecutionsBase.toLocaleString()}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/60 flex items-center justify-between text-xs text-neutral-400">
              <span>All clusters combined</span>
              <span className="text-emerald-500 font-semibold font-mono flex items-center gap-0.5">
                +{(Math.sin(liveExecutionsBase) * 2.1 + 4.2).toFixed(1)}/s
              </span>
            </div>
          </div>

          {/* KPI 2: Cost Saved */}
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-950 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400 text-xs font-bold uppercase tracking-wider">
                <span>Calculated API Savings</span>
                <Sparkles size={14} className="text-amber-500 animate-float" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold font-display text-neutral-900 dark:text-white mt-2 font-mono text-violet-600 dark:text-violet-400">
                ${computedCostSaved}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/60 flex items-center justify-between text-xs text-neutral-400">
              <span>Based on $0.12 avg cost/run</span>
              <span className="text-emerald-500 font-semibold font-mono">100% Offline Save</span>
            </div>
          </div>

          {/* KPI 3: Success Rate */}
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-950 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400 text-xs font-bold uppercase tracking-wider">
                <span>SLA Success Rate</span>
                <CheckCircle2 size={14} className="text-emerald-500" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold font-display text-neutral-900 dark:text-white mt-2 font-mono">
                {successRate.toFixed(2)}%
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/60 flex items-center justify-between text-xs text-neutral-400">
              <span>Failed nodes auto-retry</span>
              <span className="text-emerald-500 font-semibold text-[10px] uppercase font-mono bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">
                RESILIENT
              </span>
            </div>
          </div>

          {/* KPI 4: Average Latency */}
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-950 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400 text-xs font-bold uppercase tracking-wider">
                <span>Internal Network Ping</span>
                <Clock size={14} className="text-violet-500" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold font-display text-neutral-900 dark:text-white mt-2 font-mono">
                {avgResponseTime}ms
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/60 flex items-center justify-between text-xs text-neutral-400">
              <span>Webhook payload parsing</span>
              <span className="text-neutral-400 font-mono font-semibold">Edge Cluster</span>
            </div>
          </div>

        </div>

        {/* 2. HISTORICAL DATA TRENDS (ANALYTICS PANEL WITH CHARTS & CSV EXPORTS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8" id="analytics-scheduler-panels">
          
          {/* LEFT: HISTORICAL TREND INTERACTIVE GRAPH (8 Columns) */}
          <div className="lg:col-span-8 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-950 flex flex-col justify-between">
            
            {/* View Selector Tabs */}
            <div className="flex border-b border-neutral-200/60 dark:border-neutral-800/60 pb-3 mb-4 items-center justify-between">
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setChartView('automation')}
                  className={`text-sm font-extrabold pb-1 transition-all relative cursor-pointer ${
                    chartView === 'automation'
                      ? 'text-violet-600 dark:text-violet-400 border-b-2 border-violet-600 dark:border-violet-400'
                      : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200'
                  }`}
                >
                  Automation History
                </button>
                <button
                  type="button"
                  onClick={() => setChartView('webhooks')}
                  className={`text-sm font-extrabold pb-1 transition-all relative cursor-pointer ${
                    chartView === 'webhooks'
                      ? 'text-violet-600 dark:text-violet-400 border-b-2 border-violet-600 dark:border-violet-400'
                      : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200'
                  }`}
                >
                  Webhook Performance
                </button>
              </div>
              <span className="text-[10px] font-mono text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded font-bold animate-pulse">
                LIVE TELEMETRY
              </span>
            </div>

            {/* Chart Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4">
              
              {/* Dynamic Metric Switcher depending on Tab */}
              {chartView === 'automation' ? (
                <div className="flex flex-wrap gap-2">
                  <button
                    id="metric-btn-executions"
                    onClick={() => setActiveMetric('executions')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeMetric === 'executions'
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'bg-white text-neutral-600 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`}
                  >
                    Orchestrations
                  </button>
                  <button
                    id="metric-btn-cost"
                    onClick={() => setActiveMetric('costSaved')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeMetric === 'costSaved'
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'bg-white text-neutral-600 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`}
                  >
                    Financial Savings ($)
                  </button>
                  <button
                    id="metric-btn-tokens"
                    onClick={() => setActiveMetric('tokenUsage')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeMetric === 'tokenUsage'
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'bg-white text-neutral-600 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`}
                  >
                    Token Ingress
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <button
                    id="webhook-btn-volume"
                    onClick={() => setActiveWebhookMetric('webhookVolume')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeWebhookMetric === 'webhookVolume'
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'bg-white text-neutral-600 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`}
                  >
                    Ingress Volume
                  </button>
                  <button
                    id="webhook-btn-latency"
                    onClick={() => setActiveWebhookMetric('webhookLatency')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeWebhookMetric === 'webhookLatency'
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'bg-white text-neutral-600 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`}
                  >
                    Response Latency (ms)
                  </button>
                  <button
                    id="webhook-btn-success"
                    onClick={() => setActiveWebhookMetric('webhookSuccessRate')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeWebhookMetric === 'webhookSuccessRate'
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'bg-white text-neutral-600 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800'
                    }`}
                  >
                    SLA Success Rate (%)
                  </button>
                </div>
              )}

              {/* Date Filters & Export triggers (Universal) */}
              <div className="flex items-center gap-3">
                <div className="inline-flex rounded-lg bg-white p-0.5 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800">
                  {['7', '30', '90'].map((dRange) => (
                    <button
                      key={dRange}
                      id={`date-btn-${dRange}`}
                      onClick={() => setDateRange(dRange as '7' | '30' | '90')}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                        dateRange === dRange
                          ? 'bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100'
                          : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200'
                      }`}
                    >
                      {dRange}d
                    </button>
                  ))}
                </div>

                <button
                  id="btn-export-report"
                  onClick={handleExportCSV}
                  className="rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100 flex items-center gap-1 cursor-pointer"
                  title="Export currently queried metrics to CSV file"
                >
                  <Download size={12} />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Dynamic Interactive Recharts Canvas Wrapper */}
            <div className="relative w-full h-[260px] bg-white rounded-2xl border border-neutral-200/60 dark:bg-neutral-900/40 dark:border-neutral-800/60 p-4">
              <ResponsiveContainer width="100%" height="100%">
                {chartView === 'automation' ? (
                  <AreaChart data={enhancedMetrics} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={isDark ? 0.35 : 0.20}/>
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke={isDark ? "#262626" : "#e5e5e5"} strokeDasharray="3 3" vertical={false} />
                    <XAxis 
                      dataKey="date" 
                      stroke={isDark ? "#737373" : "#a3a3a3"} 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false} 
                      dy={8}
                    />
                    <YAxis 
                      stroke={isDark ? "#737373" : "#a3a3a3"} 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false} 
                      dx={-4}
                      tickFormatter={(val) => {
                        if (activeMetric === 'executions') return val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val;
                        if (activeMetric === 'costSaved') return `$${val}`;
                        return val >= 1000000 ? `${(val / 1000000).toFixed(1)}M` : `${val / 1000}k`;
                      }}
                    />
                    <Tooltip content={<CustomChartTooltip />} cursor={{ stroke: '#8b5cf6', strokeWidth: 1, strokeDasharray: '3 3' }} />
                    <Area 
                      type="monotone" 
                      dataKey={activeMetric === 'executions' ? 'executions' : activeMetric === 'costSaved' ? 'costSavedUSD' : 'tokenUsage'} 
                      stroke="#8b5cf6" 
                      strokeWidth={2.5}
                      fillOpacity={1} 
                      fill="url(#colorMetric)" 
                      name={activeMetric === 'executions' ? 'executions' : activeMetric === 'costSaved' ? 'costSavedUSD' : 'tokenUsage'}
                    />
                  </AreaChart>
                ) : (
                  <BarChart data={enhancedMetrics} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                    <CartesianGrid stroke={isDark ? "#262626" : "#e5e5e5"} strokeDasharray="3 3" vertical={false} />
                    <XAxis 
                      dataKey="date" 
                      stroke={isDark ? "#737373" : "#a3a3a3"} 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false} 
                      dy={8}
                    />
                    <YAxis 
                      stroke={isDark ? "#737373" : "#a3a3a3"} 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false} 
                      dx={-4}
                      tickFormatter={(val) => {
                        if (activeWebhookMetric === 'webhookVolume') return val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val;
                        if (activeWebhookMetric === 'webhookLatency') return `${val}ms`;
                        return `${val}%`;
                      }}
                      domain={activeWebhookMetric === 'webhookSuccessRate' ? [98, 100] : ['auto', 'auto']}
                    />
                    <Tooltip content={<CustomChartTooltip />} cursor={{ fill: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)' }} />
                    {activeWebhookMetric === 'webhookVolume' ? (
                      <Bar 
                        dataKey="webhookVolume" 
                        fill="#06b6d4" 
                        radius={[4, 4, 0, 0]}
                        name="webhookVolume"
                      />
                    ) : activeWebhookMetric === 'webhookLatency' ? (
                      <Bar 
                        dataKey="webhookLatency" 
                        fill="#ec4899" 
                        radius={[4, 4, 0, 0]}
                        name="webhookLatency"
                      />
                    ) : (
                      <Bar 
                        dataKey="webhookSuccessRate" 
                        fill="#10b981" 
                        radius={[4, 4, 0, 0]}
                        name="webhookSuccessRate"
                      />
                    )}
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>

            {/* Quick Chart Guide footer */}
            <div className="mt-4 text-xs text-neutral-400 flex flex-wrap items-center justify-between gap-4">
              <span>*Hover across data points to view precise coordinates.</span>
              <div className="flex items-center gap-3">
                {chartView === 'automation' ? (
                  <>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px]">
                      <span className="h-2 w-2 rounded-full bg-violet-500"></span>
                      Primary Node
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px]">
                      <span className="h-2 w-2 rounded-full bg-violet-300"></span>
                      Token Bandwidth
                    </span>
                  </>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px]">
                      <span className="h-2 w-2 rounded-full bg-cyan-500"></span>
                      Ingress Volume
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px]">
                      <span className="h-2 w-2 rounded-full bg-pink-500"></span>
                      Edge Latency
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px]">
                      <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                      SLA Success
                    </span>
                  </>
                )}
              </div>
            </div>

          </div>

          {/* RIGHT: THIRD-PARTY CALENDAR MANAGER & DYNAMIC SCHEDULER (4 Columns) */}
          <div className="lg:col-span-4 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-950 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4 border-b border-neutral-200/60 dark:border-neutral-800/60 pb-3">
                <CalendarClock className="text-violet-600 dark:text-violet-400" size={18} />
                <h3 className="text-base font-bold font-display">Calendar Integrations</h3>
              </div>

              {/* 3. CALENDAR CONNECTION ROW GRID */}
              <div className="space-y-2.5 mb-6" id="calendar-links-panel">
                {calendars.map((cal) => (
                  <div 
                    key={cal.id} 
                    className="flex items-center justify-between p-2.5 rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-950 font-bold text-xs uppercase text-neutral-500">
                        {cal.type[0]}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold">{cal.name}</h4>
                        <p className="text-[9px] text-neutral-400 line-clamp-1">{cal.email}</p>
                      </div>
                    </div>

                    <button
                      id={`btn-toggle-cal-${cal.id}`}
                      onClick={() => handleToggleCalendar(cal.id)}
                      className={`text-[10px] px-2.5 py-1 rounded-md font-bold transition-all cursor-pointer ${
                        cal.connected
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900'
                          : 'bg-neutral-100 text-neutral-500 hover:text-neutral-900 border border-neutral-200/60 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200 dark:border-neutral-700'
                      }`}
                    >
                      {cal.connected ? 'LINKED' : 'CONNECT'}
                    </button>
                  </div>
                ))}
              </div>

              {/* DYNAMIC SCHEDULING INTERACTIVE WORKSPACE FORM */}
              <form onSubmit={handleCreateSchedule} className="space-y-3 pt-4 border-t border-neutral-200/60 dark:border-neutral-800/60">
                <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Schedule Node Execution</h4>
                
                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1">
                    Select AI Workflow Core
                  </label>
                  <select
                    id="scheduler-workflow-select"
                    value={selectedWorkflowId}
                    onChange={(e) => setSelectedWorkflowId(e.target.value)}
                    className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs focus:border-violet-500 focus:outline-none dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
                  >
                    {WORKFLOWS.map((wf) => (
                      <option key={wf.id} value={wf.id}>
                        {wf.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1" htmlFor="scheduler-task-title">
                    Custom Title (Optional)
                  </label>
                  <input
                    id="scheduler-task-title"
                    type="text"
                    placeholder="e.g. Daily lead scan cron"
                    value={customTaskTitle}
                    onChange={(e) => setCustomTaskTitle(e.target.value)}
                    className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs focus:border-violet-500 focus:outline-none dark:border-neutral-800 dark:bg-neutral-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1" htmlFor="scheduler-date">
                      Schedule Date
                    </label>
                    <input
                      id="scheduler-date"
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="w-full rounded-lg border border-neutral-200 bg-white px-2 py-1.5 text-xs focus:border-violet-500 focus:outline-none dark:border-neutral-800 dark:bg-neutral-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1" htmlFor="scheduler-time">
                      Execution Time
                    </label>
                    <input
                      id="scheduler-time"
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="w-full rounded-lg border border-neutral-200 bg-white px-2 py-1.5 text-xs focus:border-violet-500 focus:outline-none dark:border-neutral-800 dark:bg-neutral-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1">
                    Select Target Calendar Node
                  </label>
                  <select
                    id="scheduler-calendar-select"
                    value={targetCalendarId}
                    onChange={(e) => setTargetCalendarId(e.target.value)}
                    className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs focus:border-violet-500 focus:outline-none dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
                  >
                    {calendars.map((cal) => (
                      <option key={cal.id} value={cal.id} disabled={!cal.connected}>
                        {cal.name} {!cal.connected && '(Offline)'}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  id="btn-schedule-submit"
                  type="submit"
                  className="w-full rounded-xl bg-violet-600 py-2.5 text-xs font-bold text-white shadow-md hover:bg-violet-700 flex items-center justify-center gap-1.5 transition-colors mt-2 cursor-pointer"
                >
                  <Plus size={13} />
                  <span>Enqueue Calendar Automation</span>
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* 4. ACTIVE ENQUEUED SLOTS & PUSH NOTIFICATION ALERTS ARCHIVE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="schedules-notifications-containers">
          
          {/* LEFT: SCHEDULED RUNS MATRIX CONTAINER */}
          <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="flex items-center justify-between mb-4 border-b border-neutral-200/60 dark:border-neutral-800/60 pb-3">
              <div className="flex items-center gap-2">
                <Clock className="text-violet-600 dark:text-violet-400" size={16} />
                <h3 className="text-base font-bold font-display">Enqueued Crons Slots ({scheduledRuns.length})</h3>
              </div>
              <span className="text-[10px] font-mono text-neutral-400">Cron status check: OK</span>
            </div>

            {scheduledRuns.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center space-y-2">
                <AlertCircle className="text-neutral-300 h-10 w-10" />
                <p className="text-xs text-neutral-400">No scheduled automation runs active.</p>
                <p className="text-[10px] text-neutral-400">Add slots using the Calendar Scheduler core.</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {scheduledRuns.map((run) => {
                  const calendarName = calendars.find(c => c.id === run.calendarId)?.name || 'Local Sync';
                  return (
                    <div 
                      key={run.id} 
                      className="flex items-center justify-between p-3 rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 shadow-sm"
                    >
                      <div>
                        <h4 className="text-xs font-bold flex items-center gap-1.5 text-neutral-900 dark:text-neutral-100">
                          <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-pulse"></span>
                          {run.title}
                        </h4>
                        <div className="flex items-center gap-x-2 flex-wrap text-[10px] text-neutral-400 mt-1">
                          <span className="font-mono bg-neutral-100 dark:bg-neutral-950 px-1 py-0.5 rounded font-semibold text-neutral-500">
                            {run.date} @ {run.time}
                          </span>
                          <span>|</span>
                          <span>Slot: {calendarName}</span>
                        </div>
                      </div>

                      <button
                        id={`btn-delete-schedule-${run.id}`}
                        onClick={() => handleDeleteSchedule(run.id, run.title)}
                        className="p-1.5 rounded-lg text-neutral-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/40 dark:hover:text-red-400 transition-colors cursor-pointer"
                        title="Dismount Scheduled Workflow Node"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT: NOTIFICATION CENTER DRAWER ARCHIVE */}
          <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="flex items-center justify-between mb-4 border-b border-neutral-200/60 dark:border-neutral-800/60 pb-3">
              <div className="flex items-center gap-2">
                <Bell className="text-violet-600 dark:text-violet-400" size={16} />
                <h3 className="text-base font-bold font-display">System Alerts Log ({notifications.length})</h3>
              </div>
              
              {notifications.length > 0 && (
                <button
                  id="btn-clear-notifications"
                  onClick={handleClearNotifications}
                  className="text-[10px] font-bold text-red-500 hover:text-red-600 hover:underline transition-colors flex items-center gap-0.5 cursor-pointer"
                >
                  <Trash2 size={10} />
                  <span>Clear Logs</span>
                </button>
              )}
            </div>

            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center space-y-2">
                <CheckCircle2 className="text-emerald-500 h-10 w-10 animate-float" />
                <p className="text-xs text-neutral-400">All systems green. Logs flushed cleanly.</p>
                <p className="text-[10px] text-neutral-400">Simulation events generate automatic push alert logs.</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {notifications.map((notif) => (
                  <div 
                    key={notif.id} 
                    className={`p-3 rounded-xl border flex items-start gap-3 shadow-sm ${
                      notif.type === 'success' 
                        ? 'border-emerald-100 bg-emerald-50/20 dark:border-emerald-950/30' 
                        : notif.type === 'warning'
                        ? 'border-amber-100 bg-amber-50/20 dark:border-amber-950/30'
                        : 'border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
                      {notif.type === 'success' ? (
                        <Check size={10} className="text-emerald-500" />
                      ) : notif.type === 'warning' ? (
                        <AlertCircle size={10} className="text-amber-500" />
                      ) : (
                        <Info size={10} className="text-violet-500" />
                      )}
                    </span>
                    
                    <div className="flex-1 space-y-0.5">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">{notif.title}</h4>
                        <span className="text-[9px] text-neutral-400 font-mono">{notif.timestamp}</span>
                      </div>
                      <p className="text-[10px] text-neutral-500 dark:text-neutral-400 leading-relaxed">{notif.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </>
    ) : (
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* CLIENT GREETING BANNER */}
        <div className="rounded-3xl border border-neutral-200 bg-gradient-to-r from-violet-500/10 via-transparent to-cyan-500/10 p-6 dark:border-neutral-800 dark:bg-neutral-950/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                Live TLS 1.3 Secure Connection
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-display tracking-tight text-neutral-900 dark:text-white">
              Welcome to your Client Portal, {userSession.isLoggedIn ? userSession.name : 'Enterprise Partner'}
            </h3>
            <p className="text-xs text-neutral-400 font-mono">
              Account ID: <span className="text-violet-500 font-bold">NX-CLIENT-88204-LIVE</span> • Current SLA Target: <span className="text-cyan-500 font-bold">Platinum Tier-1 (99.90%)</span>
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-neutral-400 font-mono">Current IP Proxy:</span>
            <span className="text-xs font-mono font-bold bg-neutral-100 dark:bg-neutral-900 px-2.5 py-1 rounded-xl">0.0.0.0:3000</span>
          </div>
        </div>

        {/* CLIENT KPI WIDGETS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Client Widget 1: Quota */}
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-950 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400 text-xs font-bold uppercase tracking-wider">
                <span>Monthly Ingress Budget</span>
                <Activity size={13} className="text-violet-500" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold font-display text-neutral-900 dark:text-white mt-2 font-mono">
                {clientUsageCount.toLocaleString()} <span className="text-xs text-neutral-400 font-normal">/ 10,000 runs</span>
              </p>
            </div>
            <div className="mt-4 space-y-2">
              <div className="w-full bg-neutral-200 dark:bg-neutral-800 rounded-full h-1.5 overflow-hidden">
                <div className="bg-violet-600 h-1.5 rounded-full transition-all duration-300" style={{ width: `${(clientUsageCount / 10000) * 100}%` }}></div>
              </div>
              <div className="flex justify-between text-[10px] text-neutral-400">
                <span>{((clientUsageCount / 10000) * 100).toFixed(1)}% consumed</span>
                <span>Reset in 4 days</span>
              </div>
            </div>
          </div>

          {/* Client Widget 2: SLA Success Rate */}
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-950 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400 text-xs font-bold uppercase tracking-wider">
                <span>Active SLA success</span>
                <CheckCircle2 size={13} className="text-emerald-500" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold font-display text-neutral-900 dark:text-white mt-2 font-mono text-emerald-500">
                {successRate.toFixed(2)}%
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/60 flex items-center justify-between text-[10px] text-neutral-400">
              <span>Contractual Target: 99.90%</span>
              <span className="text-emerald-500 font-bold bg-emerald-50 dark:bg-emerald-950/30 px-1.5 py-0.5 rounded font-mono uppercase">
                Compliant
              </span>
            </div>
          </div>

          {/* Client Widget 3: Response Latency */}
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-950 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400 text-xs font-bold uppercase tracking-wider">
                <span>Inbound Ping Latency</span>
                <Clock size={13} className="text-cyan-500" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold font-display text-neutral-900 dark:text-white mt-2 font-mono">
                {avgResponseTime}ms
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/60 flex items-center justify-between text-[10px] text-neutral-400">
              <span>Avg Parsing Overhead: 4ms</span>
              <span className="text-neutral-400 font-mono">Edge Optimized</span>
            </div>
          </div>

          {/* Client Widget 4: Billing Cycle */}
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-950 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between text-neutral-500 dark:text-neutral-400 text-xs font-bold uppercase tracking-wider">
                <span>Contract terms</span>
                <FileText size={13} className="text-amber-500" />
              </div>
              <p className="text-xl sm:text-2xl font-black font-display text-neutral-900 dark:text-white mt-2 font-mono">
                Active Platinum
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/60 flex items-center justify-between text-[10px] text-neutral-400">
              <span>Renewal: July 20, 2026</span>
              <span className="text-amber-500 font-semibold uppercase font-mono bg-amber-50 dark:bg-amber-950/40 px-1.5 py-0.5 rounded">
                PAID
              </span>
            </div>
          </div>
        </div>

        {/* TWO COLUMN CLIENT TOOLS HUB */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: WEBHOOK SANDBOX WEBHOOK TESTER (7 Columns) */}
          <div className="lg:col-span-7 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-950 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-neutral-200/60 dark:border-neutral-800/60 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <Send className="text-violet-600 dark:text-violet-400" size={16} />
                  <h3 className="text-base font-bold font-display">Ingress Webhook Simulator</h3>
                </div>
                <span className="text-[10px] font-mono bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300 px-2 py-0.5 rounded font-extrabold uppercase">
                  POST /api/webhook
                </span>
              </div>

              <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4 leading-relaxed">
                Simulate live production traffic into your cluster endpoints. Submit a sample payload to dynamically test SLA parsing and increment your metrics below.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase text-neutral-400 mb-1.5">JSON Payload</label>
                  <textarea
                    rows={5}
                    value={clientWebhookPayload}
                    onChange={(e) => setClientWebhookPayload(e.target.value)}
                    className="w-full font-mono text-xs rounded-xl border border-neutral-200 bg-white p-3.5 focus:border-violet-500 focus:outline-none dark:border-neutral-800 dark:bg-neutral-900"
                  />
                </div>

                <button
                  onClick={() => {
                    setIsSendingWebhook(true);
                    setTimeout(() => {
                      setIsSendingWebhook(false);
                      setClientUsageCount(prev => Math.min(10000, prev + 1));
                      onTriggerToast(
                        'Webhook Telemetry Recorded!', 
                        'Inbound client payload compiled, authenticated, and parsed in 18ms.', 
                        'success'
                      );
                      // Append Client notification
                      const newLog: NotificationLog = {
                        id: `nt_client_${Date.now()}`,
                        title: 'Webhook Simulated',
                        message: `Client authenticated event processed successfully. SLA intact.`,
                        type: 'success',
                        timestamp: 'Just now'
                      };
                      setNotifications(prev => [newLog, ...prev]);
                    }, 1200);
                  }}
                  disabled={isSendingWebhook}
                  className="w-full rounded-xl bg-violet-600 hover:bg-violet-700 text-white py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw size={13} className={isSendingWebhook ? 'animate-spin' : ''} />
                  {isSendingWebhook ? 'Processing Payload Handshake...' : 'Fire Sandbox Webhook'}
                </button>
              </div>
            </div>

            <div className="border-t border-neutral-200/60 dark:border-neutral-800/60 mt-6 pt-3 flex items-center justify-between text-[10px] text-neutral-400">
              <span>*Tested requests instantly trigger live graph shifts</span>
              <span className="flex items-center gap-1 text-emerald-500 font-semibold font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Endpoint: live
              </span>
            </div>
          </div>

          {/* RIGHT: SECURITY CREDENTIALS & BILLING HUBS (5 Columns) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* API KEYS MANAGER */}
            <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-950">
              <div className="flex items-center gap-2 mb-3 border-b border-neutral-200/60 dark:border-neutral-800/60 pb-2">
                <Key size={16} className="text-violet-600 dark:text-violet-400" />
                <h3 className="text-sm font-bold font-display uppercase tracking-wider">Credentials Security</h3>
              </div>

              <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4 leading-relaxed">
                Use your secure client authentication key to authorize API gateway nodes. Keep this key confidential.
              </p>

              <div className="space-y-4">
                <div className="bg-white border border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800 rounded-xl p-3 flex items-center justify-between">
                  <span className="text-[11px] font-mono truncate mr-2 max-w-[200px] text-neutral-700 dark:text-neutral-300">
                    {clientToken}
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(clientToken);
                      setCopiedKey(true);
                      onTriggerToast('Client Token Copied', 'Paste this token inside your request headers.', 'success');
                      setTimeout(() => setCopiedKey(false), 2000);
                    }}
                    className="p-1.5 rounded bg-neutral-50 border border-neutral-200 hover:bg-neutral-100 dark:bg-neutral-800 dark:border-neutral-700 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
                    title="Copy API Key"
                  >
                    {copiedKey ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                  </button>
                </div>

                <button
                  onClick={() => {
                    setIsRotatingToken(true);
                    setTimeout(() => {
                      setIsRotatingToken(false);
                      const hex = Array.from({length: 8}, () => Math.floor(Math.random()*16).toString(16)).join('');
                      setClientToken(`sk_live_nexus_7294_${hex}`);
                      onTriggerToast('Client Token Rotated', 'Old credential revoked. New API gateway handshake token issued.', 'info');
                    }, 1000);
                  }}
                  disabled={isRotatingToken}
                  className="w-full rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 py-2 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw size={12} className={isRotatingToken ? 'animate-spin' : ''} />
                  {isRotatingToken ? 'Rotating Handshake Key...' : 'Rotate Secure Key'}
                </button>
              </div>
            </div>

            {/* STATEMENTS & AGREEMENTS HUB */}
            <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-950">
              <div className="flex items-center gap-2 mb-3 border-b border-neutral-200/60 dark:border-neutral-800/60 pb-2">
                <FileText size={16} className="text-violet-600 dark:text-violet-400" />
                <h3 className="text-sm font-bold font-display uppercase tracking-wider">Billing & SLA Statements</h3>
              </div>

              <div className="space-y-2.5">
                {[
                  { id: 'doc_1', name: 'June 2026 Usage Statement', size: '142 KB', type: 'Invoice' },
                  { id: 'doc_2', name: 'Service SLA Level Agreement (V2)', size: '2.4 MB', type: 'SLA' },
                  { id: 'doc_3', name: 'Integration Certificate (TLS)', size: '18 KB', type: 'Cert' }
                ].map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-2 rounded-xl bg-white border border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800">
                    <div className="flex items-center gap-2">
                      <div className="p-1 rounded bg-violet-100 dark:bg-violet-950 text-violet-600 dark:text-violet-400">
                        <FileText size={12} />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-neutral-800 dark:text-neutral-100">{doc.name}</p>
                        <p className="text-[9px] text-neutral-400 font-mono">{doc.type} • {doc.size}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setDownloadingDocId(doc.id);
                        setTimeout(() => {
                          setDownloadingDocId(null);
                          onTriggerToast('Document Downloaded', `Successfully retrieved "${doc.name}".`, 'success');
                        }, 1000);
                      }}
                      disabled={downloadingDocId !== null}
                      className="p-1 rounded hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-500 cursor-pointer"
                      title="Download document statement"
                    >
                      <Download size={12} className={downloadingDocId === doc.id ? 'animate-bounce text-violet-500' : ''} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    )}

      </div>
    </section>
  );
}
