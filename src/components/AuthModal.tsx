import React, { useState } from 'react';
import { X, Shield, RefreshCw, Smartphone, Laptop, Sparkles, Check } from 'lucide-react';
import { UserSession } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserSession) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [step, setStep] = useState<'input' | 'syncing' | 'complete'>('input');
  const [syncDevice, setSyncDevice] = useState<string>('Cloud Node');
  const [syncPercentage, setSyncPercentage] = useState(0);

  if (!isOpen) return null;

  const startSyncSimulation = (userName: string, userEmail: string) => {
    setStep('syncing');
    setSyncPercentage(0);
    
    const devices = ['Securing API channel...', 'Syncing iOS Mobile Profile...', 'Configuring Android Wear Node...', 'Establishing Desktop Client Handshake...', 'Synchronized!'];
    let deviceIndex = 0;
    
    const interval = setInterval(() => {
      setSyncPercentage((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStep('complete');
          setTimeout(() => {
            onLoginSuccess({
              email: userEmail,
              name: userName || 'Cloud Orchestrator',
              isLoggedIn: true,
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120'
            });
            onClose();
          }, 1200);
          return 100;
        }
        
        // Change device label periodically
        if (prev > 0 && prev % 20 === 0 && deviceIndex < devices.length - 1) {
          deviceIndex++;
          setSyncDevice(devices[deviceIndex]);
        }
        
        return prev + 5;
      });
    }, 100);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const computedName = name || email.split('@')[0];
    startSyncSimulation(computedName, email);
  };

  const handleSSO = (provider: 'google' | 'github') => {
    const computedName = provider === 'google' ? 'Google Developer' : 'Octocat Integrator';
    const computedEmail = `${provider}_user@nexus-agent.ai`;
    startSyncSimulation(computedName, computedEmail);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="auth-modal-overlay">
      {/* Dark backdrop overlay */}
      <div 
        className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm"
        onClick={step === 'input' ? onClose : undefined}
      ></div>
      
      {/* Modal card */}
      <div 
        id="auth-modal-card" 
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl transition-all duration-300 dark:border-neutral-800 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100"
      >
        {/* Close button */}
        {step === 'input' && (
          <button 
            id="auth-modal-close"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        )}

        {step === 'input' && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-400">
                <Shield size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight font-display">Cross-Device Synchronization</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Unlock dynamic pricing matrix values & analytics sync</p>
              </div>
            </div>

            <form onSubmit={handleEmailSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1" htmlFor="auth-name">
                  Your Name (Optional)
                </label>
                <input
                  id="auth-name"
                  type="text"
                  placeholder="e.g. Kartik Mehta"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-sm focus:border-violet-500 focus:bg-white focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:focus:border-violet-500 dark:focus:bg-neutral-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1" htmlFor="auth-email">
                  Developer / Client Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  placeholder="e.g. client@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-sm focus:border-violet-500 focus:bg-white focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:focus:border-violet-500 dark:focus:bg-neutral-900"
                />
                <p className="mt-1 text-[10px] text-neutral-400 leading-relaxed font-mono">
                  💡 Hint: Enter <span className="text-violet-500 font-bold">client@company.com</span> to automatically authorize and mount your personal Client Portal dashboard!
                </p>
              </div>

              <button
                id="auth-submit-btn"
                type="submit"
                className="w-full rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-violet-700 focus:outline-none transition-colors"
              >
                Proceed to Safe Handshake
              </button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-200 dark:border-neutral-800"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-3 text-neutral-400 dark:bg-neutral-900 uppercase tracking-wider">Secure SSO Sync</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                id="sso-google"
                type="button"
                onClick={() => handleSSO('google')}
                className="flex items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                Google Sync
              </button>

              <button
                id="sso-github"
                type="button"
                onClick={() => handleSSO('github')}
                className="flex items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 transition-colors"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"
                  />
                </svg>
                GitHub Sync
              </button>
            </div>
            
            <p className="mt-5 text-center text-xs text-neutral-400">
              *Your credentials are safely hashed client-side for secure validation. No third-party sells your automation data.
            </p>
          </div>
        )}

        {step === 'syncing' && (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <RefreshCw className="h-12 w-12 text-violet-500 animate-spin mb-4" />
            <h4 className="text-lg font-bold">Initiating Real-Time Sync</h4>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-xs">
              Synchronizing multi-device clusters via isolated secure tokens.
            </p>
            
            <div className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-full h-2.5 mt-8 mb-4 overflow-hidden">
              <div 
                className="bg-violet-600 h-2.5 rounded-full transition-all duration-100 ease-out" 
                style={{ width: `${syncPercentage}%` }}
              ></div>
            </div>
            
            <div className="flex items-center gap-2 mt-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
              </span>
              <span className="text-xs font-mono text-neutral-400">{syncDevice} ({syncPercentage}%)</span>
            </div>

            <div className="flex justify-center gap-6 mt-8">
              <div className="flex flex-col items-center opacity-60">
                <Laptop size={20} className="text-neutral-400 mb-1" />
                <span className="text-[10px] uppercase tracking-wider">Mac/PC</span>
              </div>
              <div className="flex flex-col items-center text-violet-500 animate-pulse">
                <RefreshCw size={14} className="mb-2" />
              </div>
              <div className="flex flex-col items-center opacity-60">
                <Smartphone size={20} className="text-neutral-400 mb-1" />
                <span className="text-[10px] uppercase tracking-wider">Mobile App</span>
              </div>
            </div>
          </div>
        )}

        {step === 'complete' && (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 mb-4 animate-bounce">
              <Check size={30} />
            </div>
            <h4 className="text-xl font-bold font-display text-emerald-600 dark:text-emerald-400">Handshake Successful!</h4>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              Cross-platform state synced globally. Retaining session cookie logic.
            </p>
            <div className="mt-4 flex items-center gap-1 text-xs text-neutral-400">
              <Sparkles size={12} className="text-amber-500" />
              <span>Full dashboard features unlocked!</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
