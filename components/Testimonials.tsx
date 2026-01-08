
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(1);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Responsive items-to-show logic
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setItemsToShow(3);
      else if (window.innerWidth >= 768) setItemsToShow(2);
      else setItemsToShow(1);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalItems = TESTIMONIALS.length;
  const maxIndex = Math.max(0, totalItems - itemsToShow);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Keyboard navigation support
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      prevSlide();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
    }
  };

  // Auto-play feature
  useEffect(() => {
    const timer = setInterval(nextSlide, 8000); // Increased interval for better accessibility
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section 
      id="testimonials" 
      className="py-24 bg-slate-900/30 relative overflow-hidden"
      aria-labelledby="testimonials-heading"
      role="region"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="text-left">
            <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.4em] mb-4">Client Success</h2>
            <h3 id="testimonials-heading" className="text-4xl md:text-5xl font-black text-white font-poppins uppercase tracking-tight">Voices of Innovation</h3>
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mt-6 rounded-full" aria-hidden="true"></div>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={prevSlide}
              className="w-14 h-14 glass border border-white/10 rounded-2xl flex items-center justify-center text-white hover:bg-blue-600 hover:border-blue-500 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 active:scale-95 btn-3d"
              aria-label="Previous testimonial"
              aria-controls="testimonial-carousel-items"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-14 h-14 glass border border-white/10 rounded-2xl flex items-center justify-center text-white hover:bg-blue-600 hover:border-blue-500 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 active:scale-95 btn-3d"
              aria-label="Next testimonial"
              aria-controls="testimonial-carousel-items"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </header>

        <div 
          id="testimonial-carousel-items"
          className="relative overflow-hidden -mx-4 px-4"
          aria-live="polite"
        >
          <div 
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ 
              transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)`,
            }}
          >
            {TESTIMONIALS.map((t, idx) => {
              const isVisible = idx >= currentIndex && idx < currentIndex + itemsToShow;
              return (
                <div 
                  key={idx} 
                  className="px-4 shrink-0 transition-opacity duration-500"
                  style={{ width: `${100 / itemsToShow}%` }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${totalItems}`}
                  aria-hidden={!isVisible}
                >
                  <article 
                    className="card-3d glass p-8 md:p-10 rounded-[2.5rem] border border-white/5 hover:border-blue-500/30 transition-all flex flex-col h-full group focus-within:ring-2 focus-within:ring-blue-500/50"
                  >
                    <div className="mb-8 opacity-20 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 pop-element" aria-hidden="true">
                      <Quote className="w-12 h-12 text-blue-500" />
                    </div>
                    
                    <div className="flex gap-1 mb-6 pop-element" aria-label={`Rating: ${t.rating} out of 5 stars`}>
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < t.rating ? 'fill-blue-500 text-blue-500' : 'text-slate-700'}`} 
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-10 grow italic pop-element">
                      "{t.content}"
                    </p>

                    <div className="pt-8 border-t border-white/5 pop-element flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-black text-xl shadow-lg" aria-hidden="true">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-black text-xs uppercase tracking-widest mb-1">{t.name}</p>
                        <p className="text-blue-500/70 font-bold text-[10px] uppercase tracking-[0.2em]">{t.role}</p>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress Indicators */}
        <nav 
          className="flex justify-center gap-3 mt-12" 
          aria-label="Testimonial carousel pagination"
        >
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 ${currentIndex === i ? 'w-10 bg-blue-600' : 'w-2 bg-slate-700 hover:bg-slate-600'}`}
              aria-label={`Go to slide group ${i + 1}`}
              aria-current={currentIndex === i ? 'true' : 'false'}
            />
          ))}
        </nav>
      </div>
    </section>
  );
};

export default Testimonials;
