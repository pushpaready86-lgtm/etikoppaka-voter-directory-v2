import React from 'react';
import { Home, Users, MapPin, Heart, Settings } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScreenRoute } from '../types/voter';

const TABS: { route: ScreenRoute; label: string; icon: React.FC<{ className?: string }> }[] = [
  { route: 'home', label: 'Home', icon: Home },
  { route: 'voters', label: 'Voters', icon: Users },
  { route: 'wards', label: 'Wards', icon: MapPin },
  { route: 'favourites', label: 'Favourites', icon: Heart },
  { route: 'settings', label: 'Settings', icon: Settings },
];

export const BottomNav: React.FC = () => {
  const { nav, navigate } = useApp();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--vd-border)] bg-[var(--vd-card)]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 py-1.5">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = nav.route === tab.route;
          return (
            <button
              key={tab.route}
              onClick={() => navigate(tab.route)}
              className={`group relative flex flex-col items-center justify-center rounded-2xl px-3 py-1.5 transition-all duration-200 ${
                isActive
                  ? 'text-[var(--vd-primary)]'
                  : 'text-[var(--vd-text-secondary)] hover:text-[var(--vd-text)]'
              }`}
            >
              {isActive && (
                <span className="absolute -top-1.5 h-1 w-6 rounded-full bg-[var(--vd-primary)]" />
              )}
              <div
                className={`rounded-xl p-1 transition-transform duration-200 ${
                  isActive ? 'bg-[var(--vd-primary)]/10 scale-105' : 'group-active:scale-95'
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <span className={`mt-0.5 text-[11px] font-medium ${isActive ? 'font-semibold' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
