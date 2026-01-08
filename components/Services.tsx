
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-900/50 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/20 text-blue-400 text-xs font-black uppercase tracking-widest mb-6">
            <Sparkles className="w-4 h-4" />
            Limited Offer: $0 Setup
          </div>
          <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.3em] mb-4">Core Competencies</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white font-poppins mb-6 uppercase tracking-tight">Full-Stack Digital Infrastructure</h3>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-8"></div>
          <p className="mt-6 text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed font-medium">
            We operate as a complete <strong className="text-white">Full-Stack Expert Team</strong>. Our primary mission is Establishing your base with a <strong className="text-white underline decoration-blue-500">Free Business Website</strong>, then scaling it with AI and AEO.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {SERVICES.map((service) => (
            <article 
              key={service.id} 
              id={service.id} 
              className="card-3d glass p-10 rounded-3xl border border-slate-700/40 hover:border-blue-500/50 flex flex-col h-full group scroll-mt-32 overflow-hidden relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur opacity-0 group-hover:opacity-10 transition duration-500"></div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-8 inline-flex p-5 bg-blue-600/10 rounded-2xl group-hover:bg-blue-600/20 transition-all duration-300 pop-element">
                  {service.icon}
                </div>
                
                <h4 className="text-2xl font-black text-white mb-6 font-poppins pop-element uppercase tracking-tight">
                  {service.title}
                </h4>
                
                <p className="text-slate-400 mb-8 leading-relaxed grow pop-element text-sm">
                  {service.description}
                </p>
                
                <ul className="space-y-4 mb-8 pop-element">
                  {service.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-300 font-bold text-xs uppercase tracking-wide">
                      <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-auto pop-element">
                  <Link to="/contact" className="inline-flex items-center gap-2 text-blue-400 font-black text-xs uppercase tracking-[0.2em] hover:text-white transition-all group/link">
                    Start Now <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
