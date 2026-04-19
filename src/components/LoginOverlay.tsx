import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, ArrowRight } from 'lucide-react';

interface LoginOverlayProps {
  onLogin: () => void;
}

export const LoginOverlay: React.FC<LoginOverlayProps> = ({ onLogin }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');

  // UPDATED: Added async/await and connected to the Python backend
  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault();

    if (step === 1 && email) {
      try {
        const response = await fetch('https://ksachincoder007-caredeck-backend.hf.space/api/request-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email })
        });

        if (response.ok) {
          setStep(2); // Move to OTP screen only if email sent successfully
        } else {
          alert("Failed to send email. Check your backend terminal for errors.");
        }
      } catch (error) {
        alert("Network error: Is your Python server running on port 8000?");
      }
    }
    else if (step === 2 && otp.length === 4) {
      try {
        const response = await fetch('https://ksachincoder007-caredeck-backend.hf.space//api/verify-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email, otp: otp })
        });

        if (response.ok) {
          onLogin(); // Unlock the dashboard!
        } else {
          alert("Invalid OTP! Please check your email and try again.");
        }
      } catch (error) {
        alert("Network error: Backend connection failed.");
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-cyber-black/90 backdrop-blur-xl"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,239,255,0.15)_0%,transparent_70%)]" />

      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="glass-panel w-full max-w-md p-8 rounded-2xl border-neon-blue/30 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-blue to-transparent" />

        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-neon-blue/10 flex items-center justify-center mb-4 border border-neon-blue/20">
            <Shield className="w-8 h-8 text-neon-blue" />
          </div>
          <h1 className="text-4xl font-display font-black tracking-tighter text-white">CARE OS</h1>
          <p className="text-neon-blue/60 font-mono text-xs mt-2 uppercase tracking-[0.2em]">SOC Authentication Gateway</p>
        </div>

        <form onSubmit={handleNext} className="space-y-6">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-mono text-slate-500 uppercase mb-2 ml-1">Identity Provider Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="operator@nexus.core"
                    className="w-full bg-black/50 border border-neon-blue/20 rounded-lg px-4 py-3 text-white font-mono focus:outline-none focus:border-neon-blue/50 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-neon-blue/10 hover:bg-neon-blue/20 border border-neon-blue/30 text-neon-blue py-3 rounded-lg font-display font-bold transition-all flex items-center justify-center gap-2 group"
                >
                  REQUEST ACCESS OTP
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-mono text-slate-500 uppercase mb-2 ml-1">Verification Code</label>
                  <input
                    type="text"
                    required
                    maxLength={4}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    placeholder="0 0 0 0"
                    className="w-full bg-black/50 border border-neon-blue/20 rounded-lg px-4 py-3 text-white font-mono text-center text-2xl tracking-[1em] focus:outline-none focus:border-neon-blue/50 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-neon-green/10 hover:bg-neon-green/20 border border-neon-green/30 text-neon-green py-3 rounded-lg font-display font-bold transition-all flex items-center justify-center gap-2 group"
                >
                  <Lock className="w-4 h-4" />
                  VERIFY & ENTER
                </button>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-full text-xs font-mono text-slate-500 hover:text-slate-300 transition-colors"
                >
                  BACK TO IDENTITY
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-slate-600">
          <span>SECURE PROTOCOL: TLS 1.3</span>
          <span>ENCRYPTION: AES-256-GCM</span>
        </div>
      </motion.div>
    </motion.div>
  );
};