import React, { useState, useEffect } from 'react';
import { Menu, X, PlayCircle, Target, Heart, Zap } from 'lucide-react';

export default function AboutPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [skillBars, setSkillBars] = useState({
    editing: 0,
    colorGrading: 0,
    channelMgmt: 0,
    aiVideos: 0
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('[data-section]');
      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          setVisibleSections(prev => new Set([...prev, index]));
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (visibleSections.has(2)) {
      const interval = setInterval(() => {
        setSkillBars(prev => ({
          editing: Math.min(prev.editing + 2, 95),
          colorGrading: Math.min(prev.colorGrading + 2, 85),
          channelMgmt: Math.min(prev.channelMgmt + 2, 80),
          aiVideos: Math.min(prev.aiVideos + 2, 90)
        }));
      }, 30);
      return () => clearInterval(interval);
    }
  }, [visibleSections]);

  const timeline = [
    {
      year: 'Started',
      title: 'Beginning as Hobby',
      description: 'Began editing videos as a hobby, helping a friend with YouTube uploads on weekends while managing household responsibilities.'
    },
    {
      year: 'Discovery',
      title: 'Found My Passion',
      description: 'Fell in love with storytelling through video editing, sound design, and color grading. Turned hobby into full-time career.'
    },
    {
      year: '100+ Videos',
      title: 'Growing Expertise',
      description: 'Successfully edited over 100 videos with professional-level quality while building reputation in content creation.'
    },
    {
      year: '50+ Clients',
      title: 'Professional Impact',
      description: 'Worked with 50+ happy clients delivering quality videos and managing complete YouTube channels.'
    },
    {
      year: 'Today',
      title: 'Confident Freelancer',
      description: 'Fresh freelancer offering competitive pricing with professional quality. Ready to take on ambitious projects.'
    }
  ];

  const skills = [
    { name: 'Video Editing', percent: skillBars.editing, color: 'from-orange-500 to-orange-600' },
    { name: 'Color Grading', percent: skillBars.colorGrading, color: 'from-blue-500 to-blue-600' },
    { name: 'Channel Management', percent: skillBars.channelMgmt, color: 'from-purple-500 to-purple-600' },
    { name: 'AI Video Creation', percent: skillBars.aiVideos, color: 'from-pink-500 to-pink-600' }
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
            {['Home', 'Portfolio', 'Services', 'About', 'Contact'].map(item => (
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
            {['Home', 'Portfolio', 'Services', 'About', 'Contact'].map(item => (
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
            About <span className="bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent">Me</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            From housewife to confident freelancer - My journey in video editing and content creation
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section 
        data-section
        className="px-6 py-16 relative z-10"
        style={{
          opacity: visibleSections.has(0) ? 1 : 0.3,
          transform: visibleSections.has(0) ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s ease-out'
        }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/30 rounded-2xl p-8 md:p-12">
            <div className="flex items-start gap-6 mb-6">
              <Heart className="w-8 h-8 text-orange-500 flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-3xl font-bold mb-4">My Story</h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    میں ایک گھریلو خاتون ہوں جو چار بچوں کی پرورش کرتے ہوئے اپنے خوابوں کو پورا کر رہی ہوں۔ میری زندگی کی شروعات میں ویڈیو ایڈیٹنگ محض ایک شوق تھا، لیکن آہستہ آہستہ یہ میری شغل بن گیا۔
                  </p>
                  <p>
                    میں نے اپنے ایک دوست کو ہفتہ وار اس کی یوٹیوب اپ لوڈس میں مدد دی اور اس وقت سے ہی میں ویڈیو ایڈیٹنگ کی دنیا میں گرفتار ہوں۔ میری کامیابی کا راز یہ ہے کہ میں نہ صرف ویڈیوز کو کاٹ جوڑ دیتی ہوں، بلکہ میں ہر ویڈیو میں ایک کہانی بناتی ہوں جو دیکھنے والوں کو شروع سے آخر تک مربوط رکھتی ہے۔
                  </p>
                  <p>
                    آج میں نے 100 سے زیادہ ویڈیوز ایڈٹ کیے ہیں، 50 سے زیادہ خوش فریب کلائنٹس کے ساتھ کام کیا ہے، اور میرا مقصد ہے کہ تمام کریٹرز اور برانڈز کو ان کی خام اور غیر منظم فوٹیج کو پالش شدہ کہانیوں میں تبدیل کرنے میں مدد دوں جو ان کے سامعین کو بڑھاتی ہے۔
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="px-6 py-16 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          <div 
            data-section
            className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/30 rounded-2xl p-8"
            style={{
              opacity: visibleSections.has(1) ? 1 : 0.3,
              transform: visibleSections.has(1) ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 0.8s ease-out 0.1s'
            }}
          >
            <Target className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-2xl font-bold mb-4">My Mission</h3>
            <p className="text-gray-300 leading-relaxed">
              میرا مقصد ہر کریٹر اور فریلنسر کو اپنے خوابوں کو حقیقت میں تبدیل کرنے میں مدد دینا ہے۔ مہنگے خدمات کے بغیر ہی پروفیشنل کوالٹی فراہم کرنا میرا لیے ممکن ہے۔
            </p>
          </div>

          <div 
            data-section
            className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-500/30 rounded-2xl p-8"
            style={{
              opacity: visibleSections.has(1) ? 1 : 0.3,
              transform: visibleSections.has(1) ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 0.8s ease-out 0.2s'
            }}
          >
            <Zap className="w-8 h-8 text-purple-500 mb-4" />
            <h3 className="text-2xl font-bold mb-4">Why Me?</h3>
            <p className="text-gray-300 leading-relaxed">
              میں نہ صرف ایک تازہ دم فریلنسر ہوں، بلکہ میں ہر کلائنٹ کی منفرد ضروریات کو سمجھتی ہوں۔ میری تیز رفتار ترن اراؤنڈ ٹائم اور وسیع سروسز مجھے دوسروں سے الگ کرتے ہیں۔
            </p>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section 
        data-section
        className="px-6 py-16 relative z-10"
        style={{
          opacity: visibleSections.has(2) ? 1 : 0.3,
          transform: visibleSections.has(2) ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s ease-out 0.2s'
        }}
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">My Journey</h2>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-blue-500 hidden md:block"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {timeline.map((item, idx) => (
                <div key={idx} className="relative">
                  <div className={`md:flex ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}>
                    {/* Timeline Dot */}
                    <div className="hidden md:flex md:w-1/2 justify-center">
                      <div className="w-6 h-6 bg-gradient-to-r from-orange-500 to-blue-500 rounded-full border-4 border-slate-900 z-10"></div>
                    </div>

                    {/* Content */}
                    <div className="md:w-1/2">
                      <div className={`bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 rounded-xl p-6 transform transition duration-500 hover:border-blue-500/50 hover:shadow-lg hover:shadow-orange-500/10`}>
                        <div className="text-orange-500 font-bold text-sm mb-2">{item.year}</div>
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="px-6 py-16 bg-slate-800/50 border-y border-orange-500/20 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">My Skills</h2>

          <div className="space-y-8">
            {skills.map((skill, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold">{skill.name}</h3>
                  <span className="text-orange-500 font-bold">{Math.round(skill.percent)}%</span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-3 border border-orange-500/30 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${skill.color} transition-all duration-300 ease-out rounded-full`}
                    style={{ width: `${skill.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-6 py-16 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { label: 'Videos Edited', value: '100+' },
            { label: 'Happy Clients', value: '50+' },
            { label: 'Years Experience', value: '5' }
          ].map((stat, idx) => (
            <div key={idx} className="text-center p-6 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 hover:border-blue-500/50 transition">
              <div className="text-4xl font-bold text-orange-500 mb-2">{stat.value}</div>
              <p className="text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-gradient-to-r from-orange-500/10 via-blue-500/10 to-orange-500/10 border-y border-orange-500/20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            Let's Create Something Amazing Together
          </h2>
          <p className="text-xl text-gray-300">
            Ready to take your content to the next level? I'm here to help!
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