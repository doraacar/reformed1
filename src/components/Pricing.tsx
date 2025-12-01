import React from 'react';
import { Check, Star, Crown } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Pricing: React.FC = () => {
  const headerAnimation = useScrollAnimation();
  const cardsAnimation = useScrollAnimation();
  const additionalAnimation = useScrollAnimation();
  const guaranteeAnimation = useScrollAnimation();
  const ctaAnimation = useScrollAnimation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const packages = [
    {
      name: "Basic Combo",
      price: "$175",
      icon: <Check className="w-6 h-6" />,
      popular: false,
      description: "Complete interior and exterior cleaning for a refreshed finish.",
      features: [
        "Basic Interior Cleaning (Vacuum & wipe-down)",
        "Basic Exterior Hand Wash",
        "Wheel and tire cleaning",
        "Window polish & tire shine"
      ],
      buttonText: "Choose Basic Combo",
      singleServices: [
        { label: "Interior Only", price: "$100" },
        { label: "Exterior Only", price: "$100" }
      ]
    },
    {
      name: "Premium Combo",
      price: "$250",
      icon: <Star className="w-6 h-6" />,
      popular: true,
      description: "Comprehensive detailing of the entire vehicle — inside and out — for a showroom-ready result.",
      features: [
        "Deep cleaning of interior surfaces, vents, & panels",
        "Dashboard & center console detailing",
        "Foam wash & deep clean wheels",
        "High-gloss spray wax finish",
        "Condition leather or vinyl"
      ],
      buttonText: "Choose Premium Combo",
      singleServices: [
        { label: "Interior Only", price: "$150" },
        { label: "Exterior Only", price: "$150" }
      ]
    },
    {
      name: "Decon, Polish & Wax",
      price: "$400",
      icon: <Crown className="w-6 h-6" />,
      popular: false,
      description: "Advanced exterior decontamination and paint protection.",
      features: [
        "Decontamination & Clay Bar treatment",
        "Machine Polish & Wax application",
        "Includes Basic Wash",
        "Ceramic Coating Add-on available (+$200)"
      ],
      buttonText: "Choose Decon, Polish & Wax"
    }
  ];

  const additionalServices = [
    { service: "Engine Bay Cleaning", price: "$50" },
    { service: "Pet Hair Removal", price: "$50 – $100" },
    { service: "Headlight Restoration", price: "$50 – $100" },
    { service: "Seat Extraction", price: "$100" },
    { service: "Carpet Extraction", price: "$80" }
  ];

  return (
    <section id="pricing" className="py-20 gradient-pricing">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div 
          ref={headerAnimation.ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            headerAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Service Packages
          </h2>
          <p className="text-white text-lg max-w-3xl mx-auto leading-relaxed">
            Choose the perfect package for your vehicle's needs. All packages include
            our satisfaction guarantee and premium products.
          </p>
        </div>

        {/* Pricing Cards */}
        <div 
          ref={cardsAnimation.ref}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20"
        >
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative border-2 p-8 transition-all duration-700 hover:scale-105 hover:shadow-2xl ${
                pkg.popular ? 'border-red-600 bg-gradient-to-br from-black to-red-950/20' : 'border-red-900 bg-gradient-to-br from-black to-gray-950'
              } ${
                cardsAnimation.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`
              }}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-red-600 text-white px-4 py-2 text-sm font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Package Header */}
              <div className="text-center mb-8">
                <div className="text-red-500 mb-4 flex justify-center">
                  {pkg.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {pkg.name}
                </h3>
                <div className="text-4xl font-bold text-red-500 mb-4">
                  {pkg.price}
                </div>
                <p className="text-white text-sm leading-relaxed">
                  {pkg.description}
                </p>
              </div>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-white text-sm flex items-start">
                    <Check className="w-4 h-4 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Single Services (for Basic and Premium only) */}
              {pkg.singleServices && (
                <div className="mb-8 pb-8 border-t border-red-900">
                  <p className="text-red-300 text-xs uppercase tracking-wider mb-4 mt-4">
                    Or choose individual services:
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {pkg.singleServices.map((service, serviceIndex) => (
                      <div
                        key={serviceIndex}
                        className="border border-red-900 p-3 text-center transition-all duration-300 hover:scale-105 hover:shadow-lg"
                      >
                        <div className="text-white text-xs font-medium mb-1">
                          {service.label}
                        </div>
                        <div className="text-red-500 font-semibold text-sm">
                          {service.price}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA Button */}
              <button
                onClick={() => scrollToSection('contact')}
                className={`w-full py-4 text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  pkg.popular
                    ? 'bg-white text-black'
                    : 'border-2 border-red-600 text-white'
                }`}
              >
                {pkg.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div 
          ref={additionalAnimation.ref}
          className={`gradient-card-hover border border-red-900 p-8 transition-all duration-1000 ${
            additionalAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Additional Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((item, index) => (
              <div key={index} className="flex justify-between items-center py-3 border-b border-red-900 last:border-b-0">
                <span className="text-white">{item.service}</span>
                <span className="text-red-500 font-semibold">{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantee Section */}
        <div 
          ref={guaranteeAnimation.ref}
          className={`text-center mt-16 gradient-card-hover p-8 transition-all duration-1000 ${
            guaranteeAnimation.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <h3 className="text-xl font-bold text-white mb-4">
            100% Satisfaction Guarantee
          </h3>
          <p className="text-white leading-relaxed max-w-2xl mx-auto">
            We stand behind our work. If you're not completely satisfied with our service,
            we'll make it right or provide a full refund. Your happiness is our commitment.
          </p>
        </div>

        {/* CTA Section */}
        <div
          ref={ctaAnimation.ref}
          className={`text-center mt-16 transition-all duration-1000 ${
            ctaAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-white mb-8 text-lg">
            Ready to book your service?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => scrollToSection('contact')} className="bg-white text-black px-8 py-4 text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg">
              Book Online
            </button>
            <a href="tel:+16195926432" className="border-2 border-red-600 text-white px-8 py-4 text-base font-medium transition-all duration-300 text-center hover:scale-105 hover:shadow-lg">
              Call (619) 592-6432
            </a>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-red-200 text-sm leading-relaxed">
            Prices may vary depending on vehicle size and condition.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;