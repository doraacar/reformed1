import React, { useEffect, useState } from 'react';
import { Sparkles, Shield, Zap, ArrowRight } from 'lucide-react';

interface StatisticProps {
  number: number;
  label: string;
  suffix?: string;
  prefix?: string;
  delay: number;
}

const Statistic: React.FC<StatisticProps> = ({ number, label, suffix = '', prefix = '', delay }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const increment = number / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
          setCount(number);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, number]);

  return (
    <div className={`text-center transform transition-all duration-1000 ${
      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
    }`}>
      <div className="text-5xl md:text-6xl lg:text-7xl font-black mb-2">
        <span className="bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent">
          {prefix}{count.toLocaleString()}{suffix}
        </span>
      </div>
      <div className="text-white/80 text-sm md:text-base font-medium uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
};

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Premium Shine",
      description: "Mirror-like finish"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Long-Lasting Protection",
      description: "Weather resistant"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Fast Service",
      description: "On-site detailing"
    }
  ];

  return (
    <section id="home" className="relative w-full min-h-screen overflow-hidden bg-black">
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-0 left-0 w-[600px] h-[600px] bg-red-600/20 rounded-full blur-[120px] animate-pulse"
        />
        <div
          className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-red-700/10 rounded-full blur-[150px] animate-pulse"
          style={{
            animationDelay: '1s'
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)]" />
      </div>

      {/* Main Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat opacity-40"
          style={{
            backgroundImage: 'url(https://j7ptrdd2q7.ufs.sh/f/O28pM5hUrXW3gWBw2OTA4nvarVOk2dBDewmu3o6XtfHZcsl7)',
            filter: 'brightness(0.6) contrast(1.3) saturate(0.8)',
          }}
        />
      </div>

      {/* Geometric Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col justify-center min-h-screen max-w-7xl mx-auto px-8 lg:px-16 xl:px-24 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className={`inline-flex items-center space-x-2 bg-red-600/20 border border-red-600/40 px-4 py-2 backdrop-blur-sm transform transition-all duration-1000 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}>
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-red-400 text-sm font-medium uppercase tracking-wider">San Diego's Premier Mobile Detailing</span>
            </div>

            {/* Main Headline */}
            <div className={`transform transition-all duration-1000 delay-200 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-[0.95] tracking-tight mb-6">
                Transform Your
                <br />
                <span className="bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent">
                   Ride
                </span>
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-transparent" />
            </div>

            {/* Description */}
            <div className={`transform transition-all duration-1000 delay-400 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}>
              <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-xl">
                Professional mobile detailing that brings showroom quality to your doorstep. Experience the difference with our expert care.
              </p>
            </div>

            {/* Feature Pills */}
            <div className={`flex flex-wrap gap-4 transform transition-all duration-1000 delay-600 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}>
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 bg-white/5 border border-white/10 px-5 py-3 backdrop-blur-md hover:bg-white/10 transition-all duration-300 group hover:scale-105 hover:shadow-lg"
                >
                  <div className="text-red-500 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{feature.title}</div>
                    <div className="text-white/60 text-xs">{feature.description}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 transform transition-all duration-1000 delay-800 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}>
              <button
                onClick={() => scrollToSection('contact')}
                className="group bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-5 text-lg font-bold transition-all duration-300 flex items-center justify-center space-x-2 shadow-[0_0_30px_rgba(220,38,38,0.3)] hover:scale-105 hover:shadow-lg"
              >
                <span>Book Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="tel:+16195926432"
                className="border-2 border-white/30 text-white px-8 py-5 text-lg font-bold transition-all duration-300 text-center backdrop-blur-sm hover:scale-105 hover:shadow-lg"
              >
                (619) 592-6432
              </a>
            </div>
          </div>

          {/* Right Side - Stats Cards */}
          <div className={`transform transition-all duration-1000 delay-400 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
          }`}>
            <div className="grid grid-cols-2 gap-6">
              {/* Large Featured Stat */}
              <div className="col-span-2 bg-gradient-to-br from-red-600/20 to-red-900/20 border border-red-600/30 p-8 backdrop-blur-md transition-all duration-500 group hover:scale-105 hover:shadow-lg">
                <Statistic
                  number={1000}
                  suffix="+"
                  label="Happy Clients"
                  delay={800}
                />
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-center justify-center space-x-2 text-white/60">
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-700 border-2 border-black" />
                      ))}
                    </div>
                    <span className="text-sm">Join our satisfied customers</span>
                  </div>
                </div>
              </div>

              {/* Small Stats */}
              <div className="bg-white/5 border border-white/10 p-6 backdrop-blur-md hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:shadow-lg">
                <Statistic
                  number={4}
                  suffix="+"
                  label="Years"
                  delay={1000}
                />
              </div>

              <div className="bg-white/5 border border-white/10 p-6 backdrop-blur-md hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:shadow-lg">
                <Statistic
                  number={98}
                  suffix="%"
                  label="Satisfaction"
                  delay={1200}
                />
              </div>
            </div>

            {/* Floating Card */}
            <div className="mt-6 bg-black/40 border border-red-600/40 p-6 backdrop-blur-md hover:bg-black/60 transition-all duration-500 hover:scale-105 hover:shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">Satisfaction Guaranteed</h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    Not happy? We'll make it right or your money back. That's our promise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;