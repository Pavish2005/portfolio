
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
// Using the logo from public uploads

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [navBg, setNavBg] = useState('light');

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      // Check sections from bottom to top for better detection
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          // Check if we're within the section bounds
          if (scrollPosition >= offsetTop - 100 && scrollPosition < offsetTop + offsetHeight + 100) {
            setActiveSection(section);
            
            // Change nav background based on section
            if (section === 'home' || section === 'about' || section === 'contact') {
              setNavBg('light');
            } else if (section === 'projects' || section === 'services') {
              setNavBg('dark');
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.getElementById(href.substring(1));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-sm border-b transition-colors duration-500 ${
      navBg === 'light' 
        ? 'bg-white/95 border-gray-200/20' 
        : 'bg-black/95 border-white/20'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors duration-300 ${
              navBg === 'light' ? 'bg-white' : 'bg-black'
            }`}>
              <img 
                src="/lovable-uploads/9e498baf-17f3-4139-b314-fdfeeeda036a.png" 
                alt="Pavish S Logo" 
                className={`w-8 h-8 transition-all duration-300 ${
                  navBg === 'light' ? 'filter-none' : 'filter invert'
                }`}
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                    activeSection === item.href.substring(1)
                      ? navBg === 'light' 
                        ? 'text-white bg-black' 
                        : 'text-black bg-white'
                      : navBg === 'light'
                        ? 'text-gray-700 hover:text-black hover:bg-gray-100'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md transition-colors duration-300 ${
                navBg === 'light'
                  ? 'text-gray-700 hover:text-black hover:bg-gray-100'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className={`px-2 pt-2 pb-3 space-y-1 sm:px-3 backdrop-blur-sm rounded-lg mt-2 border transition-colors duration-300 ${
              navBg === 'light'
                ? 'bg-white/90 border-gray-200/20'
                : 'bg-black/90 border-white/20'
            }`}>
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-300 ${
                    activeSection === item.href.substring(1)
                      ? navBg === 'light' 
                        ? 'text-white bg-black' 
                        : 'text-black bg-white'
                      : navBg === 'light'
                        ? 'text-gray-700 hover:text-black hover:bg-gray-100'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
