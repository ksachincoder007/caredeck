import React from 'react';
import { Lock, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export const RestrictedView: React.FC = () => {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel p-12 rounded-3xl border-neon-pink/20 max-w-2xl w-full text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-pink to-transparent" />
        
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 blur-2xl bg-neon-pink/20" />
            <div className="relative w-24 h-24 rounded-full border-2 border-neon-pink/30 flex items-center justify-center">
              <Lock className="w-12 h-12 text-neon-pink" />
            </div>
            <ShieldAlert className="absolute -bottom-2 -right-2 w-8 h-8 text-neon-pink bg-cyber-black rounded-full p-1 border border-neon-pink/30" />
          </div>
        </div>

        <h2 className="text-4xl font-display font-black text-white mb-4 tracking-tighter">🔒 RESTRICTED ACCESS</h2>
        <div className="space-y-4">
          <p className="text-slate-400 font-mono text-lg">
            This module requires an active <span className="text-neon-pink">Enterprise License Key</span> or elevated <span className="text-neon-pink">IAM permissions</span>.
          </p>
          <div className="p-4 bg-neon-pink/5 border border-neon-pink/10 rounded-lg inline-block">
            <p className="text-[10px] font-mono text-neon-pink/60 uppercase tracking-widest">
              Error Code: 403_INSUFFICIENT_CLEARANCE | Protocol: CARE-SEC-09
            </p>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-4">
          <button className="px-6 py-2 rounded border border-neon-pink/30 text-neon-pink font-display font-bold hover:bg-neon-pink/10 transition-all">
            REQUEST ACCESS
          </button>
          <button className="px-6 py-2 rounded bg-neon-pink/10 border border-neon-pink/30 text-neon-pink font-display font-bold hover:bg-neon-pink/20 transition-all">
            UPGRADE LICENSE
          </button>
        </div>
      </motion.div>
    </div>
  );
};
