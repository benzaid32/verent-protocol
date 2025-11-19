import React, { useState, useEffect } from 'react';
import { ChevronDown, Copy, Check, AlertCircle, Info, Shield, Zap, Lock, TrendingUp, Server, Code2 } from 'lucide-react';

// --- Reusable Components ---

const Callout: React.FC<{ type?: 'info' | 'warning' | 'success'; title: string; children: React.ReactNode }> = ({ type = 'info', title, children }) => {
  let styles = 'bg-blue-50 border-blue-100 text-blue-900';
  let Icon = Info;
  let iconColor = 'text-blue-500';

  if (type === 'warning') {
    styles = 'bg-amber-50 border-amber-100 text-amber-900';
    Icon = AlertCircle;
    iconColor = 'text-amber-600';
  } else if (type === 'success') {
    styles = 'bg-emerald-50 border-emerald-100 text-emerald-900';
    Icon = Shield;
    iconColor = 'text-emerald-600';
  }

  return (
    <div className={`p-4 md:p-6 rounded-xl border ${styles} my-8 flex gap-4`}>
       <Icon className={`shrink-0 mt-0.5 ${iconColor}`} size={20} />
       <div>
         <h4 className="font-bold text-sm mb-2 uppercase tracking-wide">{title}</h4>
         <div className="text-sm opacity-90 leading-relaxed">{children}</div>
       </div>
    </div>
  );
};

const CodeBlock: React.FC<{ code: string; filename?: string; language?: string }> = ({ code, filename = 'example', language = 'rust' }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="rounded-xl overflow-hidden bg-[#0d1117] shadow-2xl my-8 border border-gray-800 group ring-1 ring-white/10 relative max-w-full">
            {/* MacOS Window Header */}
            <div className="bg-[#161b22] px-4 py-3 flex items-center justify-between border-b border-gray-800">
                <div className="flex items-center gap-4">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]"></div>
                        <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]"></div>
                        <div className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]"></div>
                    </div>
                    <span className="text-xs text-gray-400 font-mono opacity-60 flex items-center gap-2">
                        <Code2 size={10} />
                        {filename}
                    </span>
                </div>
                <button 
                   onClick={handleCopy}
                   className="text-gray-500 hover:text-white transition-colors p-1.5 rounded-md hover:bg-white/10"
                   title="Copy to clipboard"
                >
                    {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                </button>
            </div>
            <div className="relative">
                <pre className="p-5 md:p-8 overflow-x-auto text-xs md:text-sm font-mono leading-relaxed text-[#e6edf3] custom-scrollbar bg-[#0d1117]">
                    {code}
                </pre>
            </div>
        </div>
    );
};

const SectionNavigation: React.FC<{ prev?: {id: string, title: string}, next?: {id: string, title: string}, onNavigate: (id: string) => void }> = ({ prev, next, onNavigate }) => {
    return (
        <div className="flex flex-col sm:flex-row gap-4 mt-20 pt-8 border-t border-gray-100">
            {prev ? (
                <button onClick={() => onNavigate(prev.id)} className="flex-1 group text-left p-6 rounded-2xl border border-gray-200 hover:border-verent-black/30 transition-all hover:shadow-lg bg-white active:scale-[0.98]">
                    <span className="text-xs text-gray-400 font-mono uppercase tracking-wider mb-2 block group-hover:text-verent-black transition-colors">Previous Section</span>
                    <span className="text-base font-bold text-verent-black flex items-center gap-2">
                        <span className="group-hover:-translate-x-1 transition-transform text-gray-400 group-hover:text-verent-black">←</span> {prev.title}
                    </span>
                </button>
            ) : <div className="flex-1"></div>}
            
            {next ? (
                <button onClick={() => onNavigate(next.id)} className="flex-1 group text-right p-6 rounded-2xl border border-gray-200 hover:border-verent-black/30 transition-all hover:shadow-lg bg-white active:scale-[0.98]">
                    <span className="text-xs text-gray-400 font-mono uppercase tracking-wider mb-2 block group-hover:text-verent-black transition-colors">Next Section</span>
                    <span className="text-base font-bold text-verent-black flex items-center justify-end gap-2">
                        {next.title} <span className="group-hover:translate-x-1 transition-transform text-gray-400 group-hover:text-verent-black">→</span>
                    </span>
                </button>
            ) : <div className="flex-1"></div>}
        </div>
    );
}

// --- Main Component ---

const Docs: React.FC = () => {
  const [activeSection, setActiveSection] = useState('executive-summary');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sections = [
    { id: 'executive-summary', title: '1.0 Executive Summary' },
    { id: 'protocol-architecture', title: '2.0 Protocol Architecture' },
    { id: 'economic-model', title: '3.0 Economic Model' },
    { id: 'token-distribution', title: '4.0 Distribution & Supply' },
    { id: 'smart-contracts', title: '5.0 Slashing & Security' },
    { id: 'risk-engine', title: '6.0 Risk Engine' },
  ];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        const offset = 120;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
        setActiveSection(id);
        setMobileMenuOpen(false);
    }
  };

  // Spy on scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
        const scrollPosition = window.scrollY + 180; // Increased offset for better triggering
        
        for (const section of sections) {
            const element = document.getElementById(section.id);
            if (element) {
                const top = element.offsetTop;
                const height = element.offsetHeight;
                
                if (scrollPosition >= top && scrollPosition < top + height) {
                    setActiveSection(section.id);
                    break;
                }
            }
        }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeIndex = sections.findIndex(s => s.id === activeSection);
  const prevSection = activeIndex > 0 ? sections[activeIndex - 1] : undefined;
  const nextSection = activeIndex < sections.length - 1 ? sections[activeIndex + 1] : undefined;

  return (
    <div className="flex flex-col md:flex-row pt-20 min-h-screen bg-[#FAFAFA] font-sans text-gray-900">
      
      {/* Desktop Sidebar */}
      <aside className="w-72 fixed top-20 bottom-0 left-0 overflow-y-auto border-r border-gray-200 bg-white hidden md:block px-6 py-12 z-40 custom-scrollbar">
        <div className="flex items-center gap-3 mb-12 px-2">
            <div className="w-2 h-2 bg-verent-green rounded-full animate-pulse shadow-[0_0_8px_rgba(46,204,113,0.5)]"></div>
            <span className="text-[10px] font-mono font-bold text-gray-900 uppercase tracking-widest">Verent Whitepaper v1.2</span>
        </div>
        
        <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6 px-3">Table of Contents</h4>
        <ul className="space-y-1 relative">
          {/* Active Indicator Line */}
          <div 
            className="absolute left-0 w-0.5 bg-verent-black transition-all duration-300 ease-out"
            style={{
                top: `${activeIndex * 40}px`,
                height: '32px',
                display: activeIndex === -1 ? 'none' : 'block'
            }}
          />

          {sections.map((section) => (
            <li key={section.id}>
              <button
                onClick={() => scrollTo(section.id)}
                className={`text-[13px] font-medium w-full text-left py-2.5 px-4 rounded-r-lg transition-all duration-200 border-l-2 truncate ${
                  activeSection === section.id
                    ? 'bg-gray-50 text-verent-black border-transparent font-bold'
                    : 'text-gray-500 border-transparent hover:text-verent-black hover:bg-gray-50'
                }`}
              >
                {section.title}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-16 px-3 border-t border-gray-100 pt-8">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Developer Resources</h4>
            <a href="#" className="flex items-center gap-3 text-[13px] font-medium text-gray-500 hover:text-verent-black py-2 transition-colors group">
                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-verent-black transition-colors"></span> GitHub Repository
            </a>
            <a href="#" className="flex items-center gap-3 text-[13px] font-medium text-gray-500 hover:text-verent-black py-2 transition-colors group">
                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-verent-black transition-colors"></span> Smart Contract Audits
            </a>
            <a href="#" className="flex items-center gap-3 text-[13px] font-medium text-gray-500 hover:text-verent-black py-2 transition-colors group">
                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-verent-black transition-colors"></span> Investor Deck
            </a>
        </div>
      </aside>

      {/* Mobile Sticky Nav 
          Updated Top Offset: 64px aligns perfectly with the bottom of the main Navbar on mobile.
      */}
      <div className="md:hidden sticky top-[64px] z-30 px-4 py-3 bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-sm transition-all">
         <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-full flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-verent-black active:scale-[0.99] transition-transform"
         >
            <span className="flex items-center gap-2 truncate">
                <span className="text-gray-400 font-normal text-xs uppercase tracking-wider">Jump to:</span>
                {sections.find(s => s.id === activeSection)?.title || 'Overview'}
            </span>
            <ChevronDown size={16} className={`transition-transform duration-300 text-gray-400 shrink-0 ${mobileMenuOpen ? 'rotate-180' : ''}`} />
         </button>
         
         {mobileMenuOpen && (
             <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-2xl max-h-[60vh] overflow-y-auto animate-fade-in-up p-2 rounded-b-2xl mx-2 mt-2 border-t">
                 {sections.map(section => (
                     <button
                        key={section.id}
                        onClick={() => scrollTo(section.id)}
                        className={`w-full text-left px-4 py-4 rounded-xl text-sm mb-1 flex items-center justify-between active:scale-[0.98] transition-transform ${
                            activeSection === section.id ? 'bg-gray-50 font-bold text-verent-black border border-gray-100' : 'text-gray-600 font-medium'
                        }`}
                     >
                         {section.title}
                         {activeSection === section.id && <Check size={14} className="text-verent-black"/>}
                     </button>
                 ))}
             </div>
         )}
      </div>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-72 max-w-5xl mx-auto px-6 py-12 md:py-24 lg:pr-24 min-h-screen bg-white shadow-[-20px_0_40px_-20px_rgba(0,0,0,0.02)]">
        
        {/* EXECUTIVE SUMMARY */}
        <section id="executive-summary" className="mb-24 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-8">
            <span className="px-3 py-1 bg-verent-black text-white text-[10px] font-mono font-bold uppercase rounded tracking-wide">Whitepaper v1.2</span>
            <span className="text-xs text-gray-400 font-mono">Updated October 2024</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-verent-black mb-10 tracking-tight leading-[1.1]">The Liquidity Layer for Hardware</h1>
          
          <div className="prose prose-lg text-gray-600 leading-relaxed mb-10">
             <p className="text-xl md:text-2xl text-gray-900 font-medium mb-8">
                Verent is the decentralized settlement layer for the $120B physical rental economy, built on Solana.
             </p>
             <p>
                Traditional rental markets suffer from a massive efficiency gap: <strong className="text-verent-black">Trust is expensive.</strong> Legacy rental houses charge 40-60% premiums to cover insurance, overhead, and manual credit verification. This centralized friction prices out 40% of the market and leaves billions in hardware value sitting idle.
             </p>
             <p>
                Verent solves this by replacing the intermediary with two cryptographic primitives: <strong className="text-verent-black">Portable DID Reputation</strong> (Privy) and <strong className="text-verent-black">Programmatic Escrow</strong> (Solana/USDC).
             </p>
          </div>
          
          <Callout type="success" title="The Opportunity">
             We are not just building a marketplace. We are building the <strong>financial rails</strong> for physical assets. By tokenizing the "Right to Use", we unlock new capital efficiency for hardware owners (yield) and renters (access).
          </Callout>
          
          <SectionNavigation next={sections[1]} onNavigate={scrollTo} />
        </section>

        {/* PROTOCOL ARCHITECTURE */}
        <section id="protocol-architecture" className="mb-24 pt-10 border-t border-gray-100">
           <h2 className="text-3xl md:text-4xl font-bold text-verent-black mb-8 tracking-tight">2.0 Protocol Architecture</h2>
           <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-3xl">
               The protocol utilizes a "Hub and Spoke" architecture to balance the high-throughput requirements of consumer apps with the security guarantees of a settlement layer.
           </p>
           
           <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="p-8 rounded-3xl border border-gray-200 bg-gray-50/50 flex flex-col hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-verent-black text-white rounded-lg"><Lock size={20} /></div>
                        <h3 className="font-bold text-verent-black text-lg">Settlement Hub</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">
                        Built on <strong>Solana</strong>. Handles all financial logic with sub-second finality:
                    </p>
                    <ul className="list-disc list-inside text-sm text-gray-500 space-y-2 mt-auto">
                        <li><strong>USDC</strong> Standard for Payments</li>
                        <li>Escrow Locking & Release</li>
                        <li>Collateral Slashing</li>
                        <li>$VRNT Staking & Yield Distribution</li>
                    </ul>
                </div>
                <div className="p-8 rounded-3xl border border-gray-200 bg-gray-50/50 flex flex-col hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-verent-black text-white rounded-lg"><Shield size={20} /></div>
                        <h3 className="font-bold text-verent-black text-lg">Identity Spoke</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">
                        Powered by <strong>Privy + Verifiable Credentials</strong>.
                    </p>
                    <ul className="list-disc list-inside text-sm text-gray-500 space-y-2 mt-auto">
                        <li>Off-chain PII Encryption</li>
                        <li>On-chain Reputation Scoring (Soulbound)</li>
                        <li>Sybil Resistance</li>
                        <li>Cross-platform Reputation portability</li>
                    </ul>
                </div>
           </div>
           <SectionNavigation prev={sections[0]} next={sections[2]} onNavigate={scrollTo} />
        </section>

        {/* ECONOMIC MODEL */}
        <section id="economic-model" className="mb-24 pt-10 border-t border-gray-100">
            <h2 className="text-3xl md:text-4xl font-bold text-verent-black mb-8 tracking-tight">3.0 Economic Model</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl">
                The $VRNT token is not a reward token; it is a <strong className="text-verent-black">Work Token</strong> essential for the security of the network. It employs a "Safety Module" model similar to Aave or EigenLayer.
            </p>

            <div className="bg-verent-black rounded-3xl p-8 md:p-12 text-white mb-12 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-verent-green opacity-10 blur-[80px] rounded-full"></div>
                
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                    <Zap className="text-verent-green" />
                    The Verent Flywheel
                </h3>

                <div className="grid md:grid-cols-3 gap-8 relative z-10">
                    <div>
                        <span className="text-verent-green font-mono text-sm font-bold uppercase tracking-wider mb-2 block">Step 1</span>
                        <h4 className="font-bold text-lg mb-2">Staking</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Validators stake $VRNT into the <strong>Safety Module</strong> to underwrite insurance risks for hardware pools.
                        </p>
                    </div>
                    <div>
                        <span className="text-verent-green font-mono text-sm font-bold uppercase tracking-wider mb-2 block">Step 2</span>
                        <h4 className="font-bold text-lg mb-2">Lower Collateral</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Because risk is underwritten by stakers, Renters can access gear with minimal USDC collateral.
                        </p>
                    </div>
                    <div>
                        <span className="text-verent-green font-mono text-sm font-bold uppercase tracking-wider mb-2 block">Step 3</span>
                        <h4 className="font-bold text-lg mb-2">Real Yield</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Increased rental volume generates protocol fees. 50% of fees are paid to Stakers as <strong>Real Yield</strong> (in USDC).
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                <div>
                    <h3 className="text-xl font-bold text-verent-black mb-4">Value Accrual</h3>
                    <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                        The protocol charges a <strong className="text-verent-black">5% Take Rate</strong> on all rentals. This revenue is strictly allocated to sustain the token economy:
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <span className="font-medium text-gray-700">Safety Module Yield (USDC)</span>
                            <span className="font-mono font-bold text-verent-black">2.5%</span>
                        </li>
                        <li className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <span className="font-medium text-gray-700">DAO Treasury</span>
                            <span className="font-mono font-bold text-verent-black">1.5%</span>
                        </li>
                        <li className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <span className="font-medium text-gray-700">Buyback & Burn ($VRNT)</span>
                            <span className="font-mono font-bold text-verent-black">1.0%</span>
                        </li>
                    </ul>
                </div>
                <div className="flex items-center justify-center bg-gray-50 rounded-3xl border border-gray-200 p-8">
                    <div className="text-center">
                        <TrendingUp size={48} className="text-verent-black mx-auto mb-4" />
                        <p className="text-sm text-gray-500 font-medium">
                            The $VRNT token captures the <br /> GDP of the physical rental economy.
                        </p>
                    </div>
                </div>
            </div>

            <SectionNavigation prev={sections[1]} next={sections[3]} onNavigate={scrollTo} />
        </section>

        {/* TOKEN DISTRIBUTION */}
        <section id="token-distribution" className="mb-24 pt-10 border-t border-gray-100">
            <h2 className="text-3xl md:text-4xl font-bold text-verent-black mb-8 tracking-tight">4.0 Distribution & Supply</h2>
            
            <div className="flex flex-col md:flex-row md:items-center gap-8 mb-10">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 flex-1 hover:border-verent-black/10 transition-colors">
                    <p className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest mb-2">Total Fixed Supply</p>
                    <p className="text-3xl md:text-4xl font-mono font-bold text-verent-black tracking-tight break-all">1,000,000,000 <span className="text-lg text-gray-400 font-sans font-normal">VRNT</span></p>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 flex-1 hover:border-verent-black/10 transition-colors">
                    <p className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest mb-2">Network</p>
                    <p className="text-3xl md:text-4xl font-mono font-bold text-verent-black tracking-tight">Solana <span className="text-lg text-gray-400 font-sans font-normal">(SPL)</span></p>
                </div>
            </div>

            <p className="text-gray-600 mb-8 max-w-2xl">
                The Genesis allocation is designed to incentivize long-term alignment. Investor and Team tokens are subject to a 1-year cliff and 3-year linear vesting schedule.
            </p>

            <div className="space-y-3">
                {[
                    { label: 'Community & Ecosystem', percent: 45, color: 'bg-verent-green', tokens: '450,000,000' },
                    { label: 'Core Contributors', percent: 20, color: 'bg-gray-900', note: '4-year linear vest', tokens: '200,000,000' },
                    { label: 'Investors', percent: 15, color: 'bg-gray-500', note: '1-year cliff', tokens: '150,000,000' },
                    { label: 'Foundation Treasury', percent: 15, color: 'bg-gray-300', tokens: '150,000,000' },
                    { label: 'Advisors', percent: 5, color: 'bg-gray-200', tokens: '50,000,000' },
                ].map((item) => (
                    <div key={item.label} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 group p-2 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            <div className="w-16 text-right font-mono font-bold text-sm text-gray-900">{item.percent}%</div>
                            <div className="flex-1 sm:w-48 h-8 bg-gray-100 rounded-md overflow-hidden flex items-center relative">
                                <div className={`h-full ${item.color}`} style={{ width: `${item.percent}%` }}></div>
                            </div>
                        </div>
                        <div className="sm:w-64 pl-20 sm:pl-0">
                            <p className="text-xs font-bold text-verent-black uppercase tracking-wide">{item.label}</p>
                            <p className="text-[10px] text-gray-400 font-mono">{item.tokens} VRNT</p>
                        </div>
                    </div>
                ))}
            </div>
            <SectionNavigation prev={sections[2]} next={sections[4]} onNavigate={scrollTo} />
        </section>

        {/* SMART CONTRACTS */}
        <section id="smart-contracts" className="mb-24 pt-10 border-t border-gray-100">
            <h2 className="text-3xl md:text-4xl font-bold text-verent-black mb-8 tracking-tight">5.0 Smart Contracts & Slashing</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl">
                Security is paramount. The protocol enforces good behavior through algorithmic slashing conditions programmed directly into the Anchor (Solana) smart contracts.
            </p>
            
            <Callout type="warning" title="Slashing Mechanism">
                If a Staker (Validator) approves a malicious claim or if a Renter damages an item and refuses arbitration, the smart contract automatically executes a slash on their staked assets.
            </Callout>

            <CodeBlock 
                filename="programs/verent/src/slashing.rs" 
                language="rust"
                code={`#[program]
pub mod verent_protocol {
    use super::*;

    // Execute Slashing
    // Called by the Tribunal (Governance) or algorithmic triggers
    pub fn execute_slash(
        ctx: Context<ExecuteSlash>, 
        slash_amount: u64
    ) -> Result<()> {
        let stake_account = &mut ctx.accounts.stake_account;
        let insurance_pool = &mut ctx.accounts.insurance_pool;
        
        // Verify sufficient stake
        require!(
            stake_account.amount >= slash_amount,
            VerentError::InsufficientStake
        );

        // 1. Burn 50% of slashed tokens (Deflationary Pressure)
        let burn_amount = slash_amount / 2;
        token::burn(
            CpiContext::new(
                ctx.accounts.token_program.to_account_info(),
                token::Burn {
                    mint: ctx.accounts.mint.to_account_info(),
                    from: stake_account.to_account_info(),
                    authority: ctx.accounts.slashing_authority.to_account_info(),
                }
            ),
            burn_amount
        )?;

        // 2. Send 50% to Insurance Pool to cover lender losses (USDC equivalent)
        let transfer_amount = slash_amount - burn_amount;
        token::transfer(
            CpiContext::new(
                ctx.accounts.token_program.to_account_info(),
                token::Transfer {
                    from: stake_account.to_account_info(),
                    to: insurance_pool.to_account_info(),
                    authority: ctx.accounts.slashing_authority.to_account_info(),
                }
            ),
            transfer_amount
        )?;
        
        emit!(SlashExecuted {
            target: stake_account.owner,
            amount: slash_amount,
            timestamp: Clock::get()?.unix_timestamp
        });
        
        Ok(())
    }
}`}
            />
            <SectionNavigation prev={sections[3]} next={sections[5]} onNavigate={scrollTo} />
        </section>

        {/* RISK ENGINE */}
        <section id="risk-engine" className="mb-24 pt-10 border-t border-gray-100">
            <h2 className="text-3xl md:text-4xl font-bold text-verent-black mb-8 tracking-tight">6.0 Algorithmic Risk Engine</h2>
            <p className="text-lg text-gray-600 mb-8">
                Collateral requirements are not arbitrary. They are calculated in real-time based on a weighted Trust Score (0-100) derived from on-chain history and off-chain signals.
            </p>

            <CodeBlock 
                filename="backend/risk/scoring.py" 
                language="python"
                code={`def calculate_dynamic_collateral(asset_value_usdc, user_profile):
    """
    Determines required stablecoin (USDC) collateral based on 
    on-chain reputation and social graph density.
    """
    base_risk = 1.0
    
    # 1. History Factor (Past successful rentals via Solana history)
    if user_profile.successful_rentals > 50:
        base_risk -= 0.4
    elif user_profile.successful_rentals > 10:
        base_risk -= 0.2
        
    # 2. Social Graph Factor (Web of Trust via Privy)
    # If verified by 3+ high-rep users
    if user_profile.vouch_count >= 3:
        base_risk -= 0.2
        
    # 3. Staking Factor (Skin in the game)
    if user_profile.staked_vrnt > 10000:
        base_risk -= 0.35
        
    # Floor is 5% collateral (The "Deductible")
    # This 5% is held in escrow until item return
    final_risk_factor = max(base_risk, 0.05)
    
    required_collateral = asset_value_usdc * final_risk_factor
    
    return {
        "required_usdc": required_collateral,
        "risk_score": final_risk_factor * 100
    }`}
            />
            
            <div className="mt-16 p-8 bg-gray-50 rounded-3xl border border-gray-200">
                 <div className="flex items-center gap-4 mb-4">
                    <Server className="text-verent-black" />
                    <h3 className="font-bold text-verent-black">Infrastructure Status</h3>
                 </div>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
                    <div>
                        <p className="text-gray-400 mb-1">Network</p>
                        <p className="text-green-600 font-bold flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span> Solana Mainnet</p>
                    </div>
                    <div>
                        <p className="text-gray-400 mb-1">Settlement</p>
                        <p className="text-blue-600 font-bold">USDC (Circle)</p>
                    </div>
                    <div>
                        <p className="text-gray-400 mb-1">Oracle</p>
                        <p className="text-verent-black font-bold">Pyth Network</p>
                    </div>
                    <div>
                        <p className="text-gray-400 mb-1">Storage</p>
                        <p className="text-verent-black font-bold">Shadow Drive</p>
                    </div>
                 </div>
            </div>
            
            <SectionNavigation prev={sections[4]} onNavigate={scrollTo} />
        </section>

      </main>
    </div>
  );
};

export default Docs;