
import React from 'react';
import Button3D from './Button3D';
import { WHATSAPP_NUMBER, BUSINESS_NAME, SPECIAL_OFFER } from '../constants';
import { MessageSquare, Phone, Mail, MapPin, Sparkles, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Hi Skill Up Expert, I am interested in your Free Business Website offer and AI/SEO services.`, '_blank');
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div className="space-y-10">
            <header>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-600/20 text-emerald-400 text-xs font-black uppercase tracking-[0.2em] mb-6">
                <Sparkles className="w-4 h-4" /> Global Availability 24/7
              </div>
              <h2 className="text-5xl font-black text-white font-poppins leading-tight mb-6 uppercase tracking-tighter">
                Transform Your <br/> <span className="text-blue-500">Digital Presence</span>
              </h2>
              <p className="text-slate-400 text-xl leading-relaxed max-w-lg">
                Connect with our senior architects today. Whether you need a free business website or high-level AI automation, we are ready to scale.
              </p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="glass p-6 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all group">
                <Phone className="text-blue-500 w-8 h-8 mb-4 group-hover:scale-110 transition-transform" />
                <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-1">Expert Line</p>
                <a href={`tel:${WHATSAPP_NUMBER}`} className="text-white font-bold text-lg hover:text-blue-400 transition-colors">{WHATSAPP_NUMBER}</a>
              </div>

              <div className="glass p-6 rounded-3xl border border-white/5 hover:border-purple-500/30 transition-all group">
                <Mail className="text-purple-500 w-8 h-8 mb-4 group-hover:scale-110 transition-transform" />
                <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-1">Global HQ</p>
                <p className="text-white font-bold text-lg truncate">hello@skillupexpert.online</p>
              </div>
            </div>

            <div className="relative group overflow-hidden p-10 rounded-[2.5rem] glass border border-blue-500/20 bg-blue-600/10 transition-all hover:bg-blue-600/15">
              <div className="relative z-10">
                <h4 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">Claim Your Free Offer</h4>
                <p className="text-slate-300 mb-8 leading-relaxed italic">"{SPECIAL_OFFER}"</p>
                <Button3D variant="success" onClick={handleWhatsApp} className="w-full flex items-center justify-center gap-3 py-5 text-sm">
                  <MessageSquare className="w-6 h-6 fill-current" /> Chat With Lead Expert
                </Button3D>
              </div>
              {/* Animated Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/20 blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
            </div>
          </div>

          <div className="lg:mt-8">
            <div className="glass p-8 md:p-12 rounded-[3rem] border border-white/10 shadow-3xl bg-slate-900/40 relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-blue-600 px-8 py-2 rounded-full font-black text-white text-xs uppercase tracking-widest shadow-xl">
                Quick Estimate
              </div>
              
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <label className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] ml-2">Full Name</label>
                    <input type="text" className="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all placeholder:text-slate-600" placeholder="Enter your name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] ml-2">Email Address</label>
                    <input type="email" className="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all placeholder:text-slate-600" placeholder="email@company.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] ml-2">Service Selection</label>
                    <select className="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all appearance-none cursor-pointer">
                      <option>Free Business Website + SEO</option>
                      <option>AI Automation Workflow</option>
                      <option>AEO / Semantic Optimization</option>
                      <option>Full-Stack Consultation</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] ml-2">Project Brief</label>
                    <textarea rows={4} className="w-full bg-slate-800/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-600/50 transition-all placeholder:text-slate-600" placeholder="Describe your vision..."></textarea>
                  </div>
                </div>
                
                <button className="w-full group bg-white text-slate-900 py-6 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1 shadow-2xl flex items-center justify-center gap-3 btn-3d">
                  Launch Request <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
