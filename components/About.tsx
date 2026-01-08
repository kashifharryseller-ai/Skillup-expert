
import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_NAME, DOMAIN, TEAM_MEMBERS } from '../constants';
import { ShieldCheck, Globe2, Rocket, ArrowRight, Zap, Code, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-slate-900/50 to-slate-950 relative overflow-hidden scroll-mt-24">
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 blur-[120px] -translate-y-1/2 -translate-x-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 blur-[120px] translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
          <div className="relative group">
            <div className="relative z-10 aspect-square md:aspect-video rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.6)] group-hover:rotate-1 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
                alt="Skill Up Expert Full Stack Team" 
                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
            </div>
            
            <div className="absolute -bottom-8 -right-4 md:-right-8 glass p-8 md:p-12 rounded-[2.5rem] border border-blue-500/30 shadow-2xl card-3d z-20">
              <div className="flex items-center gap-5">
                <div className="bg-blue-600 p-4 rounded-2xl shadow-lg">
                  <Globe2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-4xl font-black text-white leading-none">100%</p>
                  <p className="text-blue-400 font-bold text-[11px] uppercase tracking-[0.2em] mt-2">Global Success Rate</p>
                </div>
              </div>
            </div>
          </div>

          <article className="space-y-10">
            <header>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 text-blue-400 text-xs font-black uppercase tracking-[0.3em] mb-6">
                <ShieldCheck className="w-4 h-4" /> Trusted Global Agency
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white leading-[1.1] font-poppins tracking-tighter uppercase">
                A Unified <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600">Full-Stack Team</span>
              </h2>
            </header>
            
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-medium">
              <p>
                Operating globally via <span className="text-white font-black underline decoration-blue-500/50">{DOMAIN}</span>, {BUSINESS_NAME} is more than just a service provider—we are your technical foundation. We bring together elite senior engineers and AI developers under one vision.
              </p>
              <p>
                Our philosophy is simple: <strong className="text-white uppercase tracking-wider text-sm italic">Eliminate technical friction.</strong> By handling the complex engineering of websites, AI agents, and AEO protocols, we allow you to focus on your core business value.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-blue-500 mt-1" />
                  <div>
                    <h4 className="text-white font-black text-xs uppercase tracking-widest">Rapid Scaling</h4>
                    <p className="text-[11px] text-slate-500">From concept to global deployment in weeks.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Code className="w-5 h-5 text-purple-500 mt-1" />
                  <div>
                    <h4 className="text-white font-black text-xs uppercase tracking-widest">Premium Code</h4>
                    <p className="text-[11px] text-slate-500">Clean, scalable, and fully documented.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <Link to="/workflow" className="inline-flex items-center gap-4 bg-white text-slate-900 px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-2 shadow-2xl btn-3d text-sm">
                View Our Process <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </article>
        </div>

        {/* Detailed Team Grid */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-blue-500 font-black text-[10px] uppercase tracking-[0.5em] mb-4">
               <Users className="w-4 h-4" /> Meet The Team
            </div>
            <h3 className="text-3xl font-black text-white uppercase tracking-widest mb-4 font-poppins">The Digital Architects</h3>
            <div className="w-16 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, i) => (
              <div key={i} className="glass p-8 md:p-10 rounded-[2.5rem] border border-white/5 hover:border-blue-500/30 transition-all card-3d group text-center md:text-left">
                <div className="mb-6 inline-flex p-5 bg-white/5 rounded-2xl group-hover:bg-blue-600/10 transition-all text-blue-400 shadow-inner">
                  {member.icon}
                </div>
                <h4 className="text-2xl font-black text-white uppercase tracking-tight mb-2 font-poppins">{member.name}</h4>
                <p className="text-blue-500 font-bold text-[10px] uppercase tracking-[0.2em] mb-6">{member.role}</p>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
