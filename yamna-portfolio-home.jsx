import React, { useState, useEffect } from 'react';
import { Menu, X, Play, Code, Palette, Youtube, Brain, ChevronDown, ExternalLink } from 'lucide-react';

export default function PortfolioHome() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [counters, setCounters] = useState({ projects: 0, clients: 0, experience: 0, rating: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animated Counter Effect
  useEffect(() => {
    let interval;
    if (scrollY > 300) {
      interval = setInterval(() => {
        setCounters(prev => ({
          projects: Math.min(prev.projects + 3, 50),
          clients: Math.min(prev.clients + 2, 25),
          experience: Math.min(prev.experience + 0.5, 5),
          rating: Math.min(prev.rating + 0.02, 4.9)
        }));
      }, 30);
    }
    return () => clearInterval(interval);
  }, [scrollY]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white font-sans overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-orange-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent">
            YAMNA
          </div>
          
          <div className="hidden md:flex gap-8">
            {['Home', 'Services', 'Portfolio', 'About', 'Contact'].map(item => (
              <a key={item} href="#" className="hover:text-orange-500 transition duration-300 text-sm font-medium">
                {item}
              </a>
            ))}
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-800 border-t border-orange-500/20">
            {['Home', 'Services', 'Portfolio', 'About', 'Contact'].map(item => (
              <a key={item} href="#" className="block px-6 py-3 hover:bg-orange-500/10 hover:text-orange-500 transition">
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Turning Ideas Into
                <span className="bg-gradient-to-r from-orange-500 via-orange-400 to-blue-500 bg-clip-text text-transparent"> Digital Reality</span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                Content Creator & Freelancer specializing in video editing, graphic design, YouTube optimization, and AI-powered video creation across multiple languages.
              </p>
            </div>

            <div className="flex gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold text-lg transition duration-300 transform hover:scale-105">
                View My Work
              </button>
              <button className="px-8 py-4 border-2 border-blue-500 hover:bg-blue-500/10 rounded-lg font-bold text-lg transition duration-300">
                Get In Touch
              </button>
            </div>

            <div className="flex gap-6 text-sm">
              <a href="tel:03332664228" className="flex items-center gap-2 hover:text-orange-500 transition">
                📱 03332664228
              </a>
              <a href="https://wa.me/03053434113" className="flex items-center gap-2 hover:text-blue-500 transition">
                💬 WhatsApp
              </a>
            </div>
          </div>

          {/* Right - Profile Photo Area */}
          <div className="relative group">
            <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-orange-500/20 to-blue-500/20 border-2 border-orange-500/50 overflow-hidden shadow-2xl">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <Play size={64} className="mx-auto text-orange-500 mb-4" />
                  <p className="text-gray-400">Professional Headshot</p>
                  <p className="text-sm text-gray-500">Profile photo upload via Admin Panel</p>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-orange-500/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="text-center mt-16 animate-bounce">
          <ChevronDown className="mx-auto text-orange-500" size={32} />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-slate-800/50 border-y border-orange-500/20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          {[
            { label: 'Projects Completed', value: counters.projects, suffix: '+' },
            { label: 'Happy Clients', value: counters.clients, suffix: '+' },
            { label: 'Years Experience', value: counters.experience.toFixed(1), suffix: '' },
            { label: 'Average Rating', value: counters.rating.toFixed(1), suffix: '/5' }
          ].map((stat, idx) => (
            <div key={idx} className="text-center p-6 rounded-xl bg-gradient-to-br from-slate-700/50 to-slate-800/50 border border-orange-500/30 hover:border-blue-500/50 transition">
              <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">
                {stat.value}{stat.suffix}
              </div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">
            Services That <span className="text-orange-500">Transform</span> Your Vision
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
            From concept to delivery, I provide end-to-end digital solutions
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Play className="w-12 h-12" />,
                title: 'Video Editing',
                desc: 'Professional editing with cinematic effects, color grading, and seamless transitions'
              },
              {
                icon: <Palette className="w-12 h-12" />,
                title: 'Graphic Design',
                desc: 'Eye-catching thumbnails, social media graphics, and brand-consistent visuals'
              },
              {
                icon: <Youtube className="w-12 h-12" />,
                title: 'YouTube Optimization',
                desc: 'Channel setup, SEO optimization, and growth strategy for maximum reach'
              },
              {
                icon: <Code className="w-12 h-12" />,
                title: 'AI Video Creation',
                desc: 'Multi-language AI video generation with professional voiceovers'
              },
              {
                icon: <Brain className="w-12 h-12" />,
                title: 'Content Strategy',
                desc: 'Strategic planning for consistent growth and audience engagement'
              },
              {
                icon: <ExternalLink className="w-12 h-12" />,
                title: 'Full Package Solutions',
                desc: 'Complete project management from planning to publication'
              }
            ].map((service, idx) => (
              <div key={idx} className="group p-8 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/20 hover:border-blue-500/50 transition duration-300 hover:shadow-2xl hover:shadow-orange-500/10">
                <div className="text-orange-500 mb-4 group-hover:text-blue-500 transition">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Works Gallery */}
      <section className="py-20 px-6 bg-slate-800/50 border-y border-orange-500/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Featured <span className="text-orange-500">Works</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="group relative overflow-hidden rounded-xl bg-slate-700/50 aspect-video border border-orange-500/30 hover:border-blue-500/50 transition cursor-pointer">
                <div className="w-full h-full bg-gradient-to-br from-orange-500/20 to-blue-500/20 flex items-center justify-center">
                  <Play className="w-16 h-16 text-orange-500 group-hover:scale-125 transition" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-0 group-hover:opacity-100 transition p-6 flex flex-col justify-end">
                  <p className="font-bold">Project {item}</p>
                  <p className="text-sm text-gray-300">Video Production</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="px-8 py-4 border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white rounded-lg font-bold transition duration-300">
              View Full Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            What <span className="text-orange-500">Clients</span> Say
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: 'Client One', role: 'YouTube Creator', text: 'Exceptional work quality and quick turnaround times!' },
              { name: 'Client Two', role: 'Brand Owner', text: 'Transformed our channel with professional editing and strategy.' }
            ].map((testimonial, idx) => (
              <div key={idx} className="p-8 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-blue-500/30 hover:border-orange-500/50 transition">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-orange-500">★</span>)}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                <div className="font-bold text-white">{testimonial.name}</div>
                <p className="text-sm text-gray-400">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-orange-500/10 via-blue-500/10 to-orange-500/10 border-y border-orange-500/20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to Bring Your Ideas to Life?
          </h2>
          <p className="text-xl text-gray-300">
            Let's collaborate and create something amazing together
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:03332664228" className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold transition transform hover:scale-105">
              Call Now: 03332664228
            </a>
            <a href="https://wa.me/03053434113" className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-lg font-bold transition transform hover:scale-105">
              WhatsApp: 03053434113
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-orange-500/20 bg-slate-900/50 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-orange-500 mb-4">YAMNA</h3>
              <p className="text-gray-400 text-sm">Content Creator & Freelancer</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-orange-500">Video Editing</a></li>
                <li><a href="#" className="hover:text-orange-500">Graphic Design</a></li>
                <li><a href="#" className="hover:text-orange-500">YouTube Setup</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="tel:03332664228" className="hover:text-orange-500">03332664228</a></li>
                <li><a href="https://wa.me/03053434113" className="hover:text-blue-500">WhatsApp Chat</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-orange-500">YouTube</a></li>
                <li><a href="#" className="hover:text-orange-500">Instagram</a></li>
                <li><a href="#" className="hover:text-orange-500">LinkedIn</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-orange-500/20 pt-8 text-center text-gray-500 text-sm">
            <p>© 2024 Yamna - Content Creator & Freelancer. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}