
import React, { useState } from 'react';
import { FAQS } from '../constants';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-950/80 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-600/10 text-purple-400 text-xs font-black uppercase tracking-[0.3em] mb-6">
            <HelpCircle className="w-4 h-4" /> Global Support
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white font-poppins mb-6">Frequently Asked Questions</h2>
          <p className="text-slate-400 text-lg">Direct answers to help you understand our AEO, SEO, and AI Automation workflows.</p>
        </header>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <article 
              key={index} 
              className={`glass rounded-3xl border transition-all duration-500 overflow-hidden ${openIndex === index ? 'border-blue-500/50 bg-blue-600/5 shadow-[0_20px_50px_rgba(37,99,235,0.1)]' : 'border-white/5 hover:border-white/10'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-8 text-left group"
                aria-expanded={openIndex === index}
              >
                <span className={`text-lg md:text-xl font-bold transition-colors ${openIndex === index ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                  {faq.question}
                </span>
                <div className={`p-2 rounded-full transition-all duration-500 ${openIndex === index ? 'bg-blue-600 text-white rotate-180' : 'bg-white/5 text-slate-500 group-hover:bg-white/10'}`}>
                  <ChevronDown className="w-5 h-5" />
                </div>
              </button>
              
              <div 
                className={`transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-8 pb-8 text-slate-400 leading-relaxed text-lg border-t border-white/5 pt-6 mx-4 mb-4">
                  {faq.answer}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
