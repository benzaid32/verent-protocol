import React from 'react';

const solanaLogo = 'https://cryptologos.cc/logos/solana-sol-logo.svg?v=040';
const usdcLogo = 'https://cryptologos.cc/logos/usd-coin-usdc-logo.svg?v=040';
const privyLogo = new URL('../assets/partners/Privy_Symbol_Black.svg', import.meta.url).href;
const supabaseLogo = new URL('../assets/partners/supabase-logo-icon.svg', import.meta.url).href;
const vercelLogo = new URL('../assets/partners/vercel-icon-light.svg', import.meta.url).href;

const Partners: React.FC = () => {
  return (
    <section className="w-full border-y border-gray-100 bg-[#FDFDFD] py-12 md:py-20 relative z-10">
      <div className="container mx-auto px-6 md:px-12 text-center">
         <p className="text-[10px] md:text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.2em] mb-10 md:mb-16">
            Secured & Powered By Best-in-Class Infrastructure
         </p>
         
         <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 hover:opacity-100 transition-opacity duration-500">
            {/* Solana */}
            <a href="https://solana.com" target="_blank" rel="noreferrer" className="group transition-transform hover:scale-105 grayscale hover:grayscale-0 duration-300" title="Solana">
               <img src={solanaLogo} alt="Solana" className="h-5 md:h-7 w-auto" />
            </a>

            {/* Privy */}
            <a href="https://privy.io" target="_blank" rel="noreferrer" className="group transition-transform hover:scale-105 grayscale hover:grayscale-0 duration-300" title="Privy">
               <img src={privyLogo} alt="Privy" className="h-6 md:h-8 w-auto" />
            </a>

            {/* Supabase */}
            <a href="https://supabase.com" target="_blank" rel="noreferrer" className="group transition-transform hover:scale-105 grayscale hover:grayscale-0 duration-300" title="Supabase">
               <img src={supabaseLogo} alt="Supabase" className="h-6 md:h-8 w-auto" />
            </a>

            {/* USDC */}
            <a href="https://www.circle.com/en/usdc" target="_blank" rel="noreferrer" className="group transition-transform hover:scale-105 grayscale hover:grayscale-0 duration-300" title="USDC">
               <img src={usdcLogo} alt="USDC" className="h-6 md:h-8 w-auto" />
            </a>
            
            {/* Vercel */}
            <a href="https://vercel.com" target="_blank" rel="noreferrer" className="group transition-transform hover:scale-105 grayscale hover:grayscale-0 duration-300" title="Vercel">
               <img src={vercelLogo} alt="Vercel" className="h-5 md:h-6 w-auto" />
            </a>
         </div>
      </div>
    </section>
  );
};
export default Partners;