import React, { useState, useMemo, useEffect } from 'react';
import { Search, ExternalLink, AlertTriangle, ShieldCheck, Terminal } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Vulnerability } from '../types';
import { cn } from '../lib/utils';

const mockData: Vulnerability[] = [
  { id: "CVE-2024-001", base: 8.5, asset: "Internal Server", intel: "No active exploits", contextual_score: 6.8, basic_reasoning: "✅ Low Priority: It's broken, but it's hidden safely inside your network.", reasoning: "Score suppressed. Environmental isolation and lack of active threats reduce immediate risk." },
  { id: "CVE-2024-002", base: 7.2, asset: "Public Web Server", intel: "Actively exploited in the wild", contextual_score: 10.0, basic_reasoning: "🚨 Extremely Dangerous: Facing the internet and hackers are actively attacking it.", reasoning: "Score elevated. Asset context and threat intel dictate immediate triage." },
  { id: "CVE-2024-003", base: 4.1, asset: "Internal Server", intel: "No active exploits", contextual_score: 3.3, basic_reasoning: "✅ Low Priority: Hidden safely inside your network.", reasoning: "Score suppressed. No external exposure." },
  { id: "CVE-2024-004", base: 9.8, asset: "Database Cluster", intel: "Proof of Concept available", contextual_score: 8.2, basic_reasoning: "⚠️ High Priority: Critical vulnerability in sensitive asset.", reasoning: "Score remains high due to asset sensitivity despite limited intel." },
  { id: "CVE-2024-005", base: 6.5, asset: "Dev Environment", intel: "No active exploits", contextual_score: 2.1, basic_reasoning: "✅ Low Priority: Non-production environment.", reasoning: "Score suppressed. Low environmental impact." }
];

export const ActiveTriage: React.FC = () => {
  const [search, setSearch] = useState('');

  // NEW: State to hold the live data from Python
  const [vulns, setVulns] = useState<Vulnerability[]>([]);

  // NEW: Fetch data from Python backend on load
  useEffect(() => {
    const fetchLiveThreats = async () => {
      try {
        const response = await fetch('https://ksachincoder007-caredeck-backend.hf.space/api/vulnerabilities');
        if (response.ok) {
          const liveData = await response.json();
          setVulns(liveData); // Use live data!
        } else {
          setVulns(mockData); // Fallback if API acts up
        }
      } catch (error) {
        console.error("Backend offline, falling back to mock data.", error);
        setVulns(mockData); // Fallback if Python server is turned off
      }
    };

    fetchLiveThreats();
  }, []);

  // UPDATED: Filter through the live 'vulns' state instead of 'mockData'
  const filteredData = useMemo(() => {
    return vulns.filter(item =>
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.asset.toLowerCase().includes(search.toLowerCase()) ||
      item.intel.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, vulns]);

  const getScoreColor = (score: number) => {
    if (score > 8) return 'var(--color-neon-red)';
    if (score > 5) return '#FFD700'; // Neon Yellow
    return 'var(--color-neon-green)';
  };

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="h-4 w-1 bg-neon-blue shadow-[0_0_8px_#00EFFF]" />
          <h1 className="text-3xl font-display font-black text-white tracking-tight">LIVE THREAT STREAM</h1>
        </div>
        <p className="text-sm font-mono text-slate-500 flex items-center gap-2">
          <span className="text-neon-blue">CONTEXT-AWARE RISK PRIORITIZATION</span>
          <span className="text-slate-700">|</span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            DATA STREAM ALPHA-0
          </span>
        </p>
      </header>

      {/* Top Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Search Panel */}
        <div className="lg:col-span-1 glass-panel p-6 rounded-2xl flex flex-col justify-center">
          <h3 className="text-xs font-mono text-neon-blue uppercase tracking-widest mb-4">SYSTEM QUERY</h3>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-neon-blue transition-colors" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="FILTER BY ID, ASSET, OR INTEL..."
              className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white font-mono text-sm focus:outline-none focus:border-neon-blue/50 transition-all placeholder:text-slate-700"
            />
          </div>
          <p className="mt-4 text-[10px] font-mono text-slate-600">
            ACTIVE FILTERS: {search ? `"${search}"` : 'NONE'}
          </p>
        </div>

        {/* Chart Panel */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl h-[300px]">
          <h3 className="text-xs font-mono text-neon-blue uppercase tracking-widest mb-4">CONTEXTUAL RISK MAPPING</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis
                dataKey="id"
                stroke="#475569"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                fontFamily="Roboto Mono"
              />
              <YAxis
                stroke="#475569"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                fontFamily="Roboto Mono"
                domain={[0, 10]}
              />
              <Tooltip
                cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                contentStyle={{
                  backgroundColor: '#050801',
                  border: '1px solid rgba(0,239,255,0.2)',
                  borderRadius: '8px',
                  fontFamily: 'Roboto Mono'
                }}
                itemStyle={{ color: '#00EFFF' }}
              />
              <Bar dataKey="contextual_score" radius={[4, 4, 0, 0]}>
                {filteredData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getScoreColor(entry.contextual_score)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Data Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="px-6 py-4 text-left text-[10px] font-mono text-slate-500 uppercase tracking-widest">Vulnerability Stream</th>
                <th className="px-6 py-4 text-left text-[10px] font-mono text-slate-500 uppercase tracking-widest">Base CVSS</th>
                <th className="px-6 py-4 text-left text-[10px] font-mono text-slate-500 uppercase tracking-widest">Environmental Context</th>
                <th className="px-6 py-4 text-center text-[10px] font-mono text-slate-500 uppercase tracking-widest">Hacker Score</th>
                <th className="px-6 py-4 text-left text-[10px] font-mono text-slate-500 uppercase tracking-widest">Layman Translation</th>
                <th className="px-6 py-4 text-left text-[10px] font-mono text-slate-500 uppercase tracking-widest">AI Technical Reasoning</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-6 whitespace-nowrap">
                    <a
                      href={`https://nvd.nist.gov/vuln/detail/${item.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-neon-blue font-mono font-bold hover:underline"
                    >
                      {item.id}
                      <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100" />
                    </a>
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap font-mono text-slate-400">
                    {item.base.toFixed(1)}
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap">
                    <div className="flex flex-col gap-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/10 text-slate-300">
                        <Box className="w-3 h-3 mr-1 opacity-50" /> {item.asset}
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/10 text-slate-300">
                        <Globe className="w-3 h-3 mr-1 opacity-50" /> {item.intel}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6 whitespace-nowrap text-center">
                    <div className={cn(
                      "inline-block px-4 py-2 rounded font-mono font-black text-xl",
                      item.contextual_score > 8 ? "bg-neon-red/10 border border-neon-red/50 text-neon-red pulse-red" :
                        item.contextual_score > 5 ? "bg-yellow-500/10 border border-yellow-500/50 text-[#FFD700]" :
                          "bg-neon-green/10 border border-neon-green/50 text-neon-green"
                    )}>
                      {item.contextual_score.toFixed(1)}
                    </div>
                  </td>
                  <td className="px-6 py-6 max-w-xs">
                    <p className="text-sm border-l-2 border-neon-blue/20 pl-4 text-slate-400 italic">
                      {item.basic_reasoning}
                    </p>
                  </td>
                  <td className="px-6 py-6 max-w-sm">
                    <div className="flex items-start gap-3">
                      <Terminal className="w-4 h-4 text-neon-pink mt-1 shrink-0" />
                      <p className="text-xs font-mono text-neon-pink/80 leading-relaxed">
                        {item.reasoning}
                      </p>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Re-using some icons for the context column
const Box = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>
);

const Globe = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
);