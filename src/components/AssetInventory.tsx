import React from 'react';
import { Server, Database, Globe, Lock } from 'lucide-react';

const mockAssets = [
    { id: 'SRV-001', name: 'Public Billing Gateway', type: 'Web Server', ip: '192.168.1.45', compliance: ['PCI-DSS', 'GDPR'], status: 'Online', owner: 'DevOps-A' },
    { id: 'DB-094', name: 'Customer PII Cluster', type: 'Database', ip: '10.0.4.22', compliance: ['HIPAA', 'GDPR'], status: 'Online', owner: 'Data-Eng' },
    { id: 'SRV-042', name: 'Internal HR Portal', type: 'Internal App', ip: '10.0.1.15', compliance: ['SOC2'], status: 'Maintenance', owner: 'IT-Ops' },
    { id: 'NET-003', name: 'VLAN 4 Gateway', type: 'Network', ip: '192.168.4.1', compliance: ['None'], status: 'Online', owner: 'NetSec' },
];

export const AssetInventory: React.FC = () => {
    return (
        <div className="p-8 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-500">
            <header className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <div className="h-4 w-1 bg-[#FFD700] shadow-[0_0_8px_#FFD700]" />
                    <h1 className="text-3xl font-display font-black text-white tracking-tight">ASSET INVENTORY (CMDB)</h1>
                </div>
                <p className="text-sm font-mono text-slate-500">ENVIRONMENTAL CONTEXT MAPPING ENGINE</p>
            </header>

            <div className="glass-panel rounded-2xl overflow-hidden">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b border-white/5 bg-white/[0.02]">
                            <th className="px-6 py-4 text-left text-[10px] font-mono text-slate-500 uppercase tracking-widest">Asset Name</th>
                            <th className="px-6 py-4 text-left text-[10px] font-mono text-slate-500 uppercase tracking-widest">Type & IP</th>
                            <th className="px-6 py-4 text-left text-[10px] font-mono text-slate-500 uppercase tracking-widest">Compliance Overlay</th>
                            <th className="px-6 py-4 text-left text-[10px] font-mono text-slate-500 uppercase tracking-widest">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {mockAssets.map((asset) => (
                            <tr key={asset.id} className="hover:bg-white/[0.02] transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        {asset.type === 'Database' ? <Database className="w-5 h-5 text-neon-blue" /> :
                                            asset.type === 'Web Server' ? <Globe className="w-5 h-5 text-neon-pink" /> :
                                                <Server className="w-5 h-5 text-slate-400" />}
                                        <div>
                                            <p className="font-bold text-slate-200">{asset.name}</p>
                                            <p className="text-xs font-mono text-slate-500">{asset.id}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-sm text-slate-300">{asset.type}</p>
                                    <p className="text-xs font-mono text-slate-500">{asset.ip}</p>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-2">
                                        {asset.compliance.map(tag => (
                                            <span key={tag} className="inline-flex items-center gap-1 px-2 py-1 rounded bg-red-500/10 border border-red-500/30 text-[10px] font-mono text-red-400">
                                                {tag !== 'None' && <Lock className="w-3 h-3" />}
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-mono uppercase tracking-wider ${asset.status === 'Online' ? 'bg-neon-green/10 text-neon-green border border-neon-green/30' : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/30'
                                        }`}>
                                        <div className={`w-1.5 h-1.5 rounded-full ${asset.status === 'Online' ? 'bg-neon-green animate-pulse' : 'bg-yellow-500'}`} />
                                        {asset.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};