
import React from 'react';
import { WORKFLOW } from '../constants';
import { Rocket, ShieldCheck, Zap, Globe, Search } from 'lucide-react';

const Workflow: React.FC = () => {
  return (
    <section id="workflow" className="py-24 bg-slate-950/50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.4em] mb-4">Our Methodology</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white font-poppins mb-6">Battle-Tested Full-Stack Workflow</h3>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          <p className="mt-8 text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            How our expert team takes your project from a semantic audit to a high-performance global deployment.
          </p>
        </div>

        <div className="relative">
          {/* Central Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600 via-purple-600 to-transparent transform -translate-x-1/2 opacity-30"></div>
          
          <div className="space-y-20">
            {WORKFLOW.map((item, index) => (
              <div key={item.step} className={`flex flex-col lg:flex-row items-center gap-12 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Content Card */}
                <div className="flex-1 w-full text-center lg:text-left">
                  <article className={`glass p-10 rounded-[2.5rem] border border-white/5 hover:border-blue-500/30 transition-all card-3d group ${index % 2 === 0 ? 'lg:ml-auto' : 'lg:mr-auto'} max-w-xl relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 group-hover:scale-125 transition-all">
                      <Rocket className="w-24 h-24 text-white" />
                    </div>
                    
                    <span className="text-6xl font-black text-blue-500/10 mb-4 block font-poppins tabular-nums">0{item.step}</span>
                    <h4 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">{item.title}</h4>
                    <p className="text-slate-400 leading-relaxed text-lg">{item.description}</p>
                  </article>
                </div>
                
                {/* Step Circle */}
                <div className="relative flex items-center justify-center z-10">
                  <div className="w-16 h-16 bg-slate-900 border-2 border-blue-600 rounded-full flex items-center justify-center text-white font-black text-2xl shadow-[0_0_30px_rgba(37,99,235,0.3)] transform transition-transform group-hover:scale-110">
                    {item.step}
                  </div>
                </div>
                
                <div className="flex-1 hidden lg:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
