import React from 'react';
import { TrendingUp } from 'lucide-react';

const phase1Image = new URL('../assets/speakers_stack.png', import.meta.url).href;
const phase2Image = new URL('../assets/cinema_camera.png', import.meta.url).href;
const phase3Image = new URL('../assets/excavator_arm.png', import.meta.url).href;

const MasterPlan: React.FC = () => {
  return (
    <section id="master-plan" className="py-16 md:py-32 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-verent-black text-white text-[10px] font-mono font-semibold tracking-wider uppercase mb-6">
            <TrendingUp size={12} />
            The Wedge Strategy
          </div>
          <h2 className="text-3xl md:text-6xl font-bold tracking-tight text-verent-black mb-6">
            Turning a $500M niche into a <span className="text-verent-gray">$120B standard.</span>
          </h2>
          <p className="text-lg md:text-xl text-verent-gray">
            We aren't trying to boil the ocean. We are winning a high-trust vertical first to validate the protocol, then aggressively expanding.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-48 left-0 right-0 h-0.5 bg-gradient-to-r from-verent-green via-gray-200 to-gray-200 -z-10"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Phase 1: Current */}
            <div className="relative group">
               {/* IMAGE SLOT */}
               <div className="w-full aspect-[4/3] mb-8 relative z-10 transform group-hover:-translate-y-2 transition-transform duration-500">
                   <img 
                     src={phase1Image} 
                     alt="Web3 Events Gear" 
                     className="w-full h-full object-contain drop-shadow-xl mix-blend-multiply"
                   />
               </div>
               
               <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 group-hover:border-verent-green/30 transition-colors h-full relative bg-white/80 backdrop-blur-sm">
                  <div className="flex justify-between items-center mb-4">
                     <span className="text-xs font-mono font-bold text-verent-green uppercase tracking-wider bg-verent-green/10 px-2 py-1 rounded">Phase 1 (Live)</span>
                     <span className="text-xs font-mono text-gray-400">The Wedge</span>
                  </div>
                  <h3 className="text-2xl font-bold text-verent-black mb-2">Web3 & Crypto Events</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">$5M <span className="text-sm font-normal text-gray-400">Target GMV</span></p>
                  
                  <div className="space-y-4">
                     <div>
                        <h4 className="text-sm font-semibold text-verent-black mb-1">Why Here?</h4>
                        <ul className="text-sm text-gray-500 space-y-2">
                           <li className="flex items-start gap-2">
                              <span className="w-1 h-1 rounded-full bg-verent-green mt-2 shrink-0"></span>
                              High Trust Baseline: Users already have wallets.
                           </li>
                           <li className="flex items-start gap-2">
                              <span className="w-1 h-1 rounded-full bg-verent-green mt-2 shrink-0"></span>
                              Zero Onboarding Friction.
                           </li>
                           <li className="flex items-start gap-2">
                              <span className="w-1 h-1 rounded-full bg-verent-green mt-2 shrink-0"></span>
                              Avg Order $2k+ (LED Walls, Audio).
                           </li>
                        </ul>
                     </div>
                  </div>
               </div>
            </div>

            {/* Phase 2: Expansion */}
            <div className="relative group opacity-80 hover:opacity-100 transition-opacity">
               {/* IMAGE SLOT */}
               <div className="w-full aspect-[4/3] mb-8 relative z-10 transform group-hover:-translate-y-2 transition-transform duration-500">
                   <img 
                     src={phase2Image} 
                     alt="Cinema Production Gear" 
                     className="w-full h-full object-contain drop-shadow-xl mix-blend-multiply grayscale group-hover:grayscale-0 transition-all duration-500"
                   />
               </div>
               
               <div className="bg-white rounded-3xl p-8 border border-gray-100 h-full shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                     <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider bg-gray-100 px-2 py-1 rounded">Q3 2026</span>
                     <span className="text-xs font-mono text-gray-400">The Expansion</span>
                  </div>
                  <h3 className="text-2xl font-bold text-verent-black mb-2">Music & Film Production</h3>
                  <p className="text-3xl font-bold text-gray-300 mb-6 tracking-tight group-hover:text-gray-900 transition-colors">$15M <span className="text-sm font-normal text-gray-400">Target GMV</span></p>
                  
                  <div className="space-y-4">
                     <div>
                        <h4 className="text-sm font-semibold text-verent-black mb-1">The Shift</h4>
                        <p className="text-sm text-gray-500 leading-relaxed mb-2">
                           Adjacent market with similar equipment but higher frequency.
                        </p>
                        <div className="inline-block bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-1 rounded uppercase">
                           Unlock: Projected Insurance
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Phase 3: The Standard */}
            <div className="relative group opacity-60 hover:opacity-100 transition-opacity">
               {/* IMAGE SLOT */}
               <div className="w-full aspect-[4/3] mb-8 relative z-10 transform group-hover:-translate-y-2 transition-transform duration-500">
                   <img 
                     src={phase3Image} 
                     alt="Industrial Equipment" 
                     className="w-full h-full object-contain drop-shadow-xl mix-blend-multiply grayscale group-hover:grayscale-0 transition-all duration-500"
                   />
               </div>
               
               <div className="bg-white rounded-3xl p-8 border border-gray-100 h-full shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                     <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider bg-gray-100 px-2 py-1 rounded">2027+</span>
                     <span className="text-xs font-mono text-gray-400">The Standard</span>
                  </div>
                  <h3 className="text-2xl font-bold text-verent-black mb-2">Construction & Industrial</h3>
                  <p className="text-3xl font-bold text-gray-300 mb-6 tracking-tight group-hover:text-gray-900 transition-colors">$120B+ <span className="text-sm font-normal text-gray-400">Global TAM</span></p>
                  
                  <div className="space-y-4">
                     <div>
                        <h4 className="text-sm font-semibold text-verent-black mb-1">The Endgame</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">
                           Verent becomes the underlying settlement layer for all shared assets. Accessed via API by traditional Web2 apps.
                        </p>
                     </div>
                  </div>
               </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default MasterPlan;