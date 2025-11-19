import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import Visual from './Visual';

interface HeroProps {
  onReadWhitepaper?: () => void;
}

const CHARS = "-_~=/*[]{}\\|<>";

// Forced font-mono on the scramble text prevents layout shifts (jitter) during animation
const ScrambleText: React.FC<{ text: string; className?: string; delay?: number }> = ({ text, className, delay = 0 }) => {
  const [displayText, setDisplayText] = useState(text);
  const iterations = useRef(0);

  useEffect(() => {
    const timeoutStart = setTimeout(() => {
        const interval = setInterval(() => {
            setDisplayText(prev => 
                text.split("").map((letter, index) => {
                    if (index < iterations.current) {
                        return text[index];
                    }
                    return CHARS[Math.floor(Math.random() * CHARS.length)];
                }).join("")
            );
            
            if (iterations.current >= text.length) { 
                clearInterval(interval);
            }
            
            iterations.current += 1 / 3;
        }, 30);

        return () => clearInterval(interval);
    }, delay);
  }, [text, delay]);

  return <span className={`font-mono ${className}`}>{displayText}</span>;
};

const Hero: React.FC<HeroProps> = ({ onReadWhitepaper }) => {
  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-[92vh] w-full flex items-center pt-28 pb-20 md:pt-32 overflow-hidden relative">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Content */}
          <div className="flex flex-col items-start max-w-3xl z-20 order-2 lg:order-1">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-gray-200 shadow-sm mb-8 animate-fade-in-up cursor-default hover:bg-white transition-all">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-verent-green opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-verent-green"></span>
                </span>
                <span className="text-[10px] font-mono font-bold text-verent-black tracking-widest uppercase">Private Round Open</span>
              </div>
              <span className="text-gray-300 h-3 w-px"></span>
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Beta v1.0</span>
            </div>

            {/* Main Heading with responsive adjustments */}
            <h1 className="text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold tracking-tighter text-verent-black leading-[1.1] md:leading-[0.95] mb-8">
              THE LIQUIDITY <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-gray-500 to-gray-300">
                  <ScrambleText text="LAYER FOR" delay={500} />
              </span> <br />
              HARDWARE.
            </h1>

            <p className="text-lg md:text-xl text-verent-gray max-w-lg font-medium leading-relaxed mb-10">
              Verent is the DePIN protocol optimizing RWA utilization via peer-to-peer rentals. We are capturing the <span className="text-verent-black font-semibold border-b border-gray-300">$500M crypto-event niche</span> today to prove the model.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <button 
                onClick={scrollToWaitlist}
                className="clay-button group relative w-full sm:w-auto px-8 py-4 bg-verent-black rounded-xl font-bold text-white transition-all active:scale-95 flex items-center justify-center gap-3 overflow-hidden shadow-xl shadow-gray-300/50"
              >
                <span className="relative z-10">Join Access List</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform text-verent-green" />
              </button>
              
              <button 
                onClick={onReadWhitepaper}
                className="w-full sm:w-auto px-8 py-4 bg-white border border-gray-200 rounded-xl font-bold text-verent-gray hover:text-verent-black hover:border-gray-300 hover:shadow-md transition-all flex items-center justify-center gap-2"
              >
                <FileText size={18} />
                <span>Read Whitepaper</span>
              </button>
            </div>

            {/* Stats Footer */}
            <div className="mt-12 md:mt-16 pt-8 border-t border-gray-200/60 w-full max-w-md hidden sm:block">
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider mb-1">Beachhead TAM</p>
                  <p className="text-xl font-bold text-verent-black tracking-tight font-mono">$500M</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider mb-1">Network</p>
                  <p className="text-xl font-bold text-verent-black tracking-tight font-mono">Solana</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider mb-1">Global TAM</p>
                  <p className="text-xl font-bold text-verent-black tracking-tight font-mono">$120B+</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-full flex items-center justify-center lg:justify-end pointer-events-none order-1 lg:order-2 min-h-[350px] lg:min-h-auto">
             <Visual />
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;