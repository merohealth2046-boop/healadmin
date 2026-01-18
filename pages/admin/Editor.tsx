
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Save, X, ArrowLeft, Image as ImageIcon, Type, Layout, Tag } from 'lucide-react';
import { PostService, AuthService } from '../../lib/postService';
import { Category, Post } from '../../types';

export const PostEditor: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Partial<Post>>({
    title: '',
    summary: '',
    content: '',
    category: Category.Operations,
    imageUrl: 'https://picsum.photos/seed/healthcare/800/450',
    tags: [],
    author: {
      name: 'Admin User',
      role: 'Staff Editor',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
    }
  });

  useEffect(() => {
    if (!AuthService.isLoggedIn()) {
      navigate('/admin/login');
      return;
    }
    if (id) {
      const post = PostService.getById(id);
      if (post) setFormData(post);
    }
  }, [id]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    PostService.save(formData);
    navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/admin/dashboard" className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <h1 className="text-xl font-bold text-slate-900">
              {id ? 'Edit Article' : 'Draft New Article'}
            </h1>
          </div>
          <div className="flex items-center space-x-3">
            <Link to="/admin/dashboard" className="px-4 py-2 text-slate-500 font-bold hover:bg-slate-100 rounded-xl transition-all">
              Cancel
            </Link>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all flex items-center space-x-2"
            >
              <Save className="h-4 w-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-12">
        <form className="grid grid-cols-1 lg:grid-cols-3 gap-12" onSubmit={handleSave}>
          <div className="lg:col-span-2 space-y-8">
            {/* Main Fields */}
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                  <Type className="h-3 w-3 mr-1" /> Article Title
                </label>
                <input
                  required
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="E.g., The Future of Hospital Efficiency"
                  className="w-full text-3xl font-bold text-slate-900 border-none p-0 focus:ring-0 placeholder-slate-200"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                   Summary Hook
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  placeholder="A brief overview to catch the reader's attention..."
                  className="w-full text-lg text-slate-600 border-none p-0 focus:ring-0 placeholder-slate-200 resize-none"
                />
              </div>
            </div>

            {/* Content Area */}
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-4">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                Article Body (HTML Supported)
              </label>
              <textarea
                required
                rows={15}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full text-slate-700 border-none p-0 focus:ring-0 font-mono text-sm leading-relaxed"
                placeholder="<h2>Introduction</h2><p>Start writing here...</p>"
              />
            </div>
          </div>

          <div className="space-y-8">
            {/* Meta Sidebar */}
            <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                  <Layout className="h-3 w-3 mr-1" /> Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-semibold text-slate-700 focus:ring-2 focus:ring-blue-500"
                >
                  {Object.values(Category).map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                  <ImageIcon className="h-3 w-3 mr-1" /> Featured Image URL
                </label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm text-slate-700 focus:ring-2 focus:ring-blue-500"
                  placeholder="https://images.unsplash.com/..."
                />
                {formData.imageUrl && (
                   <img src={formData.imageUrl} className="mt-2 w-full h-32 object-cover rounded-xl" alt="Preview" />
                )}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
                  <Tag className="h-3 w-3 mr-1" /> Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={formData.tags?.join(', ')}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value.split(',').map(t => t.trim()) })}
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm text-slate-700 focus:ring-2 focus:ring-blue-500"
                  placeholder="digital, health, tech"
                />
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100 space-y-4">
              <h4 className="text-blue-900 font-bold text-sm">Publishing Help</h4>
              <p className="text-blue-700 text-xs leading-relaxed">
                Use standard HTML tags like &lt;h2&gt;, &lt;p&gt;, and &lt;ul&gt; in the content area for rich text formatting. The site handles the styling automatically.
              </p>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};
