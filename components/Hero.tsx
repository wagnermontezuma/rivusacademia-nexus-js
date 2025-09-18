'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { HERO_SLIDES, ChevronLeftIcon, ChevronRightIcon } from '../constants';

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex(prevIndex => (prevIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000);
    return () => clearInterval(slideInterval);
  }, [nextSlide]);

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <section className="relative h-[90vh] md:h-screen w-full flex items-center justify-center text-white overflow-hidden -mt-[80px]">
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{ backgroundImage: `url(${currentSlide.image})` }}
        key={currentIndex}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-rivus-dark/90 via-rivus-dark/50 to-transparent"></div>

      <div className="relative z-10 text-center container mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4 animate-fade-in-down">
          {currentSlide.title}
        </h1>
        <p className="text-lg md:text-xl text-rivus-text-muted mb-8 max-w-2xl mx-auto animate-fade-in-up">
          {currentSlide.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#cta" className="bg-rivus-orange text-white font-bold py-3 px-8 rounded-lg hover:bg-rivus-orange-hover transform hover:scale-105 transition-all duration-300 w-full sm:w-auto">
            Matricule-se Agora
          </a>
          <a href="#structure" className="bg-transparent border-2 border-rivus-orange text-rivus-orange font-bold py-3 px-8 rounded-lg hover:bg-rivus-orange hover:text-white transition-all duration-300 w-full sm:w-auto">
            Conheça a Estrutura
          </a>
        </div>
      </div>

      {/* Navigation */}
      <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/30 rounded-full hover:bg-black/50 transition-colors">
        <ChevronLeftIcon className="h-8 w-8" />
      </button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/30 rounded-full hover:bg-black/50 transition-colors">
        <ChevronRightIcon className="h-8 w-8" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-3 w-3 rounded-full transition-colors ${currentIndex === index ? 'bg-rivus-orange' : 'bg-white/50'}`}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
