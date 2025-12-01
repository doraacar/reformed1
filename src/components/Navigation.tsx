import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-black/90 backdrop-blur-md' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Company Name - Top Left */}
          <div className="flex-shrink-0">
            <div className="flex items-center space-x-3">
              <img
                src="https://j7ptrdd2q7.ufs.sh/f/O28pM5hUrXW30blQ57eZWTSnaRG4p9wAybHktscM5NuiBCjg"
                alt="Reformed Mobile Detailing Logo"
                className="w-10 h-10 md:w-14 md:h-14 rounded-full object-cover border-2 border-red-600/60"
              />
              <h1 className="text-white text-sm sm:text-lg md:text-2xl font-bold tracking-tight" style={{ fontFamily: 'Arial, sans-serif' }}>
                Reformed Mobile Detailing
              </h1>
            </div>
          </div>

          {/* Desktop Navigation - Center */}
          <div className="hidden md:flex items-center justify-center space-x-8 flex-1">
            <button onClick={() => scrollToSection('home')} className="text-white transition-all duration-300 text-sm font-medium hover:scale-110">
              Home
            </button>
            <button onClick={() => scrollToSection('services')} className="text-white transition-all duration-300 text-sm font-medium hover:scale-110">
              Services
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white transition-all duration-300 text-sm font-medium hover:scale-110">
              About Us
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-white transition-all duration-300 text-sm font-medium hover:scale-110">
              Pricing
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-white transition-all duration-300 text-sm font-medium hover:scale-110">
              Contact Us
            </button>
          </div>

          {/* Phone Number and CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:+16195926432" className="text-white transition-all duration-300 text-sm font-medium hover:scale-110">
              (619) 592-6432
            </a>
            <button onClick={() => scrollToSection('contact')} className="bg-white text-black px-6 py-3 text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-red-600/40">
            <div className="px-8 py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="w-full text-left text-white transition-all duration-300 text-base font-medium py-2 hover:scale-110 origin-left">
                Home
              </button>
              <button onClick={() => scrollToSection('services')} className="w-full text-left text-white transition-all duration-300 text-base font-medium py-2 hover:scale-110 origin-left">
                Services
              </button>
              <button onClick={() => scrollToSection('about')} className="w-full text-left text-white transition-all duration-300 text-base font-medium py-2 hover:scale-110 origin-left">
                About Us
              </button>
              <button onClick={() => scrollToSection('pricing')} className="w-full text-left text-white transition-all duration-300 text-base font-medium py-2 hover:scale-110 origin-left">
                Pricing
              </button>
              <button onClick={() => scrollToSection('contact')} className="w-full text-left text-white transition-all duration-300 text-base font-medium py-2 hover:scale-110 origin-left">
                Contact Us
              </button>
              <div className="border-t border-red-600/40 pt-3 mt-3 space-y-3">
                <a href="tel:+16195926432" className="block text-white transition-all duration-300 text-base font-medium py-2 hover:scale-110 origin-left">
                  (619) 592-6432
                </a>
                <button onClick={() => scrollToSection('contact')} className="w-full bg-white text-black px-6 py-3 text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;