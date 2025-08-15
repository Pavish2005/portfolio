import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const {
    toast
  } = useToast();
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send the form data to a server
    console.log('Form submitted:', formData);
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon!"
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };
  const contactInfo = [{
    icon: Mail,
    label: 'Email',
    value: 'Send Email',
    href: 'mailto:pavishsurendiran@gmail.com'
  }, {
    icon: Phone,
    label: 'Phone',
    value: 'Call Me',
    href: 'tel:+916383023217'
  }, {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'View Profile',
    href: 'https://www.linkedin.com/in/pavish-pavi-a662372a2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
  }];
  return <section id="contact" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white animate-fade-up">
            Get In <span className="text-white">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-white mx-auto mb-6 animate-fade-up animate-fade-up-delay-1"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto animate-fade-up animate-fade-up-delay-2">Ready to start with me? Let's discuss how I can help bring ideas to life.</p>
        </div>

        <div className="flex justify-center">
          {/* Contact Form - Single centered card */}
          <div className="w-full max-w-2xl">
            <div className="glass-card p-8 rounded-2xl animate-fade-up animate-fade-up-delay-3">
              
              
              
              
              {/* Contact Information */}
              <div className="mt-8 pt-6 border-t border-white/20">
                <div className="grid md:grid-cols-3 gap-4 text-center">
                  {contactInfo.map((info, index) => <a key={info.label} href={info.href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-4 rounded-lg hover:bg-white/10 transition-colors duration-300 group">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
                        <info.icon size={18} className="text-black" />
                      </div>
                      <p className="text-gray-400 text-xs">{info.label}</p>
                      <p className="text-white font-medium text-sm">{info.value}</p>
                    </a>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Contact;