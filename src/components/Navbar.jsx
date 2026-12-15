import React from 'react';
import { 
  Video, 
  Search, 
  BarChart2, 
  Sparkles, 
  ShieldCheck, 
  Plus, 
  Globe, 
  Clock,
  Radio,
  Sliders,
  ChevronDown
} from 'lucide-react';
import { CURRENT_USER } from '../mock/meetingData';

export default function Navbar({ currentView, setCurrentView, onNewInstantMeeting, isInCall }) {
  const navItems = [
    {
      id: 'dashboard',
      label: 'Hub & Smart Search',
      icon: Search,
      badge: null,
      desc: 'Past meetings, search, stats'
    },
    {
      id: 'live-room',
      label: 'Live Conference Room',
      icon: Video,
      badge: isInCall ? 'LIVE' : 'ACTIVE',
      badgeColor: isInCall ? 'bg-rose-500 animate-pulse text-white' : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30',
      desc: 'WebRTC video grid & AI co-pilot'
    },
    {
      id: 'post-meeting',
      label: 'Executive Reports & AI',
      icon: BarChart2,
      badge: 'NEW',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
      desc: 'Summary, action items, transcript'
    }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-6 shrink-0">
            <button 
              onClick={() => setCurrentView('dashboard')}
              className="shrink-0 flex items-center gap-3 group text-left cursor-pointer select-none"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-all shrink-0">
                <Video className="w-5 h-5 text-white" />
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-violet-500 ring-2 ring-slate-950"></span>
                </span>
              </div>
              <div className="shrink-0 whitespace-nowrap">
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-indigo-200 transition-colors whitespace-nowrap">
                    Meet<span className="text-indigo-400">-AI</span>
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 whitespace-nowrap shrink-0">
                    ENTERPRISE
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-medium whitespace-nowrap hidden sm:block leading-none mt-0.5">
                  Next-Gen Meeting Intelligence
                </p>
              </div>
            </button>

            {/* Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800 shrink-0">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`relative flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Action / System Status */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Quick action button */}
            <button
              onClick={onNewInstantMeeting}
              className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold shadow-lg shadow-indigo-600/25 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>Instant Meeting</span>
            </button>

            {/* Live Biometric Status Pill */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 text-xs whitespace-nowrap shrink-0">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-[11px] font-mono text-slate-300">Face ID Verified</span>
            </div>

            {/* User Profile Badge */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-800 shrink-0">
              <div className="relative shrink-0">
                <img
                  src={CURRENT_USER.avatar}
                  alt={CURRENT_USER.name}
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/50"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-950"></span>
              </div>
              <div className="hidden xl:block text-left shrink-0">
                <div className="text-xs font-semibold text-slate-200 leading-tight whitespace-nowrap">
                  {CURRENT_USER.name.replace(' (You)', '')}
                </div>
                <div className="text-[10px] text-slate-400 whitespace-nowrap">
                  Tech Lead • SF
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-slate-800/60 overflow-x-auto gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
}
