import React from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
const profilePhoto = '/lovable-uploads/c9972ff6-f598-4c91-b453-fada20e7137e.png';
const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white dark:bg-black">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100/50 via-white to-gray-50/50 dark:from-gray-900/20 dark:via-black dark:to-gray-800/20"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gray-300/20 dark:bg-gray-700/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-200/20 dark:bg-gray-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Content */}
          <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
            <div className="mb-6">
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-2 font-medium animate-fade-up">Hello, I'm</p>
              <h1 className="text-5xl lg:text-7xl font-bold mb-4 animate-fade-up animate-fade-up-delay-1">
                <span className="text-black dark:text-white">
                  Pavish S
                </span>
              </h1>
              <div className="w-16 h-1 bg-black dark:bg-white mb-6 mx-auto lg:mx-0 animate-fade-up animate-fade-up-delay-2"></div>
            </div>
            
            <p className="text-xl lg:text-2xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed animate-fade-up animate-fade-up-delay-3">
              Frontend Developer & UI Designer passionate about building beautiful, 
              <span className="text-black dark:text-white font-semibold"> user-focused websites.</span>
            </p>

            <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 max-w-2xl animate-fade-up animate-fade-up-delay-4">
              Motivated BCA student with a strong foundation in web development and software innovation. 
              Skilled in modern technologies and dedicated to creating exceptional digital experiences.
            </p>

            {/* Social Links */}
            <div className="flex justify-center lg:justify-start space-x-6 mb-8">
              
              
              
            </div>

            {/* CTA Button */}
            <div className="flex justify-center lg:justify-start">
              <button onClick={scrollToAbout} className="group bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl animate-fade-up animate-fade-up-delay-4">
                Explore My Work
                <ArrowDown size={20} className="ml-2 inline-block group-hover:animate-bounce" />
              </button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative animate-fade-up animate-fade-up-delay-4">
              <div className="w-96 h-96 lg:w-[500px] lg:h-[500px] relative">
                <img 
                  src={profilePhoto} 
                  alt="Pavish S - Frontend Developer" 
                  className="w-full h-full object-cover object-center filter brightness-110 contrast-110 scale-110"
                  style={{ 
                    clipPath: 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)'
                  }}
                />
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gray-400/20 dark:bg-gray-600/20 rounded-full"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gray-300/20 dark:bg-gray-700/20 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button onClick={scrollToAbout} className="animate-bounce">
            <ArrowDown size={24} className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </section>;
};
export default Hero;