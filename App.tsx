import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Partners from './components/Partners';
import Protocol from './components/Protocol';
import Technology from './components/Technology';
import MasterPlan from './components/MasterPlan';
import Tokenomics from './components/Tokenomics';
import Waitlist from './components/Waitlist';
import Docs from './components/Docs';
import { ViewMode } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>('landing');

  const handleNavigate = (mode: ViewMode) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setView(mode);
  };

  if (view === 'docs') {
    return (
      <div className="min-h-screen bg-white selection:bg-verent-green selection:text-verent-black font-sans">
        <Navbar currentView="docs" onNavigate={handleNavigate} />
        <Docs />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white selection:bg-verent-green selection:text-verent-black font-sans">
      <Navbar currentView="landing" onNavigate={handleNavigate} />
      <main>
        <Hero onReadWhitepaper={() => handleNavigate('docs')} />
        <Partners />
        <Protocol />
        <Technology />
        <MasterPlan />
        <Tokenomics />
        <Waitlist />
      </main>
    </div>
  );
};

export default App;