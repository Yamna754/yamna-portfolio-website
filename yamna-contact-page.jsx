import React, { useState } from 'react';
import { Menu, X, Phone, MessageCircle, Mail, Instagram, Youtube, MapPin, Clock, Send } from 'lucide-react';

export default function ContactPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'video-editing',
    budget: 'under-100',
    message: ''
  });
  const [focusedField, setFocusedField] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', projectType: 'video-editing', budget: 'under-100', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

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
            Let's <span className="bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent">Connect</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Reach out and let's create something amazing together.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="px-6 py-12 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">
          {[
            {
              icon: <Phone className="w-8 h-8" />,
              title: 'Phone Call',
              detail: '03332664228',
              link: 'tel:03332664228',
              color: 'from-orange-500/20 to-orange-600/10'
            },
            {
              icon: <MessageCircle className="w-8 h-8" />,
              title: 'WhatsApp',
              detail: '03053434113',
              link: 'https://wa.me/03053434113',
              color: 'from-green-500/20 to-green-600/10'
            },
            {
              icon: <Mail className="w-8 h-8" />,
              title: 'Email',
              detail: 'yamna.media@gmail.com',
              link: 'mailto:yamna.media@gmail.com',
              color: 'from-blue-500/20 to-blue-600/10'
            },
            {
              icon: <Clock className="w-8 h-8" />,
              title: 'Response Time',
              detail: '2-4 Hours',
              link: '#',
              color: 'from-purple-500/20 to-purple-600/10'
            }
          ].map((method, idx) => (
            <a
              key={idx}
              href={method.link}
              className={`group bg-gradient-to-br ${method.color} border border-orange-500/30 hover:border-blue-500/50 rounded-2xl p-6 transition duration-500 hover:shadow-lg hover:shadow-orange-500/10 transform hover:scale-105`}
            >
              <div className="text-orange-500 mb-4 group-hover:text-blue-500 transition">
                {method.icon}
              </div>
              <h3 className="font-bold mb-2">{method.title}</h3>
              <p className="text-gray-300 text-sm">{method.detail}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="px-6 py-16 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 hover:border-blue-500/50 rounded-2xl p-8 transition duration-500">
            <h2 className="text-3xl font-bold mb-8">Send Message</h2>

            {submitted ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">✓</div>
                <h3 className="text-2xl font-bold text-orange-500 mb-2">Thank You!</h3>
                <p className="text-gray-300">Your message has been sent. I'll get back to you soon!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-bold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-gray-500 transition duration-300 focus:outline-none ${
                      focusedField === 'name'
                        ? 'border-orange-500 shadow-lg shadow-orange-500/30 bg-slate-700/80'
                        : 'border-orange-500/30 hover:border-orange-500/50'
                    }`}
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-bold mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-gray-500 transition duration-300 focus:outline-none ${
                      focusedField === 'email'
                        ? 'border-orange-500 shadow-lg shadow-orange-500/30 bg-slate-700/80'
                        : 'border-orange-500/30 hover:border-orange-500/50'
                    }`}
                    placeholder="your.email@example.com"
                  />
                </div>

                {/* Project Type */}
                <div>
                  <label className="block text-sm font-bold mb-2">Project Type</label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-orange-500/30 hover:border-orange-500/50 rounded-lg text-white transition duration-300 focus:outline-none focus:border-orange-500 focus:shadow-lg focus:shadow-orange-500/30"
                  >
                    <option value="video-editing">Video Editing</option>
                    <option value="reels">Short-Form Reels</option>
                    <option value="graphics">Graphics & Thumbnails</option>
                    <option value="channel-setup">YouTube Channel Setup</option>
                    <option value="channel-management">Channel Management</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-sm font-bold mb-2">Budget Range</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-orange-500/30 hover:border-orange-500/50 rounded-lg text-white transition duration-300 focus:outline-none focus:border-orange-500 focus:shadow-lg focus:shadow-orange-500/30"
                  >
                    <option value="under-100">Under $100</option>
                    <option value="100-300">$100 - $300</option>
                    <option value="300-500">$300 - $500</option>
                    <option value="500-plus">$500+</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-bold mb-2">Project Details</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows="5"
                    className={`w-full px-4 py-3 bg-slate-700/50 border rounded-lg text-white placeholder-gray-500 resize-none transition duration-300 focus:outline-none ${
                      focusedField === 'message'
                        ? 'border-orange-500 shadow-lg shadow-orange-500/30 bg-slate-700/80'
                        : 'border-orange-500/30 hover:border-orange-500/50'
                    }`}
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold text-white transition duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Quick Info */}
            <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Whether you need a single video edited, a complete channel management package, or custom graphics - I'm here to help! 
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                As a fresh creator, I understand your needs and offer competitive pricing without compromising on quality. Let's work together to create content that drives results.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="text-orange-500 mt-1">✓</div>
                  <div>
                    <p className="font-bold">Fast Response</p>
                    <p className="text-sm text-gray-400">Usually reply within 2-4 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-orange-500 mt-1">✓</div>
                  <div>
                    <p className="font-bold">Professional Quality</p>
                    <p className="text-sm text-gray-400">Competitive fresher rates with pro results</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-orange-500 mt-1">✓</div>
                  <div>
                    <p className="font-bold">Flexible Packages</p>
                    <p className="text-sm text-gray-400">One-off projects or ongoing management</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Follow Me</h3>
              <div className="grid grid-cols-2 gap-4">
                <a href="#" className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800/80 hover:border-orange-500/50 border border-slate-700/50 transition">
                  <Instagram className="w-6 h-6 text-orange-500" />
                  <span className="font-bold">Instagram</span>
                </a>
                <a href="#" className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800/80 hover:border-orange-500/50 border border-slate-700/50 transition">
                  <Youtube className="w-6 h-6 text-red-500" />
                  <span className="font-bold">YouTube</span>
                </a>
              </div>
            </div>

            {/* Service Hours */}
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-500/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Availability</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between">
                  <span>Monday - Saturday:</span>
                  <span className="font-bold">9 AM - 9 PM (PKT)</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-bold">12 PM - 6 PM (PKT)</span>
                </div>
                <div className="text-sm border-t border-purple-500/30 pt-4 mt-4">
                  💬 Prefer WhatsApp? Send me a message anytime - I usually reply within a few hours even outside business hours!
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-gradient-to-r from-orange-500/10 via-blue-500/10 to-orange-500/10 border-y border-orange-500/20 relative z-10 mt-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            Don't Wait - Start Your Project Today!
          </h2>
          <p className="text-xl text-gray-300">
            Limited slots available for new clients this month. Book your consultation now!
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
                <li><a href="#" className="hover:text-orange-500">YouTube Setup</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="tel:03332664228" className="hover:text-orange-500">03332664228</a></li>
                <li><a href="https://wa.me/03053434113" className="hover:text-blue-500">WhatsApp Chat</a></li>
                <li><a href="mailto:yamna.media@gmail.com" className="hover:text-orange-500">Email Me</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-orange-500">YouTube</a></li>
                <li><a href="#" className="hover:text-orange-500">Instagram</a></li>
                <li><a href="#" className="hover:text-orange-500">WhatsApp Channel</a></li>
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