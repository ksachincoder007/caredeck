import React from 'react';
import { Shield, Activity, Globe, Box, Bot, BarChart3, Settings, LogOut } from 'lucide-react';
import { ViewType } from '../types';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  onLogout: () => void;
}

const navItems = [
  { id: 'triage', label: 'Active Triage', icon: Activity },
  { id: 'intel', label: 'Threat Intel', icon: Globe },
  { id: 'assets', label: 'Asset Inventory', icon: Box },
  { id: 'ai', label: 'AI Playbooks', icon: Bot },
  { id: 'exec', label: 'Exec Dashboard', icon: BarChart3 },
  { id: 'integrations', label: 'Integrations', icon: Settings },
] as const;

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, onLogout }) => {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass-panel border-r border-neon-blue/10 flex flex-col z-50">
      <div className="p-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded bg-neon-blue/10 border border-neon-blue/20">
            <Shield className="w-6 h-6 text-neon-blue" />
          </div>
          <div>
            <h2 className="font-display font-bold text-xl text-white tracking-tighter">CARE OS</h2>
            <p className="text-[10px] font-mono text-neon-blue/50 uppercase tracking-widest">Risk Engine v2.4</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as ViewType)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group",
              activeView === item.id 
                ? "bg-neon-blue/10 text-neon-blue border border-neon-blue/30 shadow-[0_0_15px_rgba(0,239,255,0.1)]"
                : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5 transition-transform duration-300",
              activeView === item.id ? "scale-110" : "group-hover:scale-110"
            )} />
            <span className="font-display text-sm font-medium tracking-wide">{item.label}</span>
            {activeView === item.id && (
              <div className="ml-auto w-1 h-4 bg-neon-blue rounded-full shadow-[0_0_8px_#00EFFF]" />
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-neon-pink hover:bg-neon-pink/5 transition-all group"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-display text-sm font-medium tracking-wide">Secure Logout</span>
        </button>
      </div>
    </aside>
  );
};
