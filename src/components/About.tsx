import React from 'react';
import { Award, Users, Clock, Heart } from 'lucide-react';

const About: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stats = [
    {
      icon: <Award className="w-8 h-8" />,
      number: "4+",
      label: "Years Experience"
    },
    {
      icon: <Users className="w-8 h-8" />,
      number: "1,000+",
      label: "Happy Customers"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      number: "24/7",
      label: "Customer Support"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      number: "100%",
      label: "Satisfaction Rate"
    }
  ];

  const values = [
    {
      title: "Quality First",
      description: "We use only premium products and proven techniques to ensure exceptional results every time."
    },
    {
      title: "Attention to Detail",
      description: "Every inch of your vehicle receives meticulous care from our trained professionals."
    },
    {
      title: "Customer Satisfaction",
      description: "Your happiness is our priority. We're not satisfied until you're completely thrilled with the results."
    },
    {
      title: "Eco-Friendly",
      description: "We're committed to using environmentally responsible products and water-saving techniques."
    }
  ];

  return (
    <section id="about" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About Reformed Mobile Detailing
          </h2>
          <p className="text-white text-lg max-w-3xl mx-auto leading-relaxed">
            Founded on a passion for automotive excellence, we've been transforming vehicles
            and exceeding expectations for over a decade.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Story Section */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Our Story
            </h3>
            <div className="space-y-6 text-white leading-relaxed">
              <p>
               Reformed Mobile Detailing was established in 2025, built on a foundation of four years of dedicated experience in automotive care. The idea for the business emerged after investing in a high-priced detailing service that didn’t meet expectations. Instead of discouragement, it sparked a commitment to raise the standard of what professional detailing should look like.
              </p>
              <p>
                What began as a personal hobby developed into a refined skill set and a passion for excellence. I invested in professional-grade tools, advanced techniques, and a customer-focused approach that brings premium detailing directly to your doorstep. Every vehicle is treated with the same precision and respect as if it were my own—ensuring both quality and integrity in the work performed.
              </p>
              <p>
                At Reformed Mobile Detailing, the mission is simple: deliver exceptional results, provide honest value, and elevate the detailing experience for every customer.
              </p>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative">
            <div
              className="w-full h-96 bg-cover bg-center bg-no-repeat rounded-lg"
              style={{
                backgroundImage: 'url(https://j7ptrdd2q7.ufs.sh/f/O28pM5hUrXW3s7jJMUxKm27liFfVwjke4ESc3zd5qNHo1RMn)',
                filter: 'brightness(0.9) contrast(1.1)'
              }}
            />
            <div className="absolute inset-0 bg-black/20 rounded-lg" />
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-red-500 mb-4 flex justify-center">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-red-500 mb-2">
                {stat.number}
              </div>
              <div className="text-white text-sm font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Values Section */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
            What Sets Us Apart
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="gradient-card-hover border border-red-900 p-8">
                <h4 className="text-xl font-bold text-white mb-4">
                  {value.title}
                </h4>
                <p className="text-white leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <p className="text-white mb-8 text-lg">
            Experience the Reformed Mobile Detailing difference for yourself
          </p>
          <button onClick={() => scrollToSection('contact')} className="bg-white text-black px-8 py-4 text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;