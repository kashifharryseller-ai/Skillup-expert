
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Rocket, ChevronDown, Sparkles, MessageCircle } from 'lucide-react';
import { BUSINESS_NAME, SERVICES, SPECIAL_OFFER, WHATSAPP_NUMBER } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on navigation
  useEffect(() => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Solutions', href: '/services' },
    { name: 'Workflow', href: '/workflow' },
    { name: 'About Team', href: '/about' },
    { name: 'FAQs', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=Hi Skill Up Expert team, I am on your website and want to discuss a project.`, '_blank');
  };

  return (
    <div className="fixed w-full z-50 transition-all duration-300 top-0">
      {/* Promo Bar */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-700 py-2.5 text-center text-[10px] md:text-xs font-black text-white flex items-center justify-center gap-2 px-4 shadow-xl uppercase tracking-widest">
        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
        {SPECIAL_OFFER}
        <Link to="/contact" className="underline hover:text-white/80 ml-2">Claim Today</Link>
      </div>

      <nav className={`glass border-b border-white/5 transition-all duration-500 ${scrolled ? 'py-3 shadow-2xl bg-slate-900/95' : 'py-5 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <Link to="/" className="flex items-center gap-3 group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <div className="bg-blue-600 p-2 rounded-xl group-hover:scale-110 group-hover:rotate-6 transition-all shadow-xl shadow-blue-500/20">
                <Rocket className="text-white w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black text-white tracking-tighter uppercase font-poppins leading-none">
                  {BUSINESS_NAME}
                </span>
                <span className="text-[9px] text-blue-400 font-bold tracking-[0.3em] uppercase mt-0.5">Global Expert Team</span>
              </div>
            </Link>
            
            <div className="hidden lg:block">
              <div className="flex items-center space-x-1">
                <div 
                  className="relative group px-2 py-4"
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <button className="flex items-center gap-1.5 text-slate-300 hover:text-white px-3 py-2 font-bold text-xs uppercase tracking-widest transition-all">
                    Services <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isDropdownOpen && (
                    <div className="absolute top-[90%] left-0 w-80 glass rounded-[2.5rem] border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.7)] overflow-hidden dropdown-animate mt-2 p-3 bg-slate-900">
                      {SERVICES.map((s) => (
                        <Link key={s.id} to="/services" className="flex items-start gap-4 px-5 py-4 rounded-2xl hover:bg-blue-600/10 hover:border-blue-500/20 border border-transparent transition-all group/item mb-1 text-left">
                          <div className="mt-1 opacity-70 group-hover/item:opacity-100 group-hover/item:scale-110 transition-all text-blue-400">{s.icon}</div>
                          <div>
                            <span className="font-black block mb-0.5 text-white uppercase text-[11px] tracking-wider">{s.title}</span>
                            <span className="text-[10px] text-slate-500 block leading-tight">Expert Execution</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {navLinks.slice(1).map((link) => (
                  <Link key={link.name} to={link.href} className="text-slate-300 hover:text-white px-4 py-2 font-bold text-xs uppercase tracking-widest transition-all">
                    {link.name}
                  </Link>
                ))}
                
                <button onClick={handleWhatsApp} className="ml-4 flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl font-black hover:bg-green-500 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-green-600/20 btn-3d-success text-[10px] uppercase tracking-widest">
                  <MessageCircle className="w-4 h-4" /> Whatsapp
                </button>
              </div>
            </div>

            <div className="lg:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-slate-300 hover:text-white p-2.5 glass rounded-xl border border-white/10">
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden glass border-t border-white/5 max-h-[90vh] overflow-y-auto dropdown-animate bg-slate-900 shadow-3xl">
            <div className="px-6 py-8 space-y-6 text-left">
              <div>
                <p className="text-blue-500 font-black text-[10px] uppercase tracking-[0.4em] mb-6">Our Expertise</p>
                <div className="grid grid-cols-1 gap-2">
                  {SERVICES.map((s) => (
                    <Link key={s.id} to="/services" className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl hover:bg-blue-600/10 transition-all">
                      <div className="scale-75 text-blue-400">{s.icon}</div>
                      <span className="text-white font-black uppercase text-xs tracking-wider">{s.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link key={link.name} to={link.href} className="text-slate-400 hover:text-white block py-4 text-sm font-black uppercase tracking-widest border-b border-white/5 last:border-0">
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="pt-4">
                <Link to="/contact" className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl shadow-blue-500/20 btn-3d">
                  Claim Free Website <Rocket className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
