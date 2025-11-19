import React from 'react';
import { PieChart, RefreshCcw, Scale } from 'lucide-react';

const tokenImage = new URL('../assets/3D_Token.png', import.meta.url).href;

const Tokenomics: React.FC = () => {
  return (
    <section id="tokenomics" className="py-16 md:py-32 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
             <div className="inline-block px-3 py-1 rounded-full bg-gray-100 text-[10px] font-mono font-semibold text-verent-black mb-6">
               TOKEN UTILITY
             </div>
             <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-verent-black mb-6 md:mb-8">
               $VRNT: The Work Token
             </h2>
             <p className="text-lg text-verent-gray mb-10 md:mb-12">
               Fixed Supply: <span className="text-verent-black font-bold">1,000,000,000</span>. <br/>
               $VRNT is designed to capture the value of the network's GMV. It acts as a "Real Yield" asset, distributing protocol revenue in USDC to stakers who secure the network.
             </p>

             <div className="space-y-8">
                <div className="flex gap-4">
                   <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-verent-black">
                      <PieChart size={18} />
                   </div>
                   <div>
                      <h4 className="text-lg font-semibold text-verent-black mb-1">Collateral Reduction</h4>
                      <p className="text-sm text-gray-500">Renters stake $VRNT to access high-value gear with significantly less upfront USDC collateral.</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-verent-black">
                      <Scale size={18} />
                   </div>
                   <div>
                      <h4 className="text-lg font-semibold text-verent-black mb-1">Safety Module</h4>
                      <p className="text-sm text-gray-500">Stakers underwrite risk for hardware pools in exchange for 50% of the protocol's revenue (Real Yield).</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-verent-black">
                      <RefreshCcw size={18} />
                   </div>
                   <div>
                      <h4 className="text-lg font-semibold text-verent-black mb-1">Buyback & Burn</h4>
                      <p className="text-sm text-gray-500">Protocol fees are used to buy $VRNT from the open market and burn it, creating deflationary pressure.</p>
                   </div>
                </div>
             </div>
          </div>

          {/* 3D Token Visual */}
          <div className="relative">
             {/* Background Glow */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-verent-green opacity-20 blur-[100px] rounded-full"></div>
             
             {/* Token Image Slot */}
             <div className="relative z-10 animate-float">
               <img 
                 src={tokenImage}
                 alt="$VRNT Token" 
                 className="w-full h-auto object-contain mix-blend-multiply"
               />
             </div>

             {/* Revenue Cards Overlay */}
             <div className="absolute bottom-0 right-0 transform translate-y-12 translate-x-4 md:translate-x-0 max-w-xs w-full hidden md:block">
                <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-gray-100 shadow-clay-sm">
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-medium text-gray-500 uppercase">Staking APY (Est.)</span>
                      <span className="font-mono font-bold text-verent-black">12-18%</span>
                   </div>
                   <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-verent-green h-full w-3/4"></div>
                   </div>
                   <p className="text-[10px] text-gray-400 mt-2">Paid in USDC from Real Yield</p>
                </div>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Tokenomics;