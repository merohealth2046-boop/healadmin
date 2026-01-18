
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  ExternalLink, 
  LogOut, 
  LayoutDashboard, 
  FileText, 
  Settings as SettingsIcon,
  BarChart3,
  Users,
  Eye,
  MousePointerClick,
  TrendingUp,
  Activity
} from 'lucide-react';
import { PostService, AuthService } from '../../lib/postService';
import { Post, Category } from '../../types';

type DashboardTab = 'posts' | 'analytics';

export const AdminDashboard: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState<DashboardTab>('posts');
  const navigate = useNavigate();

  useEffect(() => {
    if (!AuthService.isLoggedIn()) {
      navigate('/admin/login');
      return;
    }
    setPosts(PostService.getAll());
  }, []);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      PostService.delete(id);
      setPosts(PostService.getAll());
    }
  };

  const handleLogout = () => {
    AuthService.logout();
    navigate('/');
  };

  // Mock Analytics Calculation
  const totalViews = posts.length * 1240;
  const avgEngagement = 4.8;
  const categoryStats = Object.values(Category).map(cat => ({
    name: cat,
    count: posts.filter(p => p.category === cat).length
  }));

  const AnalyticsCard = ({ icon: Icon, label, value, trend, trendUp }: any) => (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="bg-blue-50 p-3 rounded-2xl">
          <Icon className="h-6 w-6 text-blue-600" />
        </div>
        {trend && (
          <span className={`text-xs font-bold px-2 py-1 rounded-lg ${trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        <p className="text-3xl font-extrabold text-slate-900 mt-1">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex">
        <div className="p-8 border-b border-slate-800">
          <Link to="/" className="flex items-center space-x-2 text-blue-400 font-bold text-xl">
            AdminPro
          </Link>
        </div>
        <nav className="flex-grow p-4 space-y-2 pt-8">
          <button 
            onClick={() => setActiveTab('posts')}
            className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all ${activeTab === 'posts' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <LayoutDashboard className="h-5 w-5" />
            <span className="font-semibold">Articles</span>
          </button>
          <button 
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all ${activeTab === 'analytics' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <BarChart3 className="h-5 w-5" />
            <span className="font-semibold">Analytics</span>
          </button>
          <Link to="/admin/editor" className="flex items-center space-x-3 p-3 text-slate-400 hover:bg-slate-800 hover:text-white rounded-xl transition-all">
            <FileText className="h-5 w-5" />
            <span className="font-semibold">Create Post</span>
          </Link>
          <Link to="/admin/settings" className="flex items-center space-x-3 p-3 text-slate-400 hover:bg-slate-800 hover:text-white rounded-xl transition-all">
            <SettingsIcon className="h-5 w-5" />
            <span className="font-semibold">Site Settings</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button onClick={handleLogout} className="flex items-center space-x-3 p-3 text-red-400 hover:bg-red-950/30 w-full rounded-xl transition-all">
            <LogOut className="h-5 w-5" />
            <span className="font-semibold">Logout</span>
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-grow p-8 md:p-12 overflow-y-auto">
        {activeTab === 'posts' ? (
          <>
            <header className="flex justify-between items-center mb-12">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900">Manage Content</h1>
                <p className="text-slate-500 mt-1">Review, edit, and publish new healthcare insights.</p>
              </div>
              <Link to="/admin/editor" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 shadow-lg transition-all">
                <Plus className="h-5 w-5" />
                <span>New Article</span>
              </Link>
            </header>

            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Article</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Category</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Author</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 max-w-md">
                        <div className="flex items-center space-x-3">
                          <img src={post.imageUrl} className="h-10 w-10 rounded-lg object-cover" alt="" />
                          <div>
                            <p className="font-bold text-slate-900 line-clamp-1">{post.title}</p>
                            <p className="text-xs text-slate-400 line-clamp-1">{post.date}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase rounded-lg">
                          {post.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <img src={post.author.avatar} className="h-6 w-6 rounded-full" alt="" />
                          <span className="text-sm text-slate-600 font-medium">{post.author.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end space-x-2">
                          <Link to={`/post/${post.id}`} target="_blank" className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                          <Link to={`/admin/editor/${post.id}`} className="p-2 text-slate-400 hover:text-emerald-600 transition-colors">
                            <Edit2 className="h-4 w-4" />
                          </Link>
                          <button onClick={() => handleDelete(post.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {posts.length === 0 && (
                <div className="p-12 text-center">
                  <p className="text-slate-500">No articles found. Start by creating your first post.</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="space-y-12 animate-in fade-in duration-500">
            <header>
              <h1 className="text-3xl font-extrabold text-slate-900">Performance Analytics</h1>
              <p className="text-slate-500 mt-1">Real-time metrics on content reach and professional engagement.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <AnalyticsCard 
                icon={Eye} 
                label="Total Impressions" 
                value={totalViews.toLocaleString()} 
                trend="+12.5%" 
                trendUp={true} 
              />
              <AnalyticsCard 
                icon={Users} 
                label="Unique Visitors" 
                value={(totalViews / 4).toLocaleString()} 
                trend="+5.2%" 
                trendUp={true} 
              />
              <AnalyticsCard 
                icon={MousePointerClick} 
                label="Avg. CTR" 
                value={`${avgEngagement}%`} 
                trend="-0.4%" 
                trendUp={false} 
              />
              <AnalyticsCard 
                icon={FileText} 
                label="Total Articles" 
                value={posts.length} 
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Category Breakdown */}
              <div className="lg:col-span-1 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">Topics Distribution</h3>
                  <Activity className="h-5 w-5 text-slate-400" />
                </div>
                <div className="space-y-4">
                  {categoryStats.map((stat, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-500">
                        <span>{stat.name}</span>
                        <span>{stat.count} articles</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-600 rounded-full transition-all duration-1000" 
                          style={{ width: `${(stat.count / posts.length) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Performing Articles */}
              <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">Top Strategic Insights</h3>
                  <TrendingUp className="h-5 w-5 text-emerald-500" />
                </div>
                <div className="space-y-6">
                  {posts.slice(0, 4).map((post, i) => (
                    <div key={post.id} className="flex items-center justify-between group">
                      <div className="flex items-center space-x-4">
                        <div className="text-lg font-black text-slate-200 group-hover:text-blue-100 transition-colors">0{i+1}</div>
                        <div>
                          <p className="font-bold text-slate-900 line-clamp-1">{post.title}</p>
                          <p className="text-xs text-slate-400 uppercase font-bold">{post.category}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-slate-900">{(totalViews / (i + 2)).toFixed(0)} views</p>
                        <p className="text-xs text-emerald-600 font-bold">High Engagement</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
