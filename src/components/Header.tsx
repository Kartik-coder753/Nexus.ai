import { 
  Sun, Moon, Link as LinkIcon, RefreshCw, LogOut, Cpu, 
  Smartphone, Laptop, Server, Check, Plus, AlertCircle, ShieldAlert
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { UserSession } from '../types';

interface SyncedDevice {
  id: string;
  name: string;
  type: 'laptop' | 'phone' | 'server';
  status: 'active' | 'offline';
  ping: number;
  lastSync: string;
  isSyncing?: boolean;
}

interface HeaderProps {
  userSession: UserSession;
  onOpenAuth: () => void;
  onLogout: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onTriggerToast?: (title: string, message: string, type: 'success' | 'warning' | 'info') => void;
}

export default function Header({ 
  userSession, 
  onOpenAuth, 
  onLogout, 
  isDark, 
  onToggleTheme,
  onTriggerToast 
}: HeaderProps) {
  const [showDevices, setShowDevices] = useState(false);
  const [isPairingModalOpen, setIsPairingModalOpen] = useState(false);
  const [pairingCode, setPairingCode] = useState('NX-7749-W');
  const [isGeneratingPairing, setIsGeneratingPairing] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [deviceList, setDeviceList] = useState<SyncedDevice[]>([
    { id: 'dev_1', name: 'Nexus Cloud Console', type: 'laptop', status: 'active', ping: 12, lastSync: 'Just now' },
    { id: 'dev_2', name: 'iPhone 15 Mobile Node', type: 'phone', status: 'active', ping: 26, lastSync: '3s ago' },
    { id: 'dev_3', name: 'Edge Daemon Gateway', type: 'server', status: 'active', ping: 6, lastSync: '12s ago' }
  ]);

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDevices(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSyncDevice = (id: string) => {
    setDeviceList(prev => prev.map(d => d.id === id ? { ...d, isSyncing: true } : d));
    
    setTimeout(() => {
      const newPing = Math.floor(Math.random() * 22) + 5;
      setDeviceList(prev => prev.map(d => d.id === id ? { 
        ...d, 
        isSyncing: false, 
        ping: newPing, 
        lastSync: 'Just now',
        status: 'active'
      } : d));
      
      const device = deviceList.find(d => d.id === id);
      if (onTriggerToast && device) {
        onTriggerToast(
          'Node Re-synchronized', 
          `Device "${device.name}" validated handshakes with ${newPing}ms latency response.`, 
          'success'
        );
      }
    }, 1000);
  };

  const toggleDeviceStatus = (id: string) => {
    setDeviceList(prev => prev.map(d => {
      if (d.id === id) {
        const nextStatus = d.status === 'active' ? 'offline' : 'active';
        if (onTriggerToast) {
          onTriggerToast(
            nextStatus === 'active' ? 'Node Connected' : 'Node Disconnected',
            `State tracking for "${d.name}" is now ${nextStatus === 'active' ? 'live' : 'inactive'}.`,
            nextStatus === 'active' ? 'success' : 'warning'
          );
        }
        return { 
          ...d, 
          status: nextStatus,
          ping: nextStatus === 'active' ? Math.floor(Math.random() * 20) + 8 : 0,
          lastSync: nextStatus === 'active' ? 'Just now' : 'Disconnected'
        };
      }
      return d;
    }));
  };

  const handleSyncAllDevices = () => {
    setDeviceList(prev => prev.map(d => d.status === 'active' ? { ...d, isSyncing: true } : d));
    
    setTimeout(() => {
      setDeviceList(prev => prev.map(d => d.status === 'active' ? { 
        ...d, 
        isSyncing: false, 
        ping: Math.floor(Math.random() * 15) + 4, 
        lastSync: 'Just now' 
      } : d));
      if (onTriggerToast) {
        onTriggerToast('Global Cluster Synced', 'Successfully refreshed connection security tunnels for all active nodes.', 'success');
      }
    }, 1200);
  };

  const generateNewPairingCode = () => {
    setIsGeneratingPairing(true);
    setTimeout(() => {
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const num1 = Math.floor(1000 + Math.random() * 9000);
      const char = letters[Math.floor(Math.random() * letters.length)];
      setPairingCode(`NX-${num1}-${char}`);
      setIsGeneratingPairing(false);
      if (onTriggerToast) {
        onTriggerToast('Pairing Token Rotated', 'Secure terminal access token rotated successfully.', 'info');
      }
    }, 8000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/85 backdrop-blur-md transition-all dark:border-neutral-800 dark:bg-neutral-900/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="flex cursor-pointer items-center gap-2"
          id="header-logo"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white shadow-md shadow-violet-500/20">
            <Cpu size={20} className="animate-pulse" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
            NEXUS<span className="text-violet-600 dark:text-violet-400 font-medium">.AI</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600 dark:text-neutral-300">
          <button 
            id="nav-features"
            onClick={() => scrollToSection('features')} 
            className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer"
          >
            Capabilities
          </button>
          <button 
            id="nav-demo"
            onClick={() => scrollToSection('demo-dashboard')} 
            className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer flex items-center gap-1"
          >
            Live Demo
            <span className="rounded bg-violet-100 px-1.5 py-0.5 text-[9px] font-semibold text-violet-600 dark:bg-violet-950 dark:text-violet-400 uppercase">
              Interact
            </span>
          </button>
          <button 
            id="nav-pricing"
            onClick={() => scrollToSection('pricing')} 
            className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer"
          >
            Pricing Matrix
          </button>
          <button 
            id="nav-testimonials"
            onClick={() => scrollToSection('testimonials')} 
            className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer"
          >
            Social Proof
          </button>
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle Button */}
          <button
            id="theme-toggle-btn"
            onClick={onToggleTheme}
            className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-200 transition-all duration-300"
            aria-label="Toggle theme color mode"
          >
            {isDark ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
          </button>

          {/* Authentication & Device Controls */}
          {userSession.isLoggedIn ? (
            <div className="relative" ref={dropdownRef}>
              <div 
                onClick={() => setShowDevices(!showDevices)}
                className="flex items-center gap-3 bg-neutral-50 px-3 py-1.5 rounded-xl border border-neutral-200 dark:bg-neutral-950 dark:border-neutral-800 cursor-pointer hover:border-violet-400 dark:hover:border-violet-600 transition-all select-none" 
                id="header-user-badge"
              >
                {/* Sync Status Ring */}
                <div className="relative">
                  <img 
                    src={userSession.avatar || ''} 
                    alt={userSession.name || 'User'} 
                    className="h-7 w-7 rounded-full object-cover ring-2 ring-violet-500"
                  />
                  <span className="absolute bottom-0 right-0 block h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-neutral-900 animate-pulse"></span>
                </div>
                
                <div className="hidden lg:block text-left">
                  <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 line-clamp-1">{userSession.name}</p>
                  <div className="flex items-center gap-1 text-[9px] font-mono text-emerald-500">
                    <RefreshCw size={8} className="animate-spin-slow" />
                    <span>Manage Sync ({deviceList.filter(d => d.status === 'active').length}/3 Live)</span>
                  </div>
                </div>

                <button
                  id="header-logout-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onLogout();
                  }}
                  className="rounded p-1 text-neutral-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                  title="Disconnect synchronization session"
                >
                  <LogOut size={14} />
                </button>
              </div>

              {/* Connected Devices Interactive Popover Dropdown */}
              {showDevices && (
                <div 
                  id="devices-dropdown-panel"
                  className="absolute right-0 top-12 mt-2 w-80 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xl dark:border-neutral-800 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-2 mb-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Sync Device Center
                    </h4>
                    <button 
                      onClick={handleSyncAllDevices}
                      className="text-[10px] font-mono font-extrabold text-violet-500 hover:text-violet-600 flex items-center gap-1"
                    >
                      <RefreshCw size={10} className="animate-spin-slow" />
                      Re-Sync All
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {deviceList.map((device) => {
                      const DeviceIcon = device.type === 'laptop' ? Laptop : device.type === 'phone' ? Smartphone : Server;
                      const isActive = device.status === 'active';
                      return (
                        <div 
                          key={device.id} 
                          className={`flex items-center justify-between p-2 rounded-xl border text-left transition-all ${
                            isActive 
                              ? 'bg-neutral-50/70 border-neutral-200 dark:bg-neutral-900/60 dark:border-neutral-800' 
                              : 'bg-neutral-100/30 border-neutral-200/50 opacity-60 dark:bg-neutral-950/20 dark:border-neutral-800/40'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className={`p-1.5 rounded-lg ${isActive ? 'bg-violet-100 text-violet-600 dark:bg-violet-950 dark:text-violet-400' : 'bg-neutral-100 text-neutral-400 dark:bg-neutral-900'}`}>
                              <DeviceIcon size={14} />
                            </div>
                            <div>
                              <p className="text-xs font-bold">{device.name}</p>
                              <p className="text-[9px] font-mono text-neutral-400 flex items-center gap-1.5">
                                <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                {isActive ? `${device.ping}ms ping • ${device.lastSync}` : 'Offline'}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5">
                            {isActive && (
                              <button 
                                onClick={() => handleSyncDevice(device.id)}
                                disabled={device.isSyncing}
                                className="p-1 rounded hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-500 dark:text-neutral-400"
                                title="Synchronize node manually"
                              >
                                <RefreshCw size={11} className={device.isSyncing ? 'animate-spin text-violet-500' : ''} />
                              </button>
                            )}
                            <button
                              onClick={() => toggleDeviceStatus(device.id)}
                              className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider transition-colors ${
                                isActive 
                                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 hover:bg-red-100 hover:text-red-700 dark:hover:bg-red-950/40 dark:hover:text-red-400' 
                                  : 'bg-neutral-200 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400 hover:bg-emerald-100 hover:text-emerald-700'
                              }`}
                            >
                              {isActive ? 'Live' : 'Connect'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t border-neutral-100 dark:border-neutral-800 mt-3 pt-3 flex flex-col gap-2">
                    <button
                      onClick={() => setIsPairingModalOpen(true)}
                      className="w-full rounded-xl bg-violet-600 hover:bg-violet-700 text-white py-1.5 text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-colors"
                    >
                      <Plus size={11} />
                      Pair New Cluster Node
                    </button>
                    <p className="text-[9px] font-mono text-neutral-400 text-center">
                      Security handshakes enforce client-side TLS certificates.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              id="header-auth-btn"
              onClick={onOpenAuth}
              className="relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-violet-500/15 transition-all hover:bg-violet-700 hover:shadow-violet-500/25 active:scale-95 cursor-pointer"
            >
              <RefreshCw size={13} className="animate-spin" style={{ animationDuration: '6s' }} />
              <span>Sync Devices</span>
            </button>
          )}
        </div>
      </div>

      {/* Pairing Terminal modal overlay */}
      {isPairingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm" onClick={() => setIsPairingModalOpen(false)}></div>
          <div className="relative w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 z-10 shadow-2xl">
            <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
              Node Pairing terminal
            </h4>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4">
              Enter this secure handshake token on your mobile companion or terminal CLI application to securely pair with this project environment.
            </p>

            <div className="bg-neutral-50 border border-neutral-200/80 rounded-xl p-3.5 flex items-center justify-between dark:bg-neutral-950 dark:border-neutral-800/80">
              <div>
                <span className="text-[9px] uppercase font-mono tracking-widest text-neutral-400 block mb-0.5">Secure OTP Token</span>
                <span className="text-xl font-mono font-black text-violet-600 dark:text-violet-400 tracking-wider">
                  {pairingCode}
                </span>
              </div>
              <button
                onClick={generateNewPairingCode}
                disabled={isGeneratingPairing}
                className="p-2 rounded-lg bg-white border border-neutral-200 hover:bg-neutral-50 dark:bg-neutral-900 dark:border-neutral-800 dark:hover:bg-neutral-800 transition-colors"
                title="Rotate otp token"
              >
                <RefreshCw size={13} className={isGeneratingPairing ? 'animate-spin text-violet-500' : ''} />
              </button>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => {
                  setIsPairingModalOpen(false);
                  if (onTriggerToast) {
                    onTriggerToast('Simulated Pairing Code Copied', 'Paste this token inside your mobile app or CLI terminal to establish connection.', 'success');
                  }
                }}
                className="flex-1 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold py-2 transition-colors"
              >
                Copy & Close
              </button>
              <button
                onClick={() => setIsPairingModalOpen(false)}
                className="px-3 rounded-xl border border-neutral-200 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-800 text-xs text-neutral-500 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

