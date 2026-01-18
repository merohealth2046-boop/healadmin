
import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, User, ArrowRight } from 'lucide-react';
import { Post } from '../types';

interface BlogCardProps {
  post: Post;
  horizontal?: boolean;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post, horizontal = false }) => {
  if (horizontal) {
    return (
      <article className="group bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row">
        <div className="md:w-2/5 overflow-hidden">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-48 md:h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-6 md:p-8 md:w-3/5 flex flex-col justify-center">
          <div className="flex items-center space-x-2 mb-4">
            <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
              {post.category}
            </span>
          </div>
          <Link to={`/post/${post.id}`}>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
              {post.title}
            </h3>
          </Link>
          <p className="text-slate-600 text-sm md:text-base mb-6 line-clamp-2">
            {post.summary}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center space-x-3 text-slate-500 text-xs font-medium">
              <div className="flex items-center">
                <User className="h-3.5 w-3.5 mr-1 text-slate-400" />
                {post.author.name}
              </div>
              <div className="flex items-center border-l border-slate-200 pl-3">
                <Clock className="h-3.5 w-3.5 mr-1 text-slate-400" />
                {post.readTime}
              </div>
            </div>
            <Link to={`/post/${post.id}`} className="flex items-center text-blue-600 font-bold text-sm group/btn">
              Read More
              <ArrowRight className="ml-1 h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="relative h-56 overflow-hidden">
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-blue-700 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide shadow-sm">
            {post.category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center space-x-2 text-slate-400 text-xs mb-3 font-medium">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
        <Link to={`/post/${post.id}`}>
          <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
            {post.title}
          </h3>
        </Link>
        <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed">
          {post.summary}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src={post.author.avatar} alt={post.author.name} className="h-8 w-8 rounded-full border border-slate-100" />
            <span className="text-slate-700 text-xs font-semibold">{post.author.name}</span>
          </div>
          <Link to={`/post/${post.id}`} className="text-blue-600 hover:text-blue-700 p-2 bg-blue-50 rounded-lg transition-colors group/btn">
            <ArrowRight className="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
};
