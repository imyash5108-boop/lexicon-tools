import React from 'react';
import { PageType } from '../types';
import { Feather, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageType, blogSlug?: string | null) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 border-t border-navy-900 text-gray-400 font-sans mt-auto">
      
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <div 
              onClick={() => onNavigate('home', null)}
              className="flex items-center gap-2.5 cursor-pointer text-white hover:text-gold-500 transition duration-200"
            >
              <div className="p-2 bg-gold-500 text-navy-950 rounded-lg">
                <Feather className="h-5 w-5" size={18} />
              </div>
              <span className="sculpted-heading font-bold text-2xl tracking-tight">Lexicon</span>
            </div>
            <p className="font-serif italic text-gold-500 text-sm">Every word, sculpted</p>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Free AI writing tools for everyone. Count words, fix grammar, paraphrase, adjust tone, and summarize your text instantly with premium intelligence.
            </p>
          </div>

          {/* Column 2: Our Tools Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg tracking-wider font-serif">Our Tools</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Word Counter', page: 'word-counter' as PageType },
                { label: 'Grammar Fixer', page: 'grammar-fixer' as PageType },
                { label: 'Paraphraser', page: 'paraphraser' as PageType },
                { label: 'Tone Changer', page: 'tone-changer' as PageType },
                { label: 'Summarizer', page: 'summarizer' as PageType }
              ].map((tool) => (
                <li key={tool.page}>
                  <button
                    onClick={() => { onNavigate(tool.page, null); window.scrollTo(0, 0); }}
                    className="hover:text-gold-500 transition-colors text-left focus:outline-none"
                  >
                    {tool.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Information Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg tracking-wider font-serif">Information</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'About Lexicon', page: 'about' as PageType },
                { label: 'Tips & Blog', page: 'blog' as PageType },
                { label: 'Contact Us', page: 'contact' as PageType },
                { label: 'Privacy Policy', page: 'privacy-policy' as PageType }
              ].map((info) => (
                <li key={info.page}>
                  <button
                    onClick={() => { onNavigate(info.page, null); window.scrollTo(0, 0); }}
                    className="hover:text-gold-500 transition-colors text-left focus:outline-none"
                  >
                    {info.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Decorative Bottom Line and Copyright Section */}
      <div className="border-t border-navy-900 bg-navy-950/80">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-gray-400 font-mono">
            &copy; 2026 Lexicon. All rights reserved. Crafted for clarity.
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={() => { onNavigate('privacy-policy', null); window.scrollTo(0, 0); }}
              className="text-xs hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            
            <button
              onClick={scrollToTop}
              className="p-2.5 bg-navy-900 hover:bg-gold-500 hover:text-navy-950 text-gold-500 rounded-full transition-all duration-300 shadow-lg group focus:outline-none"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4 transform group-hover:-translate-y-0.5 transition" />
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
}
