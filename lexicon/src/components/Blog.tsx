import React from 'react';
import { BLOG_POSTS } from '../data/blogPosts';
import { BlogPost, PageType } from '../types';
import { BookOpen, Calendar, ArrowLeft, ChevronRight, FileText, Sparkles, RefreshCw, Sliders, SlidersHorizontal } from 'lucide-react';

interface BlogProps {
  currentBlogSlug: string | null;
  onNavigate: (page: PageType, blogSlug?: string | null) => void;
}

export default function Blog({ currentBlogSlug, onNavigate }: BlogProps) {
  
  // Find current post if slug is set
  const currentPost = currentBlogSlug 
    ? BLOG_POSTS.find((p) => p.slug === currentBlogSlug) 
    : null;

  const handlePostClick = (slug: string) => {
    onNavigate('blog', slug);
    window.scrollTo(0, 0);
  };

  const handleBackToBlog = () => {
    onNavigate('blog', null);
    window.scrollTo(0, 0);
  };

  // Render individual blog post view
  if (currentPost) {
    return (
      <div className="bg-cream-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="max-w-4xl mx-auto space-y-10">
          
          {/* Back button */}
          <div>
            <button
              onClick={handleBackToBlog}
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-gray-500 hover:text-navy-950 transition cursor-pointer"
            >
              <ArrowLeft size={16} /> Back to Blog
            </button>
          </div>

          {/* Article Header block */}
          <article className="bg-white border border-cream-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-gold-500 uppercase">
                <Calendar size={14} /> {currentPost.date} &bull; Lexicon Publisher
              </div>
              <h1 className="sculpted-heading text-3xl sm:text-4xl md:text-5xl font-black text-navy-950 leading-tight">
                {currentPost.title}
              </h1>
              <div className="w-20 h-1.5 bg-gold-500 rounded"></div>
            </div>

            {/* Main content using dangerouslySetInnerHTML */}
            <div 
              className="prose-custom text-gray-600 space-y-6 text-base sm:text-lg overflow-hidden leading-relaxed"
              dangerouslySetInnerHTML={{ __html: currentPost.content }}
            />
          </article>

          {/* Bottom Call to Action Grid */}
          <div className="bg-navy-950 text-white rounded-2xl p-8 border border-navy-900 shadow-xl space-y-6">
            <div className="space-y-2">
              <h3 className="sculpted-heading text-2xl font-bold tracking-wider text-gold-500">Sculpt Your Sentences with AI</h3>
              <p className="text-gray-400 text-sm max-w-xl leading-relaxed">
                Found these tips helpful? Lexicon offers a full collection of artificial writing assistants for bloggers, students, and copywriters. Try them entirely free.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-navy-900">
              {[
                { label: 'Word Counter', page: 'word-counter' as PageType, icon: <FileText size={16} /> },
                { label: 'Grammar Fixer', page: 'grammar-fixer' as PageType, icon: <Sparkles size={16} /> },
                { label: 'Paraphraser', page: 'paraphraser' as PageType, icon: <RefreshCw size={16} /> },
                { label: 'Tone Changer', page: 'tone-changer' as PageType, icon: <Sliders size={16} /> }
              ].map((tool) => (
                <button
                  key={tool.page}
                  onClick={() => { onNavigate(tool.page, null); window.scrollTo(0,0); }}
                  className="flex items-center gap-2 p-3 rounded-lg bg-navy-900 border border-navy-900 hover:border-gold-500 hover:text-gold-500 text-gray-300 transition text-xs font-semibold"
                >
                  {tool.icon}
                  {tool.label}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    );
  }

  // Render main index blog list view
  return (
    <div className="bg-cream-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Page Head details */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cream-100 border border-cream-200 text-gold-600 text-xs font-mono font-bold uppercase tracking-wider rounded-full">
            <BookOpen size={14} /> Creative Writing Portal
          </div>
          <h1 className="sculpted-heading text-4xl sm:text-5xl font-black text-navy-950 tracking-tight">Lexicon Tips & Blog</h1>
          <div className="w-16 h-1 bg-gold-500 mx-auto rounded"></div>
          <p className="text-gray-500 max-w-sm sm:max-w-md mx-auto text-sm sm:text-base leading-relaxed">
            Discover tips, guides, and writing tutorials to help you polish your style and craft perfect reports.
          </p>
        </div>

        {/* 7 Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-0">
          {BLOG_POSTS.map((post) => (
            <article 
              key={post.slug}
              className="bg-white border border-cream-200 rounded-2xl p-6 hover:shadow-xl hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="text-xxs font-mono font-bold tracking-widest text-gold-500 border-b border-cream-150 pb-2 flex items-center gap-1.5 uppercase">
                  <Calendar size={12} /> {post.date}
                </span>
                
                <h2 className="sculpted-heading font-black text-xl sm:text-2xl text-navy-950 line-clamp-2 leading-tight">
                  {post.title}
                </h2>
                
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 font-sans">
                  {post.description}
                </p>
              </div>

              <div className="pt-6 border-t border-cream-100 mt-6 md:mt-8">
                <button
                  onClick={() => handlePostClick(post.slug)}
                  className="w-full py-3 border border-navy-50 text-navy-905 hover:bg-gold-500 hover:text-navy-950 hover:border-gold-500 font-sans font-semibold text-xs rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Read Full Article <ChevronRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
