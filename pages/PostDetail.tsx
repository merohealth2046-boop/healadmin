
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PostService } from '../lib/postService';
import { Sidebar } from '../components/Sidebar';
import { Clock, Calendar, Share2, Bookmark, ArrowLeft } from 'lucide-react';
import { Post } from '../types';

export const PostDetail: React.FC = () => {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (id) {
      const p = PostService.getById(id);
      if (p) setPost(p);
    }
  }, [id]);

  if (!post) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-slate-500">Post not found.</p>
    </div>
  );

  return (
    <div className="bg-white min-h-screen">
      {/* Post Header */}
      <div className="bg-slate-50 border-b border-slate-100 py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/blog" className="inline-flex items-center text-blue-600 font-bold mb-8 group">
            <ArrowLeft className="h-4 w-4 mr-2 transform group-hover:-translate-x-1 transition-transform" />
            Back to Insights
          </Link>
          <div className="space-y-6">
            <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 pt-4 text-slate-500 text-sm font-medium">
              <div className="flex items-center space-x-3">
                <img src={post.author.avatar} alt={post.author.name} className="h-12 w-12 rounded-full ring-2 ring-white shadow-sm" />
                <div>
                  <p className="text-slate-900 font-bold">{post.author.name}</p>
                  <p className="text-xs">{post.author.role}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-slate-400" />
                {post.date}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-slate-400" />
                {post.readTime}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          <article className="lg:w-2/3">
            <img 
              src={post.imageUrl} 
              alt={post.title} 
              className="w-full h-[400px] object-cover rounded-[2rem] shadow-lg mb-12"
            />
            
            <div 
              className="prose prose-slate prose-lg max-w-none prose-headings:text-slate-900 prose-a:text-blue-600 prose-blockquote:border-blue-600 prose-img:rounded-2xl"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-16 pt-8 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-50 text-slate-600 rounded-lg text-sm font-medium">
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center space-x-4">
                <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                  <Share2 className="h-5 w-5" />
                </button>
                <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                  <Bookmark className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="mt-12 p-8 bg-slate-50 rounded-[2rem] border border-slate-100 flex flex-col md:flex-row items-center md:items-start text-center md:text-left space-y-4 md:space-y-0 md:space-x-6">
              <img src={post.author.avatar} alt={post.author.name} className="h-24 w-24 rounded-2xl object-cover shadow-sm" />
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-slate-900">About {post.author.name}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {post.author.name} is a senior healthcare strategist with over 15 years of experience in hospital operations and digital integration. They frequently write about the intersection of technology and patient care.
                </p>
                <Link to="/blog" className="inline-block text-blue-600 text-sm font-bold pt-2 hover:underline">View all articles by {post.author.name}</Link>
              </div>
            </div>
          </article>

          <div className="lg:w-1/3 flex-shrink-0">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  );
};
