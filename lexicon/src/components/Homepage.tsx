import React from 'react';
import { PageType } from '../types';
import { FileText, Sliders, RefreshCw, Sparkles, SlidersHorizontal, BookOpen } from 'lucide-react';

interface HomepageProps {
  onNavigate: (page: PageType, blogSlug?: string | null) => void;
}

export default function Homepage({ onNavigate }: HomepageProps) {
  
  const toolsList = [
    {
      name: 'Word Counter',
      slug: 'word-counter' as PageType,
      desc: 'Count words, characters, sentences, paragraphs, reading and speaking times instantly in real time.',
      icon: <FileText className="h-6 w-6 text-gold-500" />
    },
    {
      name: 'Grammar Fixer',
      slug: 'grammar-fixer' as PageType,
      desc: 'Fix grammar, syntax, spelling, and styling errors immediately with cutting-edge semantic AI corrections.',
      icon: <Sparkles className="h-6 w-6 text-gold-500" />
    },
    {
      name: 'Paraphraser',
      slug: 'paraphraser' as PageType,
      desc: 'Rephrase your paragraphs beautifully across five custom editorial modes for premium distinctiveness.',
      icon: <RefreshCw className="h-6 w-6 text-gold-500" />
    },
    {
      name: 'Tone Changer',
      slug: 'tone-changer' as PageType,
      desc: 'Shape and sculpt your style into professional, empathetic, friendly, or persuasive communication.',
      icon: <Sliders className="h-6 w-6 text-gold-500" />
    },
    {
      name: 'Summarizer',
      slug: 'summarizer' as PageType,
      desc: 'Condense long research papers, essays, or blogs into short, precise, or bulleted summaries.',
      icon: <SlidersHorizontal className="h-6 w-6 text-gold-500" />
    }
  ];

  return (
    <div className="bg-cream-50 text-navy-950">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-32 md:pb-36 px-4 max-w-7xl mx-auto text-center border-b border-cream-200">
        <div className="absolute inset-0 bg-[radial-gradient(#C5A880_1px,transparent_1px)] [background-size:16px_16px] opacity-15"></div>
        <div className="relative z-10 space-y-8 max-w-4xl mx-auto">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cream-100 border border-cream-300 shadow-sm text-xs font-semibold tracking-wider text-navy-800 uppercase animate-fade-in">
            <Sparkles size={14} className="text-gold-500" /> Powered by Gemini Intelligent Models
          </div>
          
          <h1 className="sculpted-heading text-5xl md:text-7xl lg:text-8xl font-black text-navy-900 tracking-tight leading-none">
            Every word, <span className="text-gold-600 block sm:inline italic font-normal">sculpted.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-sans max-w-2xl mx-auto">
            Free AI-powered writing tools for students, bloggers, and professionals. Count, correct, paraphrase, adjust tone, and summarize all in one streamlined editor interface.
          </p>
          
          <div className="flex justify-center pt-4">
            <button
              onClick={() => onNavigate('word-counter')}
              className="px-8 py-4 bg-navy-900 text-white font-semibold rounded-xl text-lg hover:bg-gold-500 hover:text-navy-950 shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-102 flex items-center gap-3 cursor-pointer group"
            >
              Start Writing Free
              <FileText className="h-5 w-5 transform group-hover:translate-x-1 transition" />
            </button>
          </div>

        </div>
      </section>

      {/* Tools Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="sculpted-heading text-4xl md:text-5xl font-bold tracking-tight text-navy-900">Our Professional Toolkit</h2>
          <div className="w-16 h-1 bg-gold-500 mx-auto rounded"></div>
          <p className="text-gray-600 font-sans max-w-lg mx-auto">
            Engineered to elevate clarity, credibility, and authority with modern simplicity. No login required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {toolsList.map((tool) => (
            <div
              key={tool.slug}
              className="bg-white border border-cream-200 rounded-2xl p-8 hover:border-gold-500/50 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-5">
                <div className="inline-block p-4 bg-cream-50 group-hover:bg-gold-500 group-hover:text-navy-950 rounded-xl transition-colors duration-300">
                  {tool.icon}
                </div>
                <h3 className="sculpted-heading font-bold text-2xl text-navy-900">{tool.name}</h3>
                <p className="text-sm line-clamp-3 text-gray-500 font-sans leading-relaxed">{tool.desc}</p>
              </div>
              
              <div className="pt-8">
                <button
                  onClick={() => { onNavigate(tool.slug); window.scrollTo(0,0); }}
                  className="w-full text-center py-3 border border-navy-100 text-navy-900 font-sans font-medium text-sm rounded-lg hover:border-gold-500 hover:bg-gold-500 hover:text-navy-950 transition duration-300"
                >
                  Try {tool.name} Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
