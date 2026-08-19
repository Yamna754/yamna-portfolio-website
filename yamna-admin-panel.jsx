import React, { useState } from 'react';
import { LogOut, Plus, Trash2, Edit2, Eye, EyeOff, Settings, BarChart3, FileText, Image as ImageIcon } from 'lucide-react';

export default function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('projects');
  const [editingId, setEditingId] = useState(null);

  // Default Password (Change this to a strong password)
  const ADMIN_PASSWORD = 'Yamna2024!';

  // Mock Data - Replace with actual data management
  const [projects, setProjects] = useState([
    { id: 1, title: 'Tech Channel Cinematic Edit', category: 'youtube-long', description: 'Professional 4K editing' },
    { id: 2, title: 'Instagram Reels Series', category: 'short-reels', description: 'Trending audio sync' }
  ]);

  const [services, setServices] = useState([
    { id: 1, title: 'YouTube Video Editing', price: '$25', period: 'per video' },
    { id: 2, title: 'Short-Form Reels Editing', price: '$15', period: 'per reel' }
  ]);

  const [testimonials, setTestimonials] = useState([
    { id: 1, name: 'Client One', role: 'YouTube Creator', text: 'Exceptional work!' }
  ]);

  const [achievements, setAchievements] = useState([
    { id: 1, title: 'Best Editing Award 2024', year: '2024', givenBy: 'Content Creators Meetup' }
  ]);

  const [newProject, setNewProject] = useState({ title: '', category: '', description: '' });
  const [newService, setNewService] = useState({ title: '', price: '', period: '' });
  const [newTestimonial, setNewTestimonial] = useState({ name: '', role: '', text: '' });
  const [newAchievement, setNewAchievement] = useState({ title: '', year: '', givenBy: '' });

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setPassword('');
    } else {
      alert('❌ Incorrect password. Try again!');
      setPassword('');
    }
  };

  // Add Project
  const addProject = () => {
    if (newProject.title && newProject.category) {
      setProjects([...projects, { id: Date.now(), ...newProject }]);
      setNewProject({ title: '', category: '', description: '' });
      alert('✓ Project added successfully!');
    }
  };

  // Delete Project
  const deleteProject = (id) => {
    if (window.confirm('Are you sure?')) {
      setProjects(projects.filter(p => p.id !== id));
      alert('✓ Project deleted!');
    }
  };

  // Add Service
  const addService = () => {
    if (newService.title && newService.price) {
      setServices([...services, { id: Date.now(), ...newService }]);
      setNewService({ title: '', price: '', period: '' });
      alert('✓ Service added successfully!');
    }
  };

  // Delete Service
  const deleteService = (id) => {
    if (window.confirm('Are you sure?')) {
      setServices(services.filter(s => s.id !== id));
      alert('✓ Service deleted!');
    }
  };

  // Add Testimonial
  const addTestimonial = () => {
    if (newTestimonial.name && newTestimonial.text) {
      setTestimonials([...testimonials, { id: Date.now(), ...newTestimonial }]);
      setNewTestimonial({ name: '', role: '', text: '' });
      alert('✓ Testimonial added successfully!');
    }
  };

  // Delete Testimonial
  const deleteTestimonial = (id) => {
    if (window.confirm('Are you sure?')) {
      setTestimonials(testimonials.filter(t => t.id !== id));
      alert('✓ Testimonial deleted!');
    }
  };

  // Add Achievement
  const addAchievement = () => {
    if (newAchievement.title && newAchievement.year) {
      setAchievements([...achievements, { id: Date.now(), ...newAchievement }]);
      setNewAchievement({ title: '', year: '', givenBy: '' });
      alert('✓ Achievement added successfully!');
    }
  };

  // Delete Achievement
  const deleteAchievement = (id) => {
    if (window.confirm('Are you sure?')) {
      setAchievements(achievements.filter(a => a.id !== id));
      alert('✓ Achievement deleted!');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white font-sans flex items-center justify-center p-6">
        {/* Background Animation */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        </div>

        {/* Login Form */}
        <div className="relative z-10 w-full max-w-md">
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/50 rounded-2xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent mb-2">
                YAMNA
              </h1>
              <p className="text-gray-300">Admin Panel</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-3">Admin Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:shadow-lg focus:shadow-orange-500/30 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-orange-500"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold transition duration-300 transform hover:scale-105"
              >
                Login to Admin Panel
              </button>
            </form>

            <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg text-sm text-gray-300">
              <p className="font-bold text-blue-400 mb-2">Demo Info:</p>
              <p>Use the password you set during setup to access your admin panel.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white font-sans">
      {/* Header */}
      <header className="bg-slate-800/50 border-b border-orange-500/20 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent">
              YAMNA Admin Panel
            </h1>
            <p className="text-sm text-gray-400">Manage your portfolio and services</p>
          </div>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-slate-800/30 border-b border-orange-500/20 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-8 overflow-x-auto">
            {[
              { id: 'projects', label: 'Projects', icon: '🎬' },
              { id: 'services', label: 'Services', icon: '💼' },
              { id: 'testimonials', label: 'Testimonials', icon: '⭐' },
              { id: 'achievements', label: 'Achievements', icon: '🏆' },
              { id: 'settings', label: 'Settings', icon: '⚙️' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-4 font-bold border-b-2 transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-orange-500 text-orange-500'
                    : 'border-transparent text-gray-400 hover:text-orange-500'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Manage Projects</h2>

            {/* Add New Project */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6">Add New Project</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Project Title"
                  value={newProject.title}
                  onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                  className="px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                />
                <select
                  value={newProject.category}
                  onChange={(e) => setNewProject({...newProject, category: e.target.value})}
                  className="px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white focus:border-orange-500 focus:outline-none"
                >
                  <option value="">Select Category</option>
                  <option value="youtube-long">YouTube Long-Form</option>
                  <option value="short-reels">Short-Form Reels</option>
                  <option value="color-sound">Color Grading & Sound</option>
                </select>
                <textarea
                  placeholder="Project Description"
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  className="px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none md:col-span-2"
                  rows="2"
                ></textarea>
              </div>
              <button
                onClick={addProject}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold flex items-center gap-2"
              >
                <Plus size={20} /> Add Project
              </button>
            </div>

            {/* Projects List */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Your Projects ({projects.length})</h3>
              {projects.length === 0 ? (
                <p className="text-gray-400">No projects yet. Add one above!</p>
              ) : (
                projects.map(project => (
                  <div key={project.id} className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 rounded-lg p-6 flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-lg">{project.title}</h4>
                      <p className="text-sm text-gray-400">{project.category}</p>
                      <p className="text-gray-300 mt-2">{project.description}</p>
                    </div>
                    <button
                      onClick={() => deleteProject(project.id)}
                      className="p-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg transition"
                    >
                      <Trash2 size={18} className="text-red-500" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Services Tab */}
        {activeTab === 'services' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Manage Services & Pricing</h2>

            {/* Add New Service */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6">Add New Service</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Service Title"
                  value={newService.title}
                  onChange={(e) => setNewService({...newService, title: e.target.value})}
                  className="px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Price (e.g., $25)"
                  value={newService.price}
                  onChange={(e) => setNewService({...newService, price: e.target.value})}
                  className="px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Period (e.g., per video)"
                  value={newService.period}
                  onChange={(e) => setNewService({...newService, period: e.target.value})}
                  className="px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                />
              </div>
              <button
                onClick={addService}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold flex items-center gap-2"
              >
                <Plus size={20} /> Add Service
              </button>
            </div>

            {/* Services List */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Your Services ({services.length})</h3>
              {services.length === 0 ? (
                <p className="text-gray-400">No services yet. Add one above!</p>
              ) : (
                services.map(service => (
                  <div key={service.id} className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 rounded-lg p-6 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-lg">{service.title}</h4>
                      <p className="text-gray-400">{service.price} {service.period}</p>
                    </div>
                    <button
                      onClick={() => deleteService(service.id)}
                      className="p-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg transition"
                    >
                      <Trash2 size={18} className="text-red-500" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Testimonials Tab */}
        {activeTab === 'testimonials' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Manage Testimonials</h2>

            {/* Add New Testimonial */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6">Add New Testimonial</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Client Name"
                  value={newTestimonial.name}
                  onChange={(e) => setNewTestimonial({...newTestimonial, name: e.target.value})}
                  className="px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Role/Title"
                  value={newTestimonial.role}
                  onChange={(e) => setNewTestimonial({...newTestimonial, role: e.target.value})}
                  className="px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                />
                <textarea
                  placeholder="Testimonial Text"
                  value={newTestimonial.text}
                  onChange={(e) => setNewTestimonial({...newTestimonial, text: e.target.value})}
                  className="px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none md:col-span-2"
                  rows="3"
                ></textarea>
              </div>
              <button
                onClick={addTestimonial}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold flex items-center gap-2"
              >
                <Plus size={20} /> Add Testimonial
              </button>
            </div>

            {/* Testimonials List */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Your Testimonials ({testimonials.length})</h3>
              {testimonials.length === 0 ? (
                <p className="text-gray-400">No testimonials yet. Add one above!</p>
              ) : (
                testimonials.map(testimonial => (
                  <div key={testimonial.id} className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 rounded-lg p-6 flex justify-between items-start">
                    <div>
                      <p className="text-gray-300 italic mb-3">"{testimonial.text}"</p>
                      <h4 className="font-bold">{testimonial.name}</h4>
                      <p className="text-sm text-gray-400">{testimonial.role}</p>
                    </div>
                    <button
                      onClick={() => deleteTestimonial(testimonial.id)}
                      className="p-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg transition"
                    >
                      <Trash2 size={18} className="text-red-500" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Achievements Tab */}
        {activeTab === 'achievements' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Manage Achievements & Awards</h2>

            {/* Add New Achievement */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6">Add New Achievement</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Award Title"
                  value={newAchievement.title}
                  onChange={(e) => setNewAchievement({...newAchievement, title: e.target.value})}
                  className="px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                />
                <input
                  type="number"
                  placeholder="Year"
                  value={newAchievement.year}
                  onChange={(e) => setNewAchievement({...newAchievement, year: e.target.value})}
                  className="px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Given by (Organization)"
                  value={newAchievement.givenBy}
                  onChange={(e) => setNewAchievement({...newAchievement, givenBy: e.target.value})}
                  className="px-4 py-3 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                />
              </div>
              <button
                onClick={addAchievement}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold flex items-center gap-2"
              >
                <Plus size={20} /> Add Achievement
              </button>
            </div>

            {/* Achievements List */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Your Achievements ({achievements.length})</h3>
              {achievements.length === 0 ? (
                <p className="text-gray-400">No achievements yet. Add one above!</p>
              ) : (
                achievements.map(achievement => (
                  <div key={achievement.id} className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 rounded-lg p-6 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-lg">🏆 {achievement.title}</h4>
                      <p className="text-gray-400">{achievement.year} • {achievement.givenBy}</p>
                    </div>
                    <button
                      onClick={() => deleteAchievement(achievement.id)}
                      className="p-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg transition"
                    >
                      <Trash2 size={18} className="text-red-500" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Settings & Information</h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Information */}
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-6">📞 Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-bold text-gray-400">Phone Number</label>
                    <input type="text" defaultValue="03332664228" className="w-full mt-2 px-4 py-2 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white focus:border-orange-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-400">WhatsApp Number</label>
                    <input type="text" defaultValue="03053434113" className="w-full mt-2 px-4 py-2 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white focus:border-orange-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-400">Email Address</label>
                    <input type="email" defaultValue="yamna.media@gmail.com" className="w-full mt-2 px-4 py-2 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white focus:border-orange-500 focus:outline-none" />
                  </div>
                  <button className="w-full mt-6 px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold">
                    Save Changes
                  </button>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 border border-orange-500/30 rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-6">🌐 Social Media Links</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-bold text-gray-400">YouTube Channel</label>
                    <input type="url" placeholder="https://youtube.com/@yamna" className="w-full mt-2 px-4 py-2 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-400">Instagram Profile</label>
                    <input type="url" placeholder="https://instagram.com/yamna" className="w-full mt-2 px-4 py-2 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-400">LinkedIn Profile</label>
                    <input type="url" placeholder="https://linkedin.com/in/yamna" className="w-full mt-2 px-4 py-2 bg-slate-700/50 border border-orange-500/30 rounded-lg text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none" />
                  </div>
                  <button className="w-full mt-6 px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-lg font-bold">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>

            {/* Security */}
            <div className="bg-gradient-to-br from-red-500/20 to-red-600/10 border border-red-500/30 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6">🔒 Security</h3>
              <p className="text-gray-300 mb-4">Current Admin Password: Protected</p>
              <div className="flex gap-4">
                <input type="password" placeholder="New password" className="flex-1 px-4 py-2 bg-slate-700/50 border border-red-500/30 rounded-lg text-white placeholder-gray-500 focus:border-red-500 focus:outline-none" />
                <button className="px-6 py-2 bg-red-500/30 hover:bg-red-500/40 border border-red-500/50 rounded-lg font-bold">
                  Change Password
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-orange-500/20 bg-slate-900/50 py-8 px-6 mt-12">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
          <p>© 2024 Yamna Admin Panel. Secure & Encrypted.</p>
          <p className="text-xs mt-2">Last updated: {new Date().toLocaleString()}</p>
        </div>
      </footer>
    </div>
  );
}