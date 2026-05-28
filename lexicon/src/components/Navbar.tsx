import React, { useState } from 'react';
import { PageType } from '../types';
import { Menu, X, Feather } from 'lucide-react';

interface NavbarProps {
  currentPage: PageType;
  currentBlogSlug: string | null;
  onNavigate: (page: PageType, blogSlug?: string | null) => void;
}

export default function Navbar({ currentPage, currentBlogSlug, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Word Counter', page: 'word-counter' as PageType },
    { label: 'Grammar Fixer', page: 'grammar-fixer' as PageType },
    { label: 'Paraphraser', page: 'paraphraser' as PageType },
    { label: 'Tone Changer', page: 'tone-changer' as PageType },
    { label: 'Summarizer', page: 'summarizer' as PageType },
    { label: 'Blog', page: 'blog' as PageType },
  ];

  const handleNavClick = (page: PageType) => {
    onNavigate(page, null);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-navy-950 border-b border-navy-900 shadow-xl opacity-95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo on Left */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 cursor-pointer transform hover:scale-102 transition duration-200"
          >
            <div className="p-2.5 bg-gold-500 text-navy-950 rounded-lg shadow-lg">
              <Feather className="h-5w-5" size={20} />
            </div>
            <div>
              <span className="sculpted-heading font-bold text-2xl tracking-tight text-white">Lexicon</span>
              <span className="hidden sm:inline-block text-xxs block font-serif tracking-widest text-gold-500 uppercase mt-0.5 ml-1">Every word, sculpted</span>
            </div>
          </div>

          {/* Nav Items - Desktop */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.page && !currentBlogSlug;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium tracking-wide transition duration-300 ${
                    isActive
                      ? 'bg-gold-500 text-navy-950 shadow-md font-semibold'
                      : 'text-gray-300 hover:bg-navy-900 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Contact Button / CTA on Desktop */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => handleNavClick('contact')}
              className="px-5 py-2 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-navy-950 font-medium rounded-lg text-sm tracking-wider transition duration-300 transform hover:scale-102"
            >
              Get in Touch
            </button>
          </div>

          {/* Hamburger Menu - Mobile */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-400 hover:bg-navy-900 hover:text-white focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-navy-950 border-b border-navy-900 transition-all duration-300">
          <div className="px-2 pt-2 pb-6 space-y-1.5 sm:px-3">
            {navItems.map((item) => {
              const isActive = currentPage === item.page && !currentBlogSlug;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium tracking-wide transition ${
                    isActive
                      ? 'bg-gold-500 text-navy-950 font-bold'
                      : 'text-gray-300 hover:bg-navy-900 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 px-4">
              <button
                onClick={() => handleNavClick('contact')}
                className="block w-full text-center px-4 py-3 bg-gold-500 text-navy-950 font-semibold rounded-lg text-base tracking-wider transition hover:bg-gold-600 shadow-md"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
