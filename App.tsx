
import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Link, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Workflow from './components/Workflow';
import About from './components/About';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import { ArrowUp, Rocket, Github, Twitter, Linkedin, MessageCircle, ArrowLeft, Globe, Zap, ShieldCheck } from 'lucide-react';
import { WHATSAPP_NUMBER, BUSINESS_NAME, DOMAIN } from './constants';

// ScrollToTop component to handle both route changes and hash anchors
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);
  return null;
};

// Global Layout
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showScrollTop, setShowScrollTop] = React.useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=Hi Skill Up Expert team, I'm interested in your Full-Stack services.`, '_blank');
  };

  return (
    <div className="min-h-screen selection:bg-blue-600 selection:text-white overflow-x-hidden bg-slate-950 text-slate-200">
      <Navbar />
      <main className="relative">{children}</main>
      
      <footer className="bg-slate-950 border-t border-white/5 pt-24 pb-12 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-blue-600 p-2 rounded-xl">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
                <span className="text-3xl font-black text-white uppercase font-poppins tracking-tighter">
                  {BUSINESS_NAME}
                </span>
              </div>
              <p className="text-slate-500 leading-relaxed max-w-md text-lg font-medium">
                Global full-stack team specializing in <strong className="text-white">AEO</strong>, <strong className="text-white">AI Automation</strong>, and premium <strong className="text-white">Website Development</strong>.
              </p>
              <div className="flex gap-4 mt-8">
                <a href="#" className="p-3 bg-white/5 hover:bg-blue-600 rounded-xl transition-all text-slate-400 hover:text-white"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="p-3 bg-white/5 hover:bg-blue-600 rounded-xl transition-all text-slate-400 hover:text-white"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="p-3 bg-white/5 hover:bg-blue-600 rounded-xl transition-all text-slate-400 hover:text-white"><Github className="w-5 h-5" /></a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-black mb-8 uppercase tracking-[0.2em] text-[10px]">Expert Solutions</h4>
              <ul className="space-y-4 text-slate-500 font-bold text-sm uppercase tracking-wider">
                <li><Link to="/services" className="hover:text-blue-500 transition-colors">Free Web Design</Link></li>
                <li><Link to="/workflow" className="hover:text-blue-500 transition-colors">Our Process</Link></li>
                <li><Link to="/about" className="hover:text-blue-500 transition-colors">Meet The Team</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black mb-8 uppercase tracking-[0.2em] text-[10px]">Direct Access</h4>
              <ul className="space-y-4 text-slate-500 font-bold text-sm uppercase tracking-wider">
                <li><Link to="/contact" className="hover:text-blue-500 transition-colors">Hire the Team</Link></li>
                <li><Link to="/faq" className="hover:text-blue-500 transition-colors">Support</Link></li>
                <li className="pt-6 border-t border-white/5">
                  <span className="block text-[9px] text-slate-600 mb-2 font-black uppercase tracking-[0.3em]">Global Hotline</span>
                  <a href={`tel:${WHATSAPP_NUMBER}`} className="text-white font-black text-xl hover:text-blue-500 transition-colors">{WHATSAPP_NUMBER}</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-slate-600 text-xs font-bold uppercase tracking-[0.15em]">
            <p>&copy; {new Date().getFullYear()} {DOMAIN}. Optimized for Global SEO & AEO.</p>
          </div>
        </div>
      </footer>

      {/* Floating UI Elements */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-[100]">
        {showScrollTop && (
          <button 
            onClick={() => window.scrollTo({top:0, behavior:'smooth'})} 
            className="w-14 h-14 glass text-white rounded-2xl flex items-center justify-center shadow-2xl hover:bg-blue-600 transition-all transform hover:-translate-y-2 border border-white/10"
          >
            <ArrowUp className="w-6 h-6" />
          </button>
        )}
        <button 
          onClick={handleWhatsApp} 
          className="w-16 h-16 bg-green-600 text-white rounded-2xl flex items-center justify-center shadow-2xl hover:bg-green-500 transition-all transform hover:scale-110 active:scale-95 shadow-green-600/50 btn-3d btn-3d-success"
        >
          <MessageCircle className="w-8 h-8 fill-current" />
        </button>
      </div>
    </div>
  );
};

const HomePage = () => (
  <>
    <Hero />
    <Services />
    <Workflow />
    <About />
    <FAQ />
    <Contact />
    <Testimonials />
  </>
);

const SinglePage: React.FC<{ title: string, subtitle: string, component: React.ReactNode }> = ({ title, subtitle, component }) => {
  return (
    <div className="pt-40 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-blue-500 font-black text-[10px] uppercase tracking-[0.3em] mb-8 hover:text-white transition-all">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <h1 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6 leading-none">{title}</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.2em] max-w-2xl mx-auto text-sm">{subtitle}</p>
          <div className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full mt-10 shadow-[0_0_20px_rgba(37,99,235,0.5)]"></div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/10 to-purple-600/10 blur-3xl opacity-50 -z-10"></div>
          {component}
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<SinglePage title="Our Tech Stack" subtitle="High-Performance Infrastructure & Custom AI Architectures" component={<Services />} />} />
          <Route path="/workflow" element={<SinglePage title="The Blueprint" subtitle="From Strategic Semantic Audits to Global Production Deployment" component={<Workflow />} />} />
          <Route path="/about" element={<SinglePage title="Elite Architects" subtitle="A Worldwide Collective of Full-Stack Engineers & AEO Specialists" component={<About />} />} />
          <Route path="/faq" element={<SinglePage title="Knowledge Base" subtitle="Answers to Your Strategic and Technical Inquiries" component={<FAQ />} />} />
          <Route path="/contact" element={<SinglePage title="Work With Us" subtitle="Initiate Your Global Scaling Strategy Today" component={<Contact />} />} />
          {/* Fallback to home */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
