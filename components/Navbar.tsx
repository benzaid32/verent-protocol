import React, { useState, useEffect } from 'react';
import { Activity, ArrowLeft, Menu, X, Code, ChevronRight, ExternalLink } from 'lucide-react';
import { ViewMode } from '../types';

const logo = new URL('../assets/favicon/favicon-32x32.png', import.meta.url).href;

interface NavbarProps {
  currentView?: ViewMode;
  onNavigate?: (mode: ViewMode) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView = 'landing', onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when view changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [currentView]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    if (currentView === 'docs') {
      onNavigate?.('landing');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (view: ViewMode) => {
    setIsMobileMenuOpen(false);
    onNavigate?.(view);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:py-5 md:px-12 transition-all duration-300 border-b ${
          scrolled || isMobileMenuOpen 
            ? 'bg-white/90 backdrop-blur-md border-gray-200/60 shadow-sm' 
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="flex items-center gap-2 cursor-pointer group z-50" onClick={() => handleNavClick('landing')}>
          <div className="w-8 h-8 bg-verent-black rounded-lg flex items-center justify-center transition-transform group-hover:scale-105 shadow-lg shadow-verent-black/20">
            <img src={logo} alt="Verent logo" className="w-5 h-5 object-contain" />
          </div>
          <span className="font-sans font-bold text-lg tracking-tight text-verent-black">Verent</span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center">
          {currentView === 'landing' ? (
            <>
              {/* Primary Links */}
              <div className="flex items-center gap-8 text-[13px] font-semibold text-gray-500 mr-10 tracking-wide">
                <button onClick={() => scrollToSection('technology')} className="hover:text-verent-black transition-colors uppercase tracking-wider">Stake-to-Rent</button>
                <button onClick={() => scrollToSection('protocol')} className="hover:text-verent-black transition-colors uppercase tracking-wider">Identity & Trust</button>
                <button onClick={() => scrollToSection('master-plan')} className="hover:text-verent-black transition-colors uppercase tracking-wider">Master Plan</button>
                <button onClick={() => scrollToSection('tokenomics')} className="hover:text-verent-black transition-colors uppercase tracking-wider">Tokenomics</button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <a 
                    href="https://demo.verent.xyz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-xs font-bold text-verent-black bg-white rounded-lg hover:bg-gray-50 transition-all active:scale-95 flex items-center gap-2 border border-gray-200 hover:border-gray-300"
                >
                    <ExternalLink size={14} />
                    VERENT DEMO
                </a>
                <button 
                    onClick={() => handleNavClick('docs')}
                    className="px-4 py-2 text-xs font-bold text-verent-black bg-gray-100 rounded-lg hover:bg-gray-200 transition-all active:scale-95 flex items-center gap-2 border border-transparent hover:border-gray-300"
                >
                    <Code size={14} />
                    Audit & Code
                </button>
                <button 
                    onClick={() => scrollToSection('waitlist')}
                    className="px-5 py-2 text-xs font-bold bg-verent-black text-white rounded-lg hover:bg-gray-800 transition-all active:scale-95 shadow-lg shadow-gray-400/20 hover:shadow-gray-400/40"
                >
                    JOIN WAITLIST
                </button>
              </div>
            </>
          ) : (
            <button 
              onClick={() => handleNavClick('landing')}
              className="px-4 py-2 text-sm font-medium text-verent-gray hover:text-verent-black transition-colors flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              Back to Home
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden z-50 p-2 text-verent-black active:scale-95 transition-transform"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-white z-40 flex flex-col pt-28 px-6 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}>
          <div className="flex flex-col h-full pb-10">
            {currentView === 'landing' ? (
              <>
                <div className="flex flex-col space-y-2">
                   <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 pl-1">Navigation</p>
                   
                   {[
                     { id: 'technology', label: 'Stake-to-Rent' },
                     { id: 'protocol', label: 'Identity & Trust' },
                     { id: 'master-plan', label: 'Master Plan' },
                     { id: 'tokenomics', label: 'Tokenomics' },
                   ].map((item) => (
                      <button 
                        key={item.id}
                        onClick={() => scrollToSection(item.id)} 
                        className="flex items-center justify-between w-full py-4 border-b border-gray-100 group active:bg-gray-50 transition-colors"
                      >
                          <span className="text-xl font-medium text-verent-black">{item.label}</span>
                          <ChevronRight size={20} className="text-gray-300 group-active:text-verent-black transition-colors" />
                      </button>
                   ))}
                </div>
                
                <div className="mt-auto flex flex-col gap-3">
                    <a 
                        href="https://demo.verent.xyz/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="w-full py-4 rounded-xl bg-white border border-gray-100 text-verent-black font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                    >
                       <ExternalLink size={18} />
                       VERENT DEMO
                    </a>
                    <button 
                        onClick={() => handleNavClick('docs')} 
                        className="w-full py-4 rounded-xl bg-gray-50 border border-gray-100 text-verent-black font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                    >
                       <Code size={18} />
                       Audit & Code
                    </button>
                    <button 
                      onClick={() => scrollToSection('waitlist')}
                      className="w-full py-4 bg-verent-black text-white rounded-xl font-bold shadow-xl shadow-gray-300 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
                    >
                      JOIN WAITLIST
                    </button>
                </div>
              </>
            ) : (
              <div className="h-full flex flex-col">
                 <button 
                    onClick={() => handleNavClick('landing')}
                    className="flex items-center gap-4 text-xl font-bold p-4 bg-gray-50 rounded-2xl mb-4"
                 >
                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
                        <ArrowLeft size={20} />
                    </div>
                    Back to Home
                 </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;