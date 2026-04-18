import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LoginOverlay } from './components/LoginOverlay';
import { Sidebar } from './components/Sidebar';
import { ActiveTriage } from './components/ActiveTriage';
import { ExecDashboard } from './components/ExecDashboard';
import { AssetInventory } from './components/AssetInventory';
import { ThreatIntel } from './components/ThreatIntel';
import { AIPlaybooks } from './components/AIPlaybooks';
import { Integrations } from './components/Integrations';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // Using 'any' temporarily to bypass any strict TypeScript errors during the rush
  const [activeView, setActiveView] = useState<any>('triage');

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveView('triage');
  };

  // BULLETPROOF ROUTING:
  const renderContent = () => {
    switch (activeView) {
      case 'triage': return <ActiveTriage />;
      case 'exec': return <ExecDashboard />;
      case 'assets': return <AssetInventory />;

      // If these spellings are wrong, the 'default' block below will tell you what they should be!
      case 'intel': return <ThreatIntel />;
      case 'ai': return <AIPlaybooks />;
      case 'integrations': return <Integrations />;

      default:
        // THIS IS THE LIFESAVER: If the sidebar sends a weird name, it prints it here so you can copy/paste it into the switch statement above.
        return (
          <div className="p-8 text-white">
            <h1 className="text-3xl font-bold text-red-500">TAB NAME MISMATCH!</h1>
            <p className="mt-4 text-xl">Your Sidebar is trying to open a tab named exactly: <span className="text-neon-blue font-black">"{activeView}"</span></p>
            <p className="mt-4">Look at line 28-33 in App.tsx. Change the text inside the quotes to match the blue text exactly!</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-cyber-black text-slate-300 font-sans selection:bg-neon-blue selection:text-black">
      <AnimatePresence>
        {!isAuthenticated && (
          <LoginOverlay onLogin={() => setIsAuthenticated(true)} />
        )}
      </AnimatePresence>

      <div className="flex">
        {isAuthenticated && (
          <>
            <Sidebar
              activeView={activeView}
              onViewChange={setActiveView}
              onLogout={handleLogout}
            />
            <main className="flex-1 ml-64 min-h-screen">
              {renderContent()}
            </main>
          </>
        )}
      </div>
    </div>
  );
}

export default App;