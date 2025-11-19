import React, { useState } from 'react';
import { Database, Globe, Layers, Cpu, Code, HardDrive, Info } from 'lucide-react';

const Technology: React.FC = () => {
  const [trustScore, setTrustScore] = useState(50); // 0 to 100

  // Calculate collateral based on trust score (Simple inverted linear for demo)
  // RC = V * (1 - T/100)
  // Let's assume a fixed asset value of $5000 for the demo
  const ASSET_VALUE = 5000;
  const collateralReq = Math.round(ASSET_VALUE * (1 - (trustScore / 100)));
  const collateralPercent = 100 - trustScore;

  const getTier = (score: number) => {
      if (score < 20) return { label: "Tier 0 (Anon)", color: "text-red-400" };
      if (score < 50) return { label: "Tier 1 (Social)", color: "text-orange-400" };
      if (score < 85) return { label: "Tier 2 (Verified)", color: "text-yellow-400" };
      return { label: "Tier 3 (Pro)", color: "text-verent-green" };
  };

  const tier = getTier(trustScore);

  return (
    <section id="technology" className="py-16 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="mb-12 md:mb-24 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-verent-black mb-6">
            Hybrid DePIN Architecture
          </h2>
          <p className="text-lg md:text-xl text-verent-gray max-w-2xl font-medium">
            A Hub and Spoke model balancing blockchain security with UX performance.
          </p>
        </div>

        {/* Tech Stack Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 md:mb-32">
          {/* Layer 1 */}
          <div className="clay-card p-8 flex flex-col justify-between h-full">
             <div>
               <div className="flex items-center justify-between mb-8">
                 <div className="p-3 bg-gray-100 rounded-xl text-verent-black"><Layers size={24} /></div>
                 <span className="text-[10px] font-mono font-bold bg-gray-200/50 px-3 py-1 rounded-full text-gray-600 tracking-wide">SOLANA</span>
               </div>
               <h3 className="text-xl font-bold mb-3 text-verent-black">Settlement Layer</h3>
               <p className="text-sm text-gray-500 leading-relaxed font-medium mb-6">
                 Handles all payments, escrow locks, and collateral slashing. 
                 Chosen for 65k TPS throughput and sub-cent transaction costs essential for micro-rentals.
               </p>
             </div>
             <div className="p-4 bg-white/50 rounded-xl font-mono text-[10px] text-gray-500 border border-gray-100 shadow-inner-light">
                <div className="flex items-center gap-2 mb-1"><Code size={10}/> program_id: verent_protocol</div>
                <div className="flex items-center gap-2"><Cpu size={10}/> framework: anchor</div>
             </div>
          </div>

          {/* Layer 2 */}
          <div className="clay-card p-8 flex flex-col justify-between h-full">
             <div>
               <div className="flex items-center justify-between mb-8">
                 <div className="p-3 bg-gray-100 rounded-xl text-verent-black"><Globe size={24} /></div>
                 <span className="text-[10px] font-mono font-bold bg-gray-200/50 px-3 py-1 rounded-full text-gray-600 tracking-wide">PRIVY + DID</span>
               </div>
               <h3 className="text-xl font-bold mb-3 text-verent-black">Identity Layer</h3>
               <p className="text-sm text-gray-500 leading-relaxed font-medium mb-6">
                 The "Trust Engine". Manages embedded wallets and social connections.
                 Soulbound Tokens (SBT) accumulate on-chain reputation points.
               </p>
             </div>
             <div className="p-4 bg-white/50 rounded-xl font-mono text-[10px] text-gray-500 border border-gray-100 shadow-inner-light">
                <div className="flex items-center gap-2 mb-1">type: Soulbound_Token</div>
                <div className="flex items-center gap-2">metric: Reputation_Points (RP)</div>
             </div>
          </div>

          {/* Layer 3 */}
          <div className="clay-card p-8 flex flex-col justify-between h-full">
             <div>
               <div className="flex items-center justify-between mb-8">
                 <div className="p-3 bg-gray-100 rounded-xl text-verent-black"><Database size={24} /></div>
                 <span className="text-[10px] font-mono font-bold bg-gray-200/50 px-3 py-1 rounded-full text-gray-600 tracking-wide">SUPABASE + IPFS</span>
               </div>
               <h3 className="text-xl font-bold mb-3 text-verent-black">Data Availability</h3>
               <p className="text-sm text-gray-500 leading-relaxed font-medium mb-6">
                 Hybrid storage. Supabase for mutable metadata (calendars) and IPFS for immutable evidence logs ensuring censorship-resistant disputes.
               </p>
             </div>
             <div className="p-4 bg-white/50 rounded-xl font-mono text-[10px] text-gray-500 border border-gray-100 shadow-inner-light">
                <div className="flex items-center gap-2 mb-1"><HardDrive size={10}/> storage: arweave</div>
                <div className="flex items-center gap-2">content: proof_of_condition</div>
             </div>
          </div>
        </div>

        {/* Stake To Rent Simulator - Interactive */}
        <div className="bg-[#111] text-white rounded-[2.5rem] p-6 md:p-16 overflow-hidden relative shadow-2xl border border-gray-800">
           {/* HUD Grid Background */}
           <div className="absolute inset-0 opacity-10 pointer-events-none" 
                style={{backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px'}}>
           </div>
           
           {/* Glow Blob */}
           <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-verent-green/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
           
           <div className="relative z-10">
             <div className="max-w-2xl mb-12 md:mb-16">
               <div className="flex items-center gap-2 text-verent-green font-mono text-xs font-bold uppercase tracking-widest mb-4">
                  <span className="w-2 h-2 bg-verent-green rounded-full animate-pulse"></span>
                  Interactive Demo
               </div>
               <h3 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">The Stake-to-Rent Model</h3>
               <p className="text-gray-400 text-lg font-light leading-relaxed">
                 Prove your trustworthiness on-chain to unlock capital efficiency. Drag the slider to simulate how reputation impacts your upfront cost.
               </p>
             </div>

             <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
                
                {/* The Equation Card (Left) */}
                <div className="flex-1 space-y-8">
                   <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-verent-green"></div>
                        <p className="font-mono text-xs text-verent-green mb-4 uppercase tracking-widest opacity-70 flex justify-between">
                            <span>Algorithm Output</span>
                            <span>Asset Value: $5,000</span>
                        </p>
                        
                        <div className="mb-2 text-sm text-gray-400">Required Collateral</div>
                        <div className="text-5xl md:text-6xl font-mono font-bold text-white tracking-tighter transition-all duration-200">
                             ${collateralReq.toLocaleString()}
                        </div>
                        
                        <div className="mt-8 flex items-center gap-4">
                            <div className="flex-1 bg-gray-800 rounded-full h-3 overflow-hidden">
                                <div 
                                    className="h-full bg-white transition-all duration-300 ease-out"
                                    style={{ width: `${collateralPercent}%` }}
                                ></div>
                            </div>
                            <span className="font-mono text-sm font-bold text-white w-12 text-right">{collateralPercent}%</span>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-2 font-mono uppercase">Percentage of asset value locked</p>
                   </div>

                   {/* Dynamic Explanation */}
                   <div className="flex items-start gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                        <Info className="text-verent-green shrink-0 mt-1" size={20} />
                        <p className="text-sm text-gray-400 leading-relaxed">
                            At a <strong className="text-white">{trustScore}% Trust Score</strong>, the protocol algorithmically determines that you only need to collateralize <strong className="text-white">{collateralPercent}%</strong> of the asset's value.
                        </p>
                   </div>
                </div>

                {/* The Simulator Controls (Right) */}
                <div className="flex-1 flex flex-col justify-center pb-6 lg:pb-0">
                    <div className="mb-10">
                        <div className="flex justify-between items-end mb-6">
                            <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Your Trust Score</label>
                            <span className={`font-mono text-2xl font-bold transition-colors ${tier.color}`}>{trustScore}/100</span>
                        </div>
                        
                        {/* Custom Slider - Increased touch area for mobile */}
                        <div className="relative h-16 flex items-center">
                            <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={trustScore} 
                                onChange={(e) => setTrustScore(parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer focus:outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-8 [&::-webkit-slider-thumb]:h-8 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_20px_rgba(255,255,255,0.5)] [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110 active:[&::-webkit-slider-thumb]:scale-125"
                            />
                        </div>
                        <div className="flex justify-between mt-0 text-[10px] font-mono text-gray-600 uppercase tracking-wider">
                            <span>Anon (0)</span>
                            <span>Social (50)</span>
                            <span>Pro (100)</span>
                        </div>
                    </div>

                    {/* Current Tier Badge */}
                    <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/10">
                        <div className="text-sm text-gray-400">Current Status</div>
                        <div className={`px-4 py-2 rounded-full bg-white/10 border border-white/10 font-mono font-bold text-sm uppercase tracking-wide ${tier.color}`}>
                            {tier.label}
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

export default Technology;