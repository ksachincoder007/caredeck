import React from 'react';
import { Bot, CheckCircle2, ShieldAlert } from 'lucide-react';

export const AIPlaybooks: React.FC = () => {
    const playbooks = [
        { name: 'Ransomware Containment Protocol', status: 'Active', trigger: 'High severity encryption anomaly', color: 'text-neon-green' },
        { name: 'Phishing Auto-Isolation', status: 'Active', trigger: 'Reported email + malicious URL', color: 'text-neon-green' },
        { name: 'DDoS Traffic Null-Routing', status: 'Standby', trigger: 'Traffic spike > 500% baseline', color: 'text-yellow-500' }
    ];

    return (
        <div className="p-8 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-500">
            <header className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <div className="h-4 w-1 bg-neon-pink shadow-[0_0_8px_#FF00E0]" />
                    <h1 className="text-3xl font-display font-black text-white tracking-tight">AI RESPONSE PLAYBOOKS</h1>
                </div>
            </header>
            <div className="grid gap-4">
                {playbooks.map((pb, index) => (
                    <div key={index} className="glass-panel p-6 rounded-xl flex justify-between items-center border-l-4 border-neon-pink hover:bg-white/[0.02] transition-all">
                        <div className="flex items-center gap-4">
                            <Bot className="w-6 h-6 text-slate-400" />
                            <div>
                                <h3 className="text-white font-bold text-lg">{pb.name}</h3>
                                <p className="text-xs font-mono text-slate-400 mt-1">Auto-Trigger: {pb.trigger}</p>
                            </div>
                        </div>
                        <div className={`flex items-center gap-2 text-xs font-mono uppercase tracking-wider ${pb.color}`}>
                            {pb.status === 'Active' ? <CheckCircle2 className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
                            {pb.status}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};