import { useState, useEffect } from 'react';
import { UserSession } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import DashboardDemo from './components/DashboardDemo';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import NotificationCenter, { ToastMessage } from './components/NotificationCenter';

export default function App() {
  // Theme Management
  const [isDark, setIsDark] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : true; // Default to sleek dark mode
  });

  // User Authentication State
  const [userSession, setUserSession] = useState<UserSession>({
    email: null,
    name: null,
    isLoggedIn: false,
    avatar: null,
  });

  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Simulated metrics triggers
  const [simulatedExecutionCount, setSimulatedExecutionCount] = useState(0);

  // Active Deployed Nodes State
  const [deployedNodes, setDeployedNodes] = useState<{ [key: string]: 'inactive' | 'deploying' | 'active' }>({
    starter: 'inactive',
    professional: 'inactive',
    enterprise: 'inactive'
  });

  // Alert Toasts state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Synchronize HTML Root Class for Tailwind Dark Mode
  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Handle toast notifications
  const triggerToast = (title: string, message: string, type: 'success' | 'warning' | 'info') => {
    const newToast: ToastMessage = {
      id: `toast_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      title,
      message,
      type,
    };
    setToasts((prev) => [newToast, ...prev]);

    // Auto dismiss after 4.5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4500);
  };

  const handleDeployNode = (tierId: string, action?: 'deploy' | 'dismount') => {
    if (action === 'dismount' || deployedNodes[tierId] === 'active') {
      setDeployedNodes((prev) => ({
        ...prev,
        [tierId]: 'inactive'
      }));
      triggerToast(
        'Cluster Node Offline',
        `Shut down sequence complete for ${tierId === 'starter' ? 'Starter Node' : tierId === 'professional' ? 'Production Engine' : 'Hyper-Scale Cluster'}.`,
        'info'
      );
      return;
    }

    // Auto log in if not logged in
    if (!userSession.isLoggedIn) {
      setUserSession({
        email: 'developer.guest@nexus.io',
        name: 'Guest Developer',
        isLoggedIn: true,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120'
      });
      triggerToast(
        'Guest Profile Activated',
        'Automatically established guest session for virtual sandbox rendering!',
        'success'
      );
    }

    setDeployedNodes((prev) => ({
      ...prev,
      [tierId]: 'deploying'
    }));

    triggerToast(
      'Node Deployment Initialized',
      `Spinning up remote instances for ${tierId === 'starter' ? 'Starter Node' : tierId === 'professional' ? 'Production Engine' : 'Hyper-Scale Cluster'}...`,
      'info'
    );

    // Turn live in 2 seconds
    setTimeout(() => {
      setDeployedNodes((prev) => {
        if (prev[tierId] === 'deploying') {
          triggerToast(
            'Node Cluster Online',
            `${tierId === 'starter' ? 'Starter Node' : tierId === 'professional' ? 'Production Engine' : 'Hyper-Scale Cluster'} is now live, healthy, and parsing webhooks.`,
            'success'
          );
          return {
            ...prev,
            [tierId]: 'active'
          };
        }
        return prev;
      });
    }, 2000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleLoginSuccess = (user: UserSession) => {
    setUserSession(user);
    triggerToast(
      'Cloud Profile Synced',
      `Welcome back, ${user.name || 'Developer'}. Multi-device nodes have validated your security credentials successfully!`,
      'success'
    );
  };

  const handleLogout = () => {
    setUserSession({
      email: null,
      name: null,
      isLoggedIn: false,
      avatar: null,
    });
    triggerToast(
      'Node Cluster Offline',
      'Local authentication session dismounted. Secured sandbox session terminated safely.',
      'info'
    );
  };

  // Callback when a user clicks 'Simulate Automation Run' in the Hero card
  const handleWorkflowExecutionSimulated = () => {
    setSimulatedExecutionCount((prev) => prev + 1);
    triggerToast(
      'Live Webhook Fired!',
      'Inbound payload parsed in 42ms. Active KPI Summary values incremented instantly on dashboard.',
      'success'
    );
  };

  return (
    <div className="min-h-screen bg-white transition-colors duration-300 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
      
      {/* Premium Header */}
      <Header
        userSession={userSession}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onTriggerToast={triggerToast}
      />

      {/* Main Sections */}
      <main>
        {/* Hero & Sandbox Workspaces */}
        <Hero 
          onWorkflowExecutionSimulated={handleWorkflowExecutionSimulated}
          onOpenAuth={() => setIsAuthOpen(true)}
        />

        {/* Technical Features Bento-Grid */}
        <Features />

        {/* Live Product Demo & Operations Dashboards */}
        <DashboardDemo
          userSession={userSession}
          onOpenAuth={() => setIsAuthOpen(true)}
          isDark={isDark}
          onTriggerToast={triggerToast}
          simulatedExecutionCount={simulatedExecutionCount}
          deployedNodes={deployedNodes}
          onDeployNode={handleDeployNode}
        />

        {/* Pricing Matrix & Currency Switcher */}
        <Pricing
          userSession={userSession}
          onOpenAuth={() => setIsAuthOpen(true)}
          deployedNodes={deployedNodes}
          onDeployNode={handleDeployNode}
          onTriggerToast={triggerToast}
        />

        {/* Social Proof Consensus Grid */}
        <Testimonials />
      </main>

      {/* Custom footer */}
      <Footer onTriggerToast={triggerToast} />

      {/* Auth / Synchronization Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Over-the-air Push Notification Center Toast popups */}
      <NotificationCenter toasts={toasts} onDismiss={dismissToast} />

    </div>
  );
}
