
import React from 'react';
import Button3D from './Button3D';
import { WHATSAPP_NUMBER } from '../constants';
import { ChevronRight, ShieldCheck, Globe, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const navigate = useNavigate();
  
  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=Hi Skill Up Expert, I want to claim the Free Website offer!`, '_blank');
  };

  return (
    <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-32 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-blue-500/30 text-blue-400 text-sm font-bold mb-8 animate-bounce">
            <Zap className="w-4 h-4 fill-current" />
            Special: Get Your Business Website Developed for FREE!
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black text-white leading-[1.1] mb-8 font-poppins tracking-tight">
            Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Global Empire</span> With Skill Up Expert
          </h1>
          
          <p className="max-w-3xl mx-auto text-lg md:text-2xl text-slate-400 mb-12 leading-relaxed">
            Leading the charge in <strong className="text-white">Full-Stack Development</strong>, <strong className="text-white">AI Automation</strong>, and <strong className="text-white">AEO/SEO</strong>. Empower your brand with our premium expert team.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <Button3D variant="primary" onClick={handleWhatsApp} className="w-full sm:w-auto flex items-center justify-center gap-2 group">
              Get Your Free Website <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button3D>
            <Button3D variant="outline" className="w-full sm:w-auto" onClick={() => navigate('/services')}>
              View All Services
            </Button3D>
          </div>

          <div className="flex flex-wrap justify-center gap-10 md:gap-16 text-slate-500 border-t border-slate-800/50 pt-16">
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck className="text-blue-500 w-8 h-8" />
              <span className="font-bold text-white uppercase text-[10px] tracking-widest">Full-Stack Experts</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Globe className="text-purple-500 w-8 h-8" />
              <span className="font-bold text-white uppercase text-[10px] tracking-widest">Worldwide Support</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Zap className="text-emerald-500 w-8 h-8" />
              <span className="font-bold text-white uppercase text-[10px] tracking-widest">AI Automation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
