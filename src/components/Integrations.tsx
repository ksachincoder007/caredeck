import React from 'react';
import { Link2, Shield, Database, Cloud } from 'lucide-react';

export const Integrations: React.FC = () => {
    const tools = [
        { name: 'CrowdStrike Falcon', icon: Shield },
        { name: 'Splunk SIEM', icon: Database },
        { name: 'AWS CloudTrail', icon: Cloud },
        { name: 'Slack SecOps Alerts', icon: Link2 },
    ];

    return (
        <div className="p-8 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-500">
            <header className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <div className="h-4 w-1 bg-[#FFD700] shadow-[0_0_8px_#FFD700]" />
                    <h1 className="text-3xl font-display font-black text-white tracking-tight">SYSTEM INTEGRATIONS</h1>
                </div>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {tools.map((tool, idx) => {
                    const Icon = tool.icon;
                    return (
                        <div key={idx} className="glass-panel p-8 rounded-2xl flex flex-col items-center justify-center gap-4 hover:bg-white/[0.05] transition-all border border-white/5 cursor-pointer">
                            <Icon className="w-12 h-12 text-slate-400" />
                            <span className="text-white font-mono text-sm text-center">{tool.name}</span>
                            <span className="text-[10px] text-neon-green bg-neon-green/10 border border-neon-green/30 px-3 py-1 rounded-full tracking-widest uppercase mt-2">
                                Connected
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};