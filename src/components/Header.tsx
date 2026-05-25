import React, { useState, useEffect } from 'react';
import { Menu, X, Clock, Navigation, Phone, CalendarRange } from 'lucide-react';
import { getAdelaideTimeState } from '../utils';
import { AdelaideTimeState } from '../types';
import { PHONE_NUMBER, DISPLAY_PHONE } from '../data';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onBookClick: () => void;
}

export default function Header({ activeTab, setActiveTab, onBookClick }: HeaderProps) {
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [timeState, setTimeState] = useState<AdelaideTimeState>(getAdelaideTimeState());

  useEffect(() => {
    // Update clock and kitchen state every 15 seconds
    const interval = setInterval(() => {
      setTimeState(getAdelaideTimeState());
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Our Menu' },
    { id: 'about', label: 'Our Story' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Signature */}
          <div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => setActiveTab('home')}
            id="brand-logo"
          >
            <div className="w-10 h-10 rounded-lg bg-red-600 flex items-center justify-center font-bold text-xl tracking-tight shadow-lg shadow-red-900/30 border border-red-500">
              東
            </div>
            <div>
              <span className="font-sans font-bold text-xl tracking-wider text-white uppercase block">
                East Taste
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] font-mono text-red-500 block -mt-1 font-semibold">
                Cafe &amp; Late Night
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 rounded-md font-sans text-sm font-medium transition-all duration-200 ${
                  activeTab === item.id
                    ? 'text-red-500 bg-red-950/20 shadow-inner'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Header Action Hub (Clock & Urgent Link) */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Adelaide Clock Widget */}
            <div 
              id="header-clock-widget"
              className="flex items-center space-x-2 bg-zinc-900 px-3 py-1.5 rounded-full border border-zinc-800"
            >
              <Clock className="w-4 h-4 text-red-500" />
              <div className="text-left leading-none">
                <span className="block text-[10px] font-mono text-gray-400">Adelaide Local Time</span>
                <div className="flex items-center space-x-1.5">
                  <span className="text-xs font-mono font-bold text-white pr-1">
                    {timeState.currentTimeFormatted}
                  </span>
                  <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${timeState.isOpen ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                  <span className={`text-[10px] font-semibold ${timeState.isOpen ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {timeState.isOpen ? 'OPEN' : 'CLOSED'}
                  </span>
                </div>
              </div>
            </div>

            {/* Book Table Action */}
            <a
              id="header-cta-book"
              href={`tel:${PHONE_NUMBER}`}
              className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-sans text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-full shadow-lg shadow-red-950/40 transition-all duration-200 border border-red-500 flex items-center space-x-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call to Book</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-2">
            <div className="flex items-center space-x-1.5 bg-zinc-900 px-2.5 py-1 rounded-full text-[10px] font-mono border border-zinc-800">
              <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${timeState.isOpen ? 'bg-emerald-500' : 'bg-rose-500'}`} />
              <span className={timeState.isOpen ? 'text-emerald-400' : 'text-rose-400'}>
                {timeState.currentTimeFormatted}
              </span>
            </div>
            
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsOpenMenu(!isOpenMenu)}
              className="p-2.5 rounded-md text-gray-400 hover:text-white hover:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-red-500 transition-colors"
            >
              {isOpenMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpenMenu && (
        <div id="mobile-navigation-panel" className="md:hidden bg-[#0a0a0a] border-b border-white/10 shadow-2xl animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 text-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpenMenu(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-md text-base font-sans font-medium transition-all ${
                  activeTab === item.id
                    ? 'text-red-500 bg-red-950/20 font-bold border-l-4 border-red-500'
                    : 'text-gray-300 hover:text-white hover:bg-zinc-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="pt-4 pb-2 px-4 border-t border-zinc-800 flex flex-col space-y-3">
              <div className="flex items-center justify-between text-xs bg-zinc-900 p-2.5 rounded-lg">
                <span className="text-gray-400 font-mono">Kitchen Info:</span>
                <span className={`font-semibold ${timeState.isOpen ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {timeState.statusMessage} ({timeState.timeUntilNotice})
                </span>
              </div>
              
              <a
                id="mobile-nav-cta-book"
                href={`tel:${PHONE_NUMBER}`}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-sans text-sm font-bold uppercase tracking-wider py-3 rounded-lg shadow-md transition-colors border border-red-500 flex items-center justify-center space-x-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call to Book: {DISPLAY_PHONE}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
