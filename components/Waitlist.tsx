import React, { useState } from 'react';
import { ArrowRight, Check, MessageSquare, UserPlus, Loader2 } from 'lucide-react';
import { submitToSupabase, WaitlistPayload, ContactPayload } from '../services/supabase';

const Waitlist: React.FC = () => {
  const [mode, setMode] = useState<'waitlist' | 'contact'>('waitlist');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    role: 'both' as 'renter' | 'lister' | 'both'
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email) return;
    
    setStatus('loading');
    setErrorMessage('');

    try {
        const action = mode === 'waitlist' ? 'join_waitlist' : 'send_message';
        
        let payload: WaitlistPayload | ContactPayload;
        
        if (mode === 'waitlist') {
            payload = { 
                email: formData.email, 
                role: formData.role 
            };
        } else {
            payload = { 
                email: formData.email, 
                name: formData.name, 
                message: formData.message 
            };
        }

        const result = await submitToSupabase(action, payload);

        if (result.success) {
            setStatus('success');
            setFormData({ name: '', email: '', message: '', role: 'both' });
            setTimeout(() => setStatus('idle'), 5000);
        } else {
            setStatus('error');
            setErrorMessage(result.error || 'Something went wrong. Please try again.');
        }
    } catch (err) {
        setStatus('error');
        setErrorMessage('Network error. Please try again later.');
    }
  };

  const toggleMode = (newMode: 'waitlist' | 'contact') => {
      setMode(newMode);
      setStatus('idle');
      setErrorMessage('');
  };

  return (
    <section id="waitlist" className="py-16 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-verent-black tracking-tighter mb-6">
                {mode === 'waitlist' ? 'Build with us.' : 'Get in touch.'}
            </h2>
            <p className="text-lg md:text-xl text-verent-gray mb-8 max-w-xl mx-auto font-medium">
                {mode === 'waitlist' 
                ? 'We are currently onboarding strategic partners and early hardware providers. Secure your spot.'
                : 'Have questions about the protocol or interested in a partnership? Send us a message directly.'
                }
            </p>
            
            {/* Toggle Pill */}
            <div className="inline-flex bg-gray-100/80 backdrop-blur-sm p-1.5 rounded-full shadow-inner-light">
                <button 
                    onClick={() => toggleMode('waitlist')}
                    className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${mode === 'waitlist' ? 'bg-white shadow-sm text-verent-black' : 'text-gray-400 hover:text-gray-600'}`}
                >
                    <UserPlus size={16} />
                    Access List
                </button>
                <button 
                    onClick={() => toggleMode('contact')}
                    className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${mode === 'contact' ? 'bg-white shadow-sm text-verent-black' : 'text-gray-400 hover:text-gray-600'}`}
                >
                    <MessageSquare size={16} />
                    Contact Team
                </button>
            </div>
          </div>
          
          {/* Form Container - Clay Ticket Style */}
          <div className="max-w-lg mx-auto">
             <div className="clay-card p-1 rounded-[2.5rem]">
                <div className="bg-white/50 rounded-[2.3rem] p-8 md:p-10 border border-white/50 backdrop-blur-sm">
                    {status === 'success' ? (
                        <div className="animate-fade-in-up py-12 flex flex-col items-center text-center gap-4">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-verent-green mb-2">
                                <Check size={32} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-verent-black mb-2">
                                    {mode === 'waitlist' ? "You're on the list!" : "Message sent!"}
                                </h3>
                                <p className="text-gray-500 font-medium">
                                    {mode === 'waitlist' ? "We'll notify you when the genesis block is mined." : "Our team will get back to you shortly."}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            
                            {/* Role Selection */}
                            {mode === 'waitlist' && (
                                <div className="animate-fade-in-up" style={{animationDelay: '0ms'}}>
                                    <label className="block text-[10px] font-mono font-bold text-gray-400 uppercase mb-3 tracking-widest">I am a...</label>
                                    <div className="grid grid-cols-3 gap-3">
                                        {['Renter', 'Lister', 'Both'].map((r) => {
                                            const val = r.toLowerCase() as 'renter' | 'lister' | 'both';
                                            const isActive = formData.role === val;
                                            return (
                                                <button
                                                    key={r}
                                                    type="button"
                                                    onClick={() => setFormData({...formData, role: val})}
                                                    className={`py-3 rounded-xl text-sm font-bold border-2 transition-all duration-200 ${
                                                        isActive
                                                        ? 'bg-verent-black text-white border-verent-black shadow-lg'
                                                        : 'bg-transparent border-gray-100 text-gray-400 hover:border-gray-300 hover:text-gray-600'
                                                    }`}
                                                >
                                                    {r}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Input Fields */}
                            <div className="space-y-4">
                                {mode === 'contact' && (
                                    <div className="animate-fade-in-up" style={{animationDelay: '50ms'}}>
                                        <input 
                                            type="text" 
                                            placeholder="Name" 
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            className="w-full bg-gray-50 px-6 py-4 rounded-2xl border-none shadow-inner-light outline-none text-verent-black placeholder:text-gray-400 focus:ring-2 focus:ring-verent-black/5 transition-all text-base font-medium"
                                        />
                                    </div>
                                )}

                                <div className="animate-fade-in-up" style={{animationDelay: '100ms'}}>
                                    <input 
                                        type="email" 
                                        placeholder="Email Address" 
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        className="w-full bg-gray-50 px-6 py-4 rounded-2xl border-none shadow-inner-light outline-none text-verent-black placeholder:text-gray-400 focus:ring-2 focus:ring-verent-black/5 transition-all text-base font-medium"
                                        required
                                    />
                                </div>

                                {mode === 'contact' && (
                                    <div className="animate-fade-in-up" style={{animationDelay: '150ms'}}>
                                        <textarea 
                                            placeholder="How can we help you?" 
                                            value={formData.message}
                                            onChange={(e) => setFormData({...formData, message: e.target.value})}
                                            className="w-full bg-gray-50 px-6 py-4 rounded-2xl border-none shadow-inner-light outline-none text-verent-black placeholder:text-gray-400 focus:ring-2 focus:ring-verent-black/5 transition-all min-h-[120px] resize-none text-base font-medium"
                                            required
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="pt-2 animate-fade-in-up" style={{animationDelay: '200ms'}}>
                                <button 
                                    type="submit" 
                                    disabled={status === 'loading'}
                                    className="w-full bg-verent-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-900 transition-all active:scale-95 shadow-xl hover:shadow-2xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 clay-button"
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <Loader2 size={20} className="animate-spin" />
                                            Processing...
                                        </>
                                    ) : (
                                        <>
                                            {mode === 'waitlist' ? 'Join Access List' : 'Send Message'}
                                            <ArrowRight size={20} className="text-verent-green" />
                                        </>
                                    )}
                                </button>
                            </div>
                            
                            {status === 'error' && (
                                <p className="text-red-500 text-sm text-center font-medium animate-pulse">
                                    {errorMessage}
                                </p>
                            )}
                        </form>
                    )}
                </div>
             </div>
          </div>

          {/* Simple Footer */}
          <div className="mt-24 text-center">
             <div className="flex justify-center gap-8 mb-6 text-sm font-medium text-gray-400">
                <a href="https://x.com/Verentinc" className="hover:text-verent-black transition-colors">Twitter</a>
                <a href="#" className="hover:text-verent-black transition-colors">Discord</a>
                <a href="#" className="hover:text-verent-black transition-colors">GitHub</a>
             </div>
             <div className="font-mono text-xs text-gray-300 uppercase tracking-widest">
                Verent Protocol © 2025
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Waitlist;