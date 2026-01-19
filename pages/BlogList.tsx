
import React, { useState, useEffect } from 'react';
import { PostService } from '../lib/postService';
import { ALL_CATEGORIES } from '../constants';
import { BlogCard } from '../components/BlogCard';
import { Sidebar } from '../components/Sidebar';
import { Post } from '../types';
import { Loader2 } from 'lucide-react';

export const BlogList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      const p = await PostService.getAll();
      setPosts(p);
      setLoading(false);
    };
    fetchPosts();
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Knowledge Hub</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Deep dives into hospital operations, health policy, and the digital transformation of patient care.
          </p>
          
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            <button className="px-5 py-2.5 bg-blue-600 text-white rounded-full text-sm font-bold shadow-md">
              All Topics
            </button>
            {ALL_CATEGORIES.map(cat => (
              <button key={cat} className="px-5 py-2.5 bg-white text-slate-600 hover:text-blue-600 rounded-full text-sm font-bold shadow-sm border border-slate-100 transition-all">
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-24">
             <Loader2 className="h-10 w-10 text-blue-600 animate-spin" />
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-grow space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {posts.map(post => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
              {posts.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                   <p className="text-slate-400 font-medium">No articles found in this feed.</p>
                </div>
              )}
            </div>

            <div className="lg:w-80 flex-shrink-0">
              <Sidebar />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
