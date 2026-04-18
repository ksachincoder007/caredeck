import React from 'react';
import { Globe, AlertTriangle, Activity } from 'lucide-react';

export const ThreatIntel: React.FC = () => {
    return (
        <div className="p-8 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-500">
            <header className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <div className="h-4 w-1 bg-neon-blue shadow-[0_0_8px_#00EFFF]" />
                    <h1 className="text-3xl font-display font-black text-white tracking-tight">GLOBAL THREAT INTEL</h1>
                </div>
                <p className="text-sm font-mono text-slate-500">LIVE APT TRACKING & CAMPAIGN ANALYSIS</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-panel p-6 rounded-2xl">
                    <h3 className="text-xs font-mono text-neon-blue uppercase tracking-widest mb-4">ACTIVE CAMPAIGNS</h3>
                    <ul className="space-y-4">
                        <li className="flex gap-4 items-center bg-white/[0.02] p-4 rounded-lg border border-neon-red/30 hover:bg-white/[0.05] transition-colors">
                            <AlertTriangle className="text-neon-red w-8 h-8" />
                            <div>
                                <p className="text-white font-bold font-mono">APT-29 Spearphishing</p>
                                <p className="text-xs text-slate-400 mt-1">Targeting Cloud IAM Credentials</p>
                            </div>
                        </li>
                        <li className="flex gap-4 items-center bg-white/[0.02] p-4 rounded-lg border border-yellow-500/30 hover:bg-white/[0.05] transition-colors">
                            <Activity className="text-yellow-500 w-8 h-8" />
                            <div>
                                <p className="text-white font-bold font-mono">Automated Botnet Scans</p>
                                <p className="text-xs text-slate-400 mt-1">Exploiting CVE-2024-3094</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center min-h-[300px] border border-white/5">
                    <Globe className="w-32 h-32 text-neon-blue animate-pulse opacity-40 mb-4" />
                    <p className="text-xs font-mono text-slate-500">SATELLITE INTEL UPLINK ACTIVE</p>
                </div>
            </div>
        </div>
    );
};