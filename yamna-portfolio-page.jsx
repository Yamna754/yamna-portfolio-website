import React, { useState } from 'react';
import { Menu, X, ChevronDown, X as CloseIcon } from 'lucide-react';

export default function PortfolioPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [visibleCards, setVisibleCards] = useState(new Set());

  // Project Data
  const projects = [
    {
      id: 1,
      category: 'youtube-long',
      title: 'Tech Channel Cinematic Edit',
      description: 'Professional 4K editing with color grading and seamless transitions',
      thumbnail: 'project-1'
    },
    {
      id: 2,
      category: 'youtube-long',
      title: 'Documentary Style Production',
      description: 'Complete workflow from footage to final color grade',
      thumbnail: 'project-2'
    },
    {
      id: 3,
      category: 'youtube-long',
      title: 'Gaming Channel Highlight Reel',
      description: '60fps editing with dynamic effects and audio design',
      thumbnail: 'project-3'
    },
    {
      id: 4,
      category: 'short-reels',
      title: 'Instagram Reels Series',
      description: 'Trending audio sync with smooth transitions',
      thumbnail: 'project-4'
    },
    {
      id: 5,
      category: 'short-reels',
      title: 'TikTok Viral Edits',
      description: 'Fast-paced editing with trending effects',
      thumbnail: 'project-5'
    },
    {
      id: 6,
      category: 'short-reels',
      title: 'YouTube Shorts Collection',
      description: 'Vertical format optimization with captions',
      thumbnail: 'project-6'
    },
    {
      id: 7,
      category: 'color-sound',
      title: 'Corporate Video Color Grade',
      description: 'Premium color grading for professional brand video',
      thumbnail: 'project-7'
    },
    {
      id: 8,
      category: 'color-sound',
      title: 'Sound Design & Music Sync',
      description: 'Complete audio mixing and sound effects integration',
      thumbnail: 'project-8'
    },
    {
      id: 9,
      category: 'color-sound',
      title: 'Cinematic Color Correction',
      description: 'Advanced color grading for feature-like quality',
      thumbnail: 'project-9'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'youtube-long', label: 'YouTube Long-Form' },
    { id: 'short-reels', label: 'Short-Form Reels' },
    { id: 'color-sound', label: 'Color Grading & Sound Design' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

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
            My <span className="bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent">Portfolio</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A showcase of professional video editing, short-form content, and advanced color grading work
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="px-6 pb-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-3 rounded-lg font-bold transition duration-300 ${
                  activeFilter === category.id
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/50'
                    : 'bg-slate-800/50 border border-orange-500/30 text-gray-300 hover:border-blue-500/50 hover:text-orange-500'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 py-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer transform transition-all duration-500"
                style={{
                  opacity: visibleCards.has(project.id) ? 1 : 0.5,
                  transform: visibleCards.has(project.id) ? 'translateY(0)' : 'translateY(20px)',
                  transitionDelay: `${index * 100}ms`
                }}
                onMouseEnter={() => setVisibleCards(new Set([...visibleCards, project.id]))}
              >
                <div className="relative overflow-hidden rounded-xl border border-orange-500/30 group-hover:border-blue-500/50 transition duration-300 bg-slate-800/50 aspect-video">
                  {/* Placeholder Image */}
                  <div className="w-full h-full bg-gradient-to-br from-orange-500/20 via-slate-700/40 to-blue-500/20 flex items-center justify-center group-hover:from-orange-500/30 group-hover:to-blue-500/30 transition duration-300">
                    <div className="text-center">
                      <div className="text-6xl mb-2">🎬</div>
                      <p className="text-gray-400 text-sm">{project.thumbnail}</p>
                    </div>
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
                    <h3 className="text-xl font-bold mb-2 transform translate-y-4 group-hover:translate-y-0 transition duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 text-sm transform translate-y-4 group-hover:translate-y-0 transition duration-300 delay-100">
                      {project.description}
                    </p>
                    <div className="mt-4 text-orange-500 font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition duration-300 delay-150">
                      Click to view details →
                    </div>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-orange-500/50 max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fadeIn"
            onClick={e => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="sticky top-6 right-6 float-right z-50 p-2 bg-orange-500 hover:bg-orange-600 rounded-full transition"
            >
              <CloseIcon size={24} />
            </button>

            {/* Image */}
            <div className="w-full bg-gradient-to-br from-orange-500/20 via-slate-700/40 to-blue-500/20 aspect-video flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">🎬</div>
                <p className="text-gray-400">{selectedProject.thumbnail}</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-6">
              <div>
                <h2 className="text-4xl font-bold mb-2">{selectedProject.title}</h2>
                <span className="inline-block px-4 py-2 bg-orange-500/20 border border-orange-500/50 rounded-lg text-orange-400 text-sm font-bold">
                  {categories.find(c => c.id === selectedProject.category)?.label}
                </span>
              </div>

              <p className="text-gray-300 text-lg leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-orange-500/20">
                <div>
                  <h3 className="font-bold text-orange-500 mb-2">Project Details</h3>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li>✓ Professional editing & color grading</li>
                    <li>✓ High-quality audio design</li>
                    <li>✓ Multiple export formats</li>
                    <li>✓ Full revision rounds included</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-blue-500 mb-2">Deliverables</h3>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li>✓ Final 4K video file</li>
                    <li>✓ Color-graded project file</li>
                    <li>✓ Sound design documentation</li>
                    <li>✓ Optimization for all platforms</li>
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-orange-500/20">
                <p className="text-gray-400 text-sm mb-4">
                  Interested in similar work? Let's collaborate!
                </p>
                <div className="flex gap-4">
                  <a href="tel:03332664228" className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold text-center transition transform hover:scale-105">
                    Call: 03332664228
                  </a>
                  <a href="https://wa.me/03053434113" className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-lg font-bold text-center transition transform hover:scale-105">
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-orange-500/20 bg-slate-900/50 py-12 px-6 mt-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-orange-500 mb-4">YAMNA</h3>
              <p className="text-gray-400 text-sm">Content Creator & Freelancer</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Portfolio</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-orange-500">All Projects</a></li>
                <li><a href="#" className="hover:text-orange-500">Video Editing</a></li>
                <li><a href="#" className="hover:text-orange-500">Design Work</a></li>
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

      {/* CSS Animation */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}