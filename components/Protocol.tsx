import React, { useRef, useState } from 'react';
import { ShieldCheck, Lock, Users } from 'lucide-react';

const SpotlightCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div 
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`clay-card relative overflow-hidden ${className}`}
    >
      {/* Spotlight Gradient */}
      <div 
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
        style={{ 
            opacity,
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(46, 204, 113, 0.1), transparent 40%)`
        }}
      />
      
      {/* Content Container */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};

const Protocol: React.FC = () => {
  return (
    <section id="protocol" className="py-16 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mb-16 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-verent-black mb-6">
            The Core Thesis
          </h2>
          <p className="text-lg md:text-xl text-verent-gray leading-relaxed font-medium">
            Traditional rental markets are inefficient, relying on centralized intermediaries that charge <span className="text-verent-black bg-gray-200/50 px-1 rounded">40-60% fees</span> to manage trust. 
            Verent replaces the intermediary with immutable identity and programmatic escrow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 md:mb-24">
          {/* Feature 1 */}
          <SpotlightCard className="p-8 md:p-10">
            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 text-verent-black shadow-inner-light border border-white">
              <ShieldCheck size={28} className="text-verent-green" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-verent-black">Immutable Identity</h3>
            <p className="text-gray-500 leading-relaxed text-sm font-medium">
              A decentralized reputation graph that follows the user. Your rental history becomes your cross-platform collateral.
            </p>
          </SpotlightCard>

          {/* Feature 2 */}
          <SpotlightCard className="p-8 md:p-10">
            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 text-verent-black shadow-inner-light border border-white">
              <Lock size={28} className="text-verent-green" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-verent-black">Programmatic Escrow</h3>
            <p className="text-gray-500 leading-relaxed text-sm font-medium">
              Smart contracts that hold funds without bias, releasing them only when cryptographic proof-of-handshake conditions are met.
            </p>
          </SpotlightCard>

          {/* Feature 3 */}
          <SpotlightCard className="p-8 md:p-10">
            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 text-verent-black shadow-inner-light border border-white">
              <Users size={28} className="text-verent-green" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-verent-black">Skin-in-the-Game</h3>
            <p className="text-gray-500 leading-relaxed text-sm font-medium">
              Economic models where reputation (DID) and staked assets act as slashed collateral to ensure good behavior.
            </p>
          </SpotlightCard>
        </div>

        <div className="border-t border-gray-200 pt-16 md:pt-24">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12">
              <h3 className="text-2xl font-bold tracking-tight text-verent-black">Network Participants</h3>
              <span className="text-verent-gray mt-2 md:mt-0 font-mono text-xs uppercase tracking-widest">The Flywheel Ecosystem</span>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200 border border-gray-200 rounded-[2rem] overflow-hidden shadow-sm bg-white">
              <div className="p-8 md:p-12 group hover:bg-gray-50 transition-colors">
                 <span className="inline-block px-2 py-1 rounded bg-green-100 text-xs font-mono text-verent-green mb-4 uppercase tracking-widest font-bold">Supply</span>
                 <h4 className="text-xl font-bold mb-2 text-verent-black">Asset Providers</h4>
                 <p className="text-sm text-gray-500 font-medium">Equipment owners earning yield on idle high-end assets.</p>
              </div>
              <div className="p-8 md:p-12 group hover:bg-gray-50 transition-colors">
                 <span className="inline-block px-2 py-1 rounded bg-blue-100 text-xs font-mono text-blue-600 mb-4 uppercase tracking-widest font-bold">Demand</span>
                 <h4 className="text-xl font-bold mb-2 text-verent-black">Renters</h4>
                 <p className="text-sm text-gray-500 font-medium">Production companies and creators needing short-term access.</p>
              </div>
              <div className="p-8 md:p-12 group hover:bg-gray-50 transition-colors">
                 <span className="inline-block px-2 py-1 rounded bg-purple-100 text-xs font-mono text-purple-600 mb-4 uppercase tracking-widest font-bold">Governance</span>
                 <h4 className="text-xl font-bold mb-2 text-verent-black">Validators</h4>
                 <p className="text-sm text-gray-500 font-medium">Token holders who arbitrate disputes and manage protocol parameters.</p>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Protocol;