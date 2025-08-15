import React from 'react';
import { Code, Palette, Smartphone, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Code,
      title: 'Frontend Web Development',
      description: 'Building responsive, fast, and modern websites using HTML, CSS, JavaScript, and Bootstrap. Clean code and best practices guaranteed.',
      features: ['Responsive Design', 'Modern ES6+ JavaScript', 'Cross-browser Compatibility', 'Performance Optimization']
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Creating intuitive and beautiful user interfaces using Figma. From wireframes to high-fidelity prototypes.',
      features: ['Wireframing', 'Prototyping', 'User Research', 'Design Systems']
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Design',
      description: 'Ensuring your website looks and works perfectly on all devices. Mobile-first approach for optimal user experience.',
      features: ['Mobile Optimization', 'Touch-friendly Interface', 'Progressive Web Apps', 'Cross-platform Testing']
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Optimizing websites for speed and performance. Fast loading times and smooth user interactions.',
      features: ['Code Optimization', 'Image Compression', 'Lazy Loading', 'SEO Best Practices']
    }
  ];

  return (
    <section id="services" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white animate-fade-up">
            My <span className="text-white">Services</span>
          </h2>
          <div className="w-20 h-1 bg-white mx-auto mb-6 animate-fade-up animate-fade-up-delay-1"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto animate-fade-up animate-fade-up-delay-2">
            I offer comprehensive web development and design services to bring your digital vision to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group glass-card p-4 rounded-xl hover:border-white/20 transition-all duration-500 transform hover:-translate-y-1 hover:shadow-xl stagger-animate"
            >
              {/* Icon */}
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                <service.icon size={20} className="text-black" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold mb-2 text-white group-hover:text-white transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 mb-3 text-xs leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-1">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-400 text-xs">
                    <div className="w-1 h-1 bg-white rounded-full mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Why Work With Me Section */}
        <div className="glass-card p-8 rounded-2xl animate-fade-up">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4 text-white animate-fade-up animate-fade-up-delay-3">Design Philosophy</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center stagger-animate">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h4 className="text-lg font-semibold mb-2 text-white">Efficient Design</h4>
              <p className="text-gray-400">Quick turnaround times without compromising on quality.</p>
            </div>
            
            <div className="text-center stagger-animate">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h4 className="text-lg font-semibold mb-2 text-white">Detail-Oriented</h4>
              <p className="text-gray-400">Attention to every pixel and interaction for a seamless user experience.</p>
            </div>
            
            <div className="text-center stagger-animate">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h4 className="text-lg font-semibold mb-2 text-white">Collaborative</h4>
              <p className="text-gray-400">Open communication and collaboration throughout the project.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;