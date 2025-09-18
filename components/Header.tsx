'use client';

import React, { useState, useEffect } from 'react';
import { NAV_LINKS, MenuIcon, XIcon } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-rivus-dark/90 backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold uppercase tracking-wider">
          Rivus <span className="text-rivus-orange">Academia</span>
        </a>
        
        <nav className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map(link => (
            <a key={link.label} href={link.href} className="text-rivus-text-light hover:text-rivus-orange transition-colors duration-300 font-medium">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <a href="#cta" className="hidden lg:inline-block bg-rivus-orange text-white font-bold py-2 px-6 rounded-lg hover:bg-rivus-orange-hover transform hover:scale-105 transition-all duration-300">
            Matricule-se
          </a>
          <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-rivus-dark pb-4">
          <nav className="flex flex-col items-center space-y-4">
            {NAV_LINKS.map(link => (
              <a key={link.label} href={link.href} className="text-rivus-text-light hover:text-rivus-orange transition-colors duration-300 font-medium" onClick={() => setIsOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#cta" className="bg-rivus-orange text-white font-bold py-2 px-6 rounded-lg hover:bg-rivus-orange-hover transform hover:scale-105 transition-all duration-300" onClick={() => setIsOpen(false)}>
              Matricule-se
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
