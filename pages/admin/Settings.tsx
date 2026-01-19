
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Save, 
  ArrowLeft, 
  Image as ImageIcon, 
  Globe, 
  Info, 
  Mail, 
  Phone, 
  MapPin, 
  Twitter, 
  Linkedin, 
  Facebook, 
  Instagram, 
  Youtube,
  LayoutDashboard,
  Share2,
  Database,
  Link as LinkIcon
} from 'lucide-react';
import { PostService, AuthService } from '../../lib/postService';
import { SiteSettings } from '../../types';

export const AdminSettings: React.FC = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    if (!AuthService.isLoggedIn()) {
      navigate('/admin/login');
      return;
    }
    setSettings(PostService.getSettings());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (settings) {
      PostService.saveSettings(settings);
      alert('Settings saved successfully! If using WordPress, ensure CORS is enabled on your WP server.');
      navigate('/admin/dashboard');
    }
  };

  if (!settings) return null;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/admin/dashboard" className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <h1 className="text-xl font-bold text-slate-900">Site Settings</h1>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all flex items-center space-x-2"
            >
              <Save className="h-4 w-4" />
              <span>Save Settings</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 gap-8">
          {/* WordPress Integration */}
          <section className="bg-white p-8 rounded-[2rem] border border-blue-100 shadow-sm space-y-6 ring-2 ring-blue-50">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900 flex items-center">
                <Database className="h-5 w-5 mr-2 text-blue-600" />
                WordPress Content Integration
              </h2>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={settings.useWordPress}
                  onChange={(e) => setSettings({ ...settings, useWordPress: e.target.checked })}
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                <span className="ml-3 text-sm font-bold text-slate-500 uppercase tracking-widest">Enable WP Mode</span>
              </label>
            </div>
            
            <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100/50 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                  <LinkIcon className="h-3 w-3 mr-1" /> WordPress Site URL
                </label>
                <input
                  type="url"
                  placeholder="https://your-wordpress-site.com"
                  value={settings.wpBaseUrl}
                  onChange={(e) => setSettings({ ...settings, wpBaseUrl: e.target.value })}
                  disabled={!settings.useWordPress}
                  className="w-full px-4 py-3 bg-white border-none rounded-xl focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                />
              </div>
              <p className="text-xs text-blue-700 leading-relaxed italic">
                Note: When "WP Mode" is enabled, the blog feed will fetch directly from your WordPress REST API. Ensure your WordPress site has public REST API access enabled.
              </p>
            </div>
          </section>

          {/* General Site Info */}
          <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center">
              <Globe className="h-5 w-5 mr-2 text-blue-600" />
              Branding & Identity
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Site Name</label>
                <input
                  type="text"
                  value={settings.siteName}
                  onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Site Description</label>
                <input
                  type="text"
                  value={settings.siteDescription}
                  onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </section>

          {/* Home Hero Section */}
          <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center">
              <LayoutDashboard className="h-5 w-5 mr-2 text-blue-600" />
              Home Hero Banner
            </h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hero Title</label>
                <input
                  type="text"
                  value={settings.heroTitle}
                  onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hero Subtitle</label>
                <textarea
                  rows={3}
                  value={settings.heroSubtitle}
                  onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Banner Image URL</label>
                <input
                  type="url"
                  value={settings.heroBannerUrl}
                  onChange={(e) => setSettings({ ...settings, heroBannerUrl: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500"
                />
                <div className="mt-4 rounded-2xl overflow-hidden border border-slate-200">
                  <p className="text-[10px] font-bold text-slate-400 bg-slate-50 px-3 py-1 border-b">Banner Preview</p>
                  <img src={settings.heroBannerUrl} alt="Hero Preview" className="w-full h-48 object-cover" />
                </div>
              </div>
            </div>
          </section>

          {/* Social Media Links */}
          <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center">
              <Share2 className="h-5 w-5 mr-2 text-blue-600" />
              Social Media Presence
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center"><Twitter className="h-3 w-3 mr-1" /> Twitter URL</label>
                <input
                  type="url"
                  value={settings.twitterUrl || ''}
                  onChange={(e) => setSettings({ ...settings, twitterUrl: e.target.value })}
                  placeholder="https://twitter.com/yourprofile"
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center"><Linkedin className="h-3 w-3 mr-1" /> LinkedIn URL</label>
                <input
                  type="url"
                  value={settings.linkedinUrl || ''}
                  onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/yourprofile"
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center"><Facebook className="h-3 w-3 mr-1" /> Facebook URL</label>
                <input
                  type="url"
                  value={settings.facebookUrl || ''}
                  onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
                  placeholder="https://facebook.com/yourpage"
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center"><Instagram className="h-3 w-3 mr-1" /> Instagram URL</label>
                <input
                  type="url"
                  value={settings.instagramUrl || ''}
                  onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                  placeholder="https://instagram.com/yourprofile"
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center"><Youtube className="h-3 w-3 mr-1" /> YouTube URL</label>
                <input
                  type="url"
                  value={settings.youtubeUrl || ''}
                  onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })}
                  placeholder="https://youtube.com/c/yourchannel"
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </section>

          {/* Contact Details */}
          <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center">
              <Info className="h-5 w-5 mr-2 text-blue-600" />
              Contact Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center"><Mail className="h-3 w-3 mr-1" /> Email</label>
                <input
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center"><Phone className="h-3 w-3 mr-1" /> Phone</label>
                <input
                  type="text"
                  value={settings.contactPhone}
                  onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center"><MapPin className="h-3 w-3 mr-1" /> Address</label>
                <input
                  type="text"
                  value={settings.contactAddress}
                  onChange={(e) => setSettings({ ...settings, contactAddress: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
