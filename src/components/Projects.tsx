import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Projects = () => {
  const { toast } = useToast();
  
  const projects = [
    {
      title: 'Furniture Website (FIN)',
      description: 'Modern furniture e-commerce website with elegant product showcase, interactive catalog, and seamless shopping experience. Features clean design and intuitive navigation.',
      image: '/lovable-uploads/2ef7bc59-ac33-4e1d-9597-6bb328b2fe6e.png',
      tags: ['Figma', 'UI/UX', 'Prototype', 'E-commerce'],
      liveDemo: 'https://www.figma.com/proto/sgp3CTYermP58u8Zf9wphD/Portfolio?page-id=0%3A1&node-id=389-500&viewport=-4546%2C8%2C0.45&t=4ovcklCOWOKmaQvZ-8&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=389%3A500&hide-ui=1',
      github: '#',
      featured: true
    },
    {
      title: 'Great Stock (Stock Website)',
      description: 'Professional stock trading platform with real-time data visualization, portfolio management, and analytics dashboard. Designed for optimal user experience.',
      image: '/lovable-uploads/e58e276c-77c0-4150-8df6-b4f49d44202d.png',
      tags: ['Figma', 'UI/UX', 'Dashboard', 'Finance'],
      liveDemo: 'https://www.figma.com/proto/sgp3CTYermP58u8Zf9wphD/Furniture-site?page-id=0%3A1&node-id=296-317&viewport=-4546%2C8%2C0.45&t=4ovcklCOWOKmaQvZ-8&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=296%3A317&hide-ui=1',
      github: '#',
      featured: true
    },
    {
      title: 'Runway (Clothing App)',
      description: 'Trendy clothing mobile app with personalized recommendations, wishlist functionality, and streamlined checkout process. Focus on modern fashion discovery.',
      image: '/lovable-uploads/14c93fd0-84a0-426e-ac61-ec1434e8b390.png',
      tags: ['Figma', 'Mobile UI', 'Fashion', 'App Design'],
      liveDemo: 'https://www.figma.com/proto/sgp3CTYermP58u8Zf9wphD/Portfolio?page-id=0%3A1&node-id=315-148&viewport=-4546%2C8%2C0.45&t=4ovcklCOWOKmaQvZ-8&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=299%3A65&show-proto-sidebar=1&hide-ui=1',
      github: '#',
      featured: false
    }
  ];

  const handleLiveDemoClick = (project: typeof projects[0]) => {
    try {
      const newWindow = window.open(project.liveDemo, '_blank');
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        // Popup blocked or failed to open
        copyLinkToClipboard(project);
      }
    } catch (error) {
      // Error opening link
      copyLinkToClipboard(project);
    }
  };

  const copyLinkToClipboard = (project: typeof projects[0]) => {
    navigator.clipboard.writeText(project.liveDemo).then(() => {
      toast({
        title: "Link Copied!",
        description: `${project.title} prototype link copied to clipboard. Paste it in your browser to view the demo.`
      });
    }).catch(() => {
      toast({
        title: "Demo Link",
        description: `Copy this link: ${project.liveDemo}`
      });
    });
  };

  return (
    <section id="projects" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white animate-fade-up">
            Featured <span className="text-white">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-white mx-auto mb-6 animate-fade-up animate-fade-up-delay-1"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto animate-fade-up animate-fade-up-delay-2">
            Here are some of my recent projects that showcase my skills in frontend development and UI design.
          </p>
        </div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group project-item animate-fade-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Project Image */}
                <div className={`relative overflow-hidden rounded-2xl ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] relative">
                    <img 
                      src={project.image} 
                      alt={`${project.title} screenshot`} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute bottom-6 left-6 right-6">
                        <button 
                          onClick={() => handleLiveDemoClick(project)} 
                          className="bg-white text-black py-3 px-6 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center hover:scale-105 transform"
                        >
                          <ExternalLink size={18} className="mr-2" />
                          View Live Demo
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="space-y-4">
                    <h3 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 text-lg leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-3">
                    {project.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex} 
                        className="px-4 py-2 bg-white/10 text-gray-300 text-sm rounded-full font-medium hover:bg-white/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4">
                    <button 
                      onClick={() => handleLiveDemoClick(project)} 
                      className="inline-flex items-center text-white hover:text-gray-300 transition-colors group/btn"
                    >
                      <span className="text-lg font-medium">Explore Project</span>
                      <ExternalLink size={20} className="ml-2 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;