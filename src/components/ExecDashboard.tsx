import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, ShieldCheck, DollarSign, Clock } from 'lucide-react';

const riskTrendData = [
    { month: 'Jan', openRisk: 850, mitigated: 120 },
    { month: 'Feb', openRisk: 720, mitigated: 250 },
    { month: 'Mar', openRisk: 680, mitigated: 400 },
    { month: 'Apr', openRisk: 410, mitigated: 650 },
    { month: 'May', openRisk: 290, mitigated: 890 },
    { month: 'Jun', openRisk: 150, mitigated: 1100 },
];

export const ExecDashboard: React.FC = () => {
    return (
        <div className="p-8 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-500">
            <header className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <div className="h-4 w-1 bg-neon-pink shadow-[0_0_8px_#FF00E0]" />
                    <h1 className="text-3xl font-display font-black text-white tracking-tight">CISO EXECUTIVE OVERVIEW</h1>
                </div>
                <p className="text-sm font-mono text-slate-500">Q2 ENTERPRISE RISK POSTURE & ROI METRICS</p>
            </header>

            {/* Top Value Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="glass-panel p-6 rounded-2xl border-t-2 border-t-neon-green/50">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs font-mono text-slate-400 mb-1">TOTAL VaR EXPOSURE</p>
                            <h3 className="text-3xl font-black text-white">$142.5K</h3>
                        </div>
                        <DollarSign className="w-8 h-8 text-neon-green/50" />
                    </div>
                    <p className="text-xs font-mono text-neon-green mt-4 flex items-center gap-1">
                        <TrendingDown className="w-3 h-3" /> -42% from last quarter
                    </p>
                </div>

                <div className="glass-panel p-6 rounded-2xl border-t-2 border-t-neon-blue/50">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs font-mono text-slate-400 mb-1">AI REMEDIATIONS</p>
                            <h3 className="text-3xl font-black text-white">1,204</h3>
                        </div>
                        <ShieldCheck className="w-8 h-8 text-neon-blue/50" />
                    </div>
                    <p className="text-xs font-mono text-neon-blue mt-4">Fully autonomous patches</p>
                </div>

                <div className="glass-panel p-6 rounded-2xl border-t-2 border-t-[#FFD700]/50">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs font-mono text-slate-400 mb-1">ANALYST HOURS SAVED</p>
                            <h3 className="text-3xl font-black text-white">840 hrs</h3>
                        </div>
                        <Clock className="w-8 h-8 text-[#FFD700]/50" />
                    </div>
                    <p className="text-xs font-mono text-[#FFD700] mt-4 flex items-center gap-1">
                        Est. Savings: $63,000
                    </p>
                </div>
            </div>

            {/* Large Chart */}
            <div className="glass-panel p-6 rounded-2xl h-[400px]">
                <h3 className="text-xs font-mono text-neon-blue uppercase tracking-widest mb-6">Risk Debt Burn-Down vs AI Mitigation</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={riskTrendData}>
                        <defs>
                            <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#FF00E0" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#FF00E0" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorMitigated" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#00EFFF" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#00EFFF" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                        <XAxis dataKey="month" stroke="#475569" fontSize={12} fontFamily="Roboto Mono" />
                        <YAxis stroke="#475569" fontSize={12} fontFamily="Roboto Mono" />
                        <Tooltip contentStyle={{ backgroundColor: '#050801', borderColor: 'rgba(0,239,255,0.2)', fontFamily: 'Roboto Mono' }} />
                        <Area type="monotone" dataKey="openRisk" stroke="#FF00E0" fillOpacity={1} fill="url(#colorRisk)" name="Open Vulnerabilities" />
                        <Area type="monotone" dataKey="mitigated" stroke="#00EFFF" fillOpacity={1} fill="url(#colorMitigated)" name="AI Mitigated Risks" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};