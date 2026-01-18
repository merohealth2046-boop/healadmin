
import React, { useState, useEffect } from 'react';
import { ArrowRight, Activity, ShieldCheck, Microscope, Database } from 'lucide-react';
import { PostService } from '../lib/postService';
import { BlogCard } from '../components/BlogCard';
import { Link } from 'react-router-dom';
import { Post, SiteSettings } from '../types';

const FeatureItem = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
      <Icon className="h-6 w-6 text-emerald-600" />
    </div>
    <h3 className="text-lg font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
  </div>
);

export const Home: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    setPosts(PostService.getAll());
    setSettings(PostService.getSettings());
  }, []);

  const featuredPost = posts[0];
  const recentPosts = posts.slice(1, 4);

  if (!featuredPost || !settings) return null;

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Banner Section */}
      <section className="relative w-full h-[600px] md:h-[700px] flex items-center overflow-hidden">
        {/* Banner Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={settings.heroBannerUrl} 
            alt="Hero Banner" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600/20 backdrop-blur-md rounded-full border border-blue-400/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400"></span>
              </span>
              <span className="text-xs font-bold text-blue-100 tracking-wide uppercase">Live Insights</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1]">
              {settings.heroTitle.split(' ').map((word, i, arr) => (
                <span key={i}>
                  {i === arr.length - 1 ? <span className="text-blue-400">{word}</span> : word + ' '}
                </span>
              ))}
            </h1>
            
            <p className="text-lg md:text-xl text-slate-200 leading-relaxed max-w-2xl">
              {settings.heroSubtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/blog" className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center">
                Explore Blog <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/about" className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-xl font-bold text-lg hover:bg-white/20 transition-all shadow-sm flex items-center justify-center">
                Our Mission
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute bottom-0 right-0 p-12 hidden lg:block">
           <div className="bg-white/10 backdrop-blur-xl p-6 rounded-[2rem] border border-white/20 shadow-2xl flex items-center space-x-4">
              <div className="bg-emerald-500 p-3 rounded-2xl">
                 <Activity className="h-6 w-6 text-white" />
              </div>
              <div>
                 <p className="text-white font-bold text-sm">System Efficiency</p>
                 <p className="text-blue-200 text-xs">+24% improvement rate</p>
              </div>
           </div>
        </div>
      </section>

      {/* Featured Articles Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Featured Strategic Insights</h2>
            <p className="text-slate-600">Selected long-form analyses on the challenges and opportunities in modern healthcare systems.</p>
          </div>
          <Link to="/blog" className="text-blue-600 font-bold hover:text-blue-700 flex items-center group whitespace-nowrap">
            View All Posts <ArrowRight className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <BlogCard post={featuredPost} horizontal />
          </div>
          <div className="space-y-8">
            {recentPosts.map(post => (
              <Link key={post.id} to={`/post/${post.id}`} className="group block space-y-2">
                 <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">{post.category}</p>
                 <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">{post.title}</h3>
                 <p className="text-sm text-slate-500 line-clamp-2">{post.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Topics Section */}
      <section className="bg-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Our Core Focus Areas</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">We bridge the gap between clinical excellence and administrative efficiency through these key pillars.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureItem 
              icon={ShieldCheck} 
              title="Operational Security" 
              desc="Maintaining compliance and safety protocols in high-risk environments through systematic oversight."
            />
            <FeatureItem 
              icon={Activity} 
              title="Patient Outcomes" 
              desc="Metrics-driven approaches to improving quality of care and long-term recovery rates."
            />
            <FeatureItem 
              icon={Database} 
              title="Clinical Analytics" 
              desc="Transforming raw medical data into actionable intelligence for hospital leadership."
            />
            <FeatureItem 
              icon={Microscope} 
              title="Digital Innovation" 
              desc="Exploring the frontier of health-tech, from AI diagnostics to blockchain medical records."
            />
          </div>
        </div>
      </section>
    </div>
  );
};
