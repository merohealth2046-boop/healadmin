
import React from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { MOCK_POSTS, ALL_TAGS, ALL_CATEGORIES } from '../constants';
import { Link } from 'react-router-dom';

export const Sidebar: React.FC = () => {
  const recentPosts = MOCK_POSTS.slice(0, 3);

  return (
    <aside className="space-y-8">
      {/* Search Widget */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Search Articles</h3>
        <div className="relative">
          <input
            type="text"
            placeholder="Search topics..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
          <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
        </div>
      </div>

      {/* Categories Widget */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Categories</h3>
        <ul className="space-y-2">
          {ALL_CATEGORIES.map((cat) => (
            <li key={cat}>
              <Link
                to={`/blog?category=${cat}`}
                className="flex items-center justify-between text-slate-600 hover:text-blue-600 group transition-colors py-1"
              >
                <span className="text-sm font-medium">{cat}</span>
                <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Recent Posts Widget */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Insights</h3>
        <div className="space-y-6">
          {recentPosts.map((post) => (
            <Link key={post.id} to={`/post/${post.id}`} className="group flex space-x-3">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="h-16 w-16 object-cover rounded-lg flex-shrink-0"
              />
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 line-clamp-2 leading-snug">
                  {post.title}
                </h4>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">
                  {post.date}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Tags Widget */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Trending Tags</h3>
        <div className="flex flex-wrap gap-2">
          {ALL_TAGS.map((tag) => (
            <Link
              key={tag}
              to={`/blog?tag=${tag}`}
              className="px-3 py-1.5 bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg text-xs font-medium transition-all"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
};
