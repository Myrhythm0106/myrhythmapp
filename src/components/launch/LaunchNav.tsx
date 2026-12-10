import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Mic, CalendarDays, Users, Compass } from 'lucide-react';
import { cn } from '@/lib/utils';

// Bottom tabs: the everyday journey (Home, Record, Diary, Circle, Vision).
// Everything else lives in the You-Are-Here dial.
const navItems = [
  { title: 'Home', accent: 'done', url: '/launch/home', icon: Home },
  { title: 'Record', accent: 'act', url: '/launch/memory', icon: Mic },
  { title: 'Diary', accent: 'time', url: '/launch/calendar', icon: CalendarDays },
  { title: 'Circle', accent: 'people', url: '/launch/support', icon: Users },
  { title: 'Vision', accent: 'vision', url: '/launch/vision-statement', icon: Compass },
];

export function LaunchNav() {
  return (
    <nav aria-label="Main" className="fixed bottom-0 left-0 right-0 z-50 bg-launch-ivory/95 backdrop-blur-md border-t border-launch-gold/30 md:hidden pb-safe">
      <div className="flex items-center justify-around px-1 py-2">
        {navItems.map((item) => (
          <NavLink
            key={item.title}
            to={item.url}
            className={({ isActive }) => cn(
              "flex flex-col items-center gap-1 px-2 py-2 rounded-xl transition-all min-w-[56px] min-h-[56px] justify-center relative",
              isActive ? `launch-accent-${item.accent} launch-accent-text` : "text-launch-ink/60 hover:text-launch-ink"
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon className="h-5 w-5" strokeWidth={1.75} />
                <span className={cn("text-xs", isActive ? "font-semibold" : "font-medium")}>
                  {item.title}
                </span>
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full " style={{ background: 'hsl(var(--accent-c))' }} />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
