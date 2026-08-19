import React, { useState, useEffect } from 'react';
import { Menu, X, Play, Palette, Music, Youtube, CheckCircle } from 'lucide-react';

export default function ServicesPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visibleCards, setVisibleCards] = useState(new Set());

  useEffect(() => {
    // Simulate scroll reveal - cards appear as user scrolls
    const handleScroll = () => {
      const cards = document.querySelectorAll('[data-service-card]');
      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          setVisibleCards(prev => new Set([...prev, index]));
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      id: 1,
      icon: <Youtube className="w-12 h-12" />,
      title: 'YouTube Video Editing',
      description: 'Full editing of long-form YouTube videos including cuts, transitions, color correction, pacing adjustments, and cinematic effects. Perfect for gaming, vlogging, educational, and entertainment channels.',
      price: '$25',
      period: 'per video',
      features: [
        'Complete footage editing',
        'Smooth transitions',
        'Basic color correction',
        'Audio mixing & effects',
        '1 revision round',
        'Fast turnaround'
      ],
      color: 'from-orange-500/20 to-orange-600/10'
    },
    {
      id: 2,
      icon: <Play className="w-12 h-12" />,
      title: 'Short-Form Reels Editing',
      description: 'Fast-paced vertical editing optimized for Instagram Reels, YouTube Shorts, and TikTok. Trending audio sync, dynamic transitions, and caption placement for maximum engagement and reach.',
      price: '$15',
      period: 'per reel',
      features: [
        'Trending audio sync',
        'Dynamic effects',
        'Vertical format optimization',
        'Caption integration',
        'Multi-platform export',
        '24-hour turnaround'
      ],
      color: 'from-blue-500/20 to-blue-600/10'
    },
    {
      id: 3,
      icon: <Palette className="w-12 h-12" />,
      title: 'Color Grading & Sound Design',
      description: 'Professional color correction and audio mixing to give your videos a cinematic, polished finish. Full sound design with effects, foley, and audio optimization for all platforms.',
      price: '$20',
      period: 'per video',
      features: [
        'Professional color grading',
        'Audio mixing & effects',
        'Sound normalization',
        'Platform optimization',
        'Cinematic finish',
        'Quick turnaround'
      ],
      color: 'from-purple-500/20 to-purple-600/10'
    },
    {
      id: 4,
      icon: <Music className="w-12 h-12" />,
      title: 'Graphic Design & Thumbnails',
      description: 'Eye-catching thumbnail designs that boost click-through rates. Custom graphics for social media, banners, and promotional materials with professional design standards.',
      price: '$10',
      period: 'per thumbnail',
      features: [
        'High CTR design',
        'Custom graphics',
        'Professional fonts',
        'Brand consistency',
        'Multiple variations',
        '5+ orders discount'
      ],
      color: 'from-pink-500/20 to-pink-600/10'
    },
    {
      id: 5,
      icon: <Youtube className="w-12 h-12" />,
      title: 'YouTube Channel Setup & SEO',
      description: 'Complete YouTube channel setup, optimization, and SEO strategy. I handle channel branding, description optimization, playlist setup, and growth strategy for maximum reach.',
      price: '$50',
      period: 'one-time',
      features: [
        'Channel branding setup',
        'SEO optimization',
        'Description & tags',
        'Playlist organization',
        'Growth strategy guide',
        'Analytics setup'
      ],
      color: 'from-red-500/20 to-red-600/10'
    },
    {
      id: 6,
      icon: <Play className="w-12 h-12" />,
      title: 'AI Video Creation',
      description: 'Multi-language AI video generation with professional voiceovers. Perfect for quick content creation, educational videos, and explainer content across different languages.',
      price: '$15',
      period: 'per video',
      features: [
        'Multi-language support',
        'Professional voiceover',
        'Script writing included',
        'Auto-subtitles',
        'High quality output',
        'Fast delivery'
      ],
      color: 'from-cyan-500/20 to-cyan-600/10'
    },
    {
      id: 7,
      icon: <Music className="w-12 h-12" />,
      title: 'Full Channel Management',
      description: 'Complete editing and upload management for your entire YouTube channel. I handle everything from editing to optimization, publishing, and analytics review on a monthly basis.',
      price: '$100',
      period: 'per month',
      features: [
        'Unlimited video edits',
        'Weekly uploads',
        'Thumbnail creation',
        'SEO optimization',
        'Analytics review',
        'Growth strategy'
      ],
      color: 'from-green-500/20 to-green-600/10'
    }
  ];

  const packages = [
    {
      name: 'Starter',
      description: 'Perfect for new creators',
      price: '$49',
      period: 'one-time',
      items: [
        '3 video edits + 3 thumbnails',
        'Basic color correction',
        'YouTube channel setup guide',
        'Email support'
      ]
    },
    {
      name: 'Professional',
      description: 'For growing channels',
      price: '$99',
      period: 'one-time',
      items: [
        '10 video edits + 5 thumbnails',
        'Color grading on 3 videos',
        'Channel optimization audit',
        'Growth strategy guide',
        'Priority support'
      ]
    },
    {
      name: 'Premium',
      description: 'Monthly unlimited',
      price: '$199',
      period: 'per month',
      items: [
        '20 videos/month editing',
        'Unlimited thumbnails',
        'Full color grading suite',
        'Weekly analytics review',
        'Priority support',
        'AI video creation included'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white font-sans overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-slate-900/80 border-b border-orange-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent hover:opacity-80 transition">
            YAMNA
          </a>
          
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

      {/* Page Header */}
      <section className="pt-32 pb-16 px-6 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Services & <span className="bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent">Pricing</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-4">
            Competitive fresher rates with professional quality - perfect for content creators on a budget
          </p>
          <div className="inline-block bg-gradient-to-r from-orange-500/20 to-blue-500/20 border border-orange-500/50 px-6 py-3 rounded-lg">
            <span className="text-orange-500 font-bold">💰 Fresh Creator Pricing - Best Value in the Market!</span>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 py-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                data-service-card
                className="group transform transition-all duration-700"
                style={{
                  opacity: visibleCards.has(index) ? 1 : 0.3,
                  transform: visibleCards.has(index) ? 'translateY(0)' : 'translateY(40px)',
                  transitionDelay: `${index * 150}ms`
                }}
              >
                <div className={`bg-gradient-to-br ${service.color} border border-orange-500/30 group-hover:border-blue-500/50 rounded-2xl p-8 transition duration-500 hover:shadow-2xl hover:shadow-orange-500/10 h-full flex flex-col`}>
                  {/* Icon */}
                  <div className="text-orange-500 mb-4 group-hover:text-blue-500 transition duration-300">
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>

                  {/* Description */}
                  <p className="text-gray-300 mb-6 flex-grow leading-relaxed text-sm">
                    {service.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6 pb-6 border-b border-orange-500/20">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-orange-500">{service.price}</span>
                      <span className="text-gray-400 text-sm">{service.period}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle size={18} className="text-orange-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold text-white transition duration-300 transform hover:scale-105">
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package Bundles */}
      <section className="px-6 py-20 bg-slate-800/50 border-y border-orange-500/20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">
            Special <span className="text-orange-500">Packages</span>
          </h2>
          <p className="text-center text-gray-300 mb-16 max-w-2xl mx-auto">
            Get better value with our bundled service packages
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border transition duration-500 ${
                  idx === 1
                    ? 'border-orange-500/80 bg-gradient-to-br from-orange-500/20 to-orange-600/10 transform scale-105 shadow-2xl shadow-orange-500/20'
                    : 'border-orange-500/30 bg-gradient-to-br from-slate-800/50 to-slate-700/30 hover:border-blue-500/50'
                } p-8`}
              >
                {idx === 1 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-1 rounded-full text-sm font-bold">MOST POPULAR</span>
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-gray-400 text-sm mb-6">{pkg.description}</p>

                <div className="mb-8">
                  <span className="text-4xl font-bold text-orange-500">{pkg.price}</span>
                  <span className="text-gray-400 text-sm ml-2">{pkg.period}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3">
                      <CheckCircle size={18} className="text-orange-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full px-6 py-3 rounded-lg font-bold transition duration-300 transform hover:scale-105 ${
                  idx === 1
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white'
                    : 'border-2 border-orange-500 text-orange-500 hover:bg-orange-500/10'
                }`}>
                  Choose {pkg.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-20 relative z-10">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Frequently Asked <span className="text-orange-500">Questions</span>
          </h2>

          <div className="space-y-6">
            {[
              {
                q: 'What\'s your turnaround time?',
                a: 'Standard turnaround is 2-3 business days for individual videos. Short-form reels completed within 24 hours. Expedited delivery available upon request.'
              },
              {
                q: 'Do you offer revisions?',
                a: 'Yes! Individual services include 1 revision round. Package customers get unlimited revisions on selected items.'
              },
              {
                q: 'What file formats do you deliver?',
                a: 'MP4 (H.264), MOV, and platform-optimized versions. I provide files ready for YouTube, Instagram, TikTok, and all major platforms.'
              },
              {
                q: 'Can you work with my existing project files?',
                a: 'Absolutely! I work with DaVinci Resolve, Final Cut Pro, Adobe Premiere, and CapCut. I can also work from raw footage.'
              }
            ].map((faq, idx) => (
              <div key={idx} className="border-l-4 border-orange-500 bg-slate-800/30 rounded-lg p-6 hover:bg-slate-800/50 transition">
                <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
                <p className="text-gray-300 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-gradient-to-r from-orange-500/10 via-blue-500/10 to-orange-500/10 border-y border-orange-500/20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300">
            Let's discuss your project and find the perfect service package for you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:03332664228" className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold transition transform hover:scale-105">
              Call: 03332664228
            </a>
            <a href="https://wa.me/03053434113" className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-lg font-bold transition transform hover:scale-105">
              WhatsApp: 03053434113
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-orange-500/20 bg-slate-900/50 py-12 px-6 relative z-10">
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
                <li><a href="#" className="hover:text-orange-500">Reels Creation</a></li>
                <li><a href="#" className="hover:text-orange-500">Color Grading</a></li>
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