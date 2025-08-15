import React from 'react';
import { GraduationCap, Download } from 'lucide-react';
const About = () => {
  const handleResumeDownload = () => {
    // Create a link element to download the PDF
    const link = document.createElement('a');
    link.href = 'https://pdf.ac/f9j0ppyGBf';
    link.download = 'Pavish-S-Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Open the PDF in a new tab for viewing
    setTimeout(() => {
      window.open('https://pdf.ac/f9j0ppyGBf', '_blank');
    }, 500);
  };
  const education = [{
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Bharathiar University – Nehru Arts and Science College',
    period: '2022 – 2025',
    score: 'CGPA: 79%',
    current: false
  }, {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Chamraj School',
    period: '2022',
    score: 'Score: 79%',
    current: false
  }, {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Chamraj School',
    period: '2020',
    score: 'Score: 71%',
    current: false
  }];
  const skills = ['HTML5', 'CSS3', 'Bootstrap', 'Figma', 'UI/UX Design', 'Responsive Design', 'Prototyping', 'Wireframing', 'Design System Architecture'];
  return <section id="about" className="py-20 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-slide-up">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-black dark:text-white animate-fade-up">
            About <span className="text-black dark:text-white">Me</span>
          </h2>
          <div className="w-20 h-1 bg-black dark:bg-white mx-auto animate-fade-up animate-fade-up-delay-1"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <div className="space-y-6">
            <div className="bg-gray-100 dark:bg-gray-900 p-8 rounded-2xl border border-gray-300 dark:border-gray-700 animate-fade-up animate-fade-up-delay-2">
              <h3 className="text-2xl font-bold mb-6 text-black dark:text-white">My Story</h3>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6">
                Motivated and detail-oriented BCA student with a passion for web development and software innovation. 
                I specialize in creating beautiful, functional websites that provide exceptional user experiences.
              </p>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-8">With expertise in HTML, CSS, and Bootstrap, combined with UI design skills using Figma, I bring creative vision to every project.</p>
              
              {/* Download Resume Button */}
              <button 
                onClick={handleResumeDownload}
                className="group bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 flex items-center"
              >
                <Download size={20} className="mr-2 group-hover:animate-bounce" />
                Download Resume
              </button>
            </div>

            {/* Skills */}
            <div className="bg-gray-100 dark:bg-gray-900 p-8 rounded-2xl border border-gray-300 dark:border-gray-700 animate-fade-up animate-fade-up-delay-3">
              <h3 className="text-2xl font-bold mb-6 text-black dark:text-white">Skills & Technologies</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => <span key={skill} className="px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-300 rounded-full text-sm font-medium hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors duration-300 cursor-default stagger-animate">
                    {skill}
                  </span>)}
              </div>
            </div>
          </div>

          {/* Education Timeline */}
          <div className="bg-gray-100 dark:bg-gray-900 p-8 rounded-2xl border border-gray-300 dark:border-gray-700 animate-fade-up animate-fade-up-delay-4">
            <h3 className="text-2xl font-bold mb-8 text-black dark:text-white flex items-center">
              <GraduationCap className="mr-3" />
              Education
            </h3>
            
            <div className="space-y-8">
              {education.map((edu, index) => <div key={index} className="relative stagger-animate">
                  {/* Timeline line */}
                  {index !== education.length - 1 && <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-400 dark:bg-gray-600"></div>}
                  
                  <div className="flex items-start">
                    {/* Timeline dot */}
                    <div className={`w-3 h-3 rounded-full mt-2 mr-6 ${edu.current ? 'bg-black dark:bg-white' : 'bg-gray-500'}`}></div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-semibold text-black dark:text-white">{edu.degree}</h4>
                        {edu.current && <span className="px-2 py-1 bg-black/20 dark:bg-white/20 text-black dark:text-white text-xs rounded-full">
                            Current
                          </span>}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-1">{edu.institution}</p>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">{edu.period}</span>
                        <span className="text-black dark:text-white font-medium">{edu.score}</span>
                      </div>
                    </div>
                  </div>
                </div>)}
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default About;