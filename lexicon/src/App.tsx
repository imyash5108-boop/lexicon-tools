import React, { useState, useEffect } from 'react';
import { PageType, BlogPost } from './types';
import { BLOG_POSTS } from './data/blogPosts';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SEOHandler from './components/SEOHandler';
import Homepage from './components/Homepage';
import WordCounter from './components/WordCounter';
import GrammarFixer from './components/GrammarFixer';
import Paraphraser from './components/Paraphraser';
import ToneChanger from './components/ToneChanger';
import Summarizer from './components/Summarizer';
import Blog from './components/Blog';
import About from './components/About';
import Contact from './components/Contact';
import PrivacyPolicy from './components/PrivacyPolicy';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [blogSlug, setBlogSlug] = useState<string | null>(null);

  // Parse path client-side to find the current active page criteria
  const getRouteFromUrl = (): { page: PageType; slug: string | null } => {
    const path = window.location.pathname;
    if (path === '/') return { page: 'home', slug: null };
    if (path === '/word-counter') return { page: 'word-counter', slug: null };
    if (path === '/grammar-fixer') return { page: 'grammar-fixer', slug: null };
    if (path === '/paraphraser') return { page: 'paraphraser', slug: null };
    if (path === '/tone-changer') return { page: 'tone-changer', slug: null };
    if (path === '/summarizer') return { page: 'summarizer', slug: null };
    if (path === '/blog') return { page: 'blog', slug: null };
    if (path.startsWith('/blog/')) {
      const slug = path.replace('/blog/', '');
      return { page: 'blog', slug };
    }
    if (path === '/about') return { page: 'about', slug: null };
    if (path === '/contact') return { page: 'contact', slug: null };
    if (path === '/privacy-policy') return { page: 'privacy-policy', slug: null };
    
    // Default fallback to home
    return { page: 'home', slug: null };
  };

  // Synchronize dynamic state with URL changes (back / forward buttons supported)
  useEffect(() => {
    const route = getRouteFromUrl();
    setCurrentPage(route.page);
    setBlogSlug(route.slug);

    const handlePopState = () => {
      const activeRoute = getRouteFromUrl();
      setCurrentPage(activeRoute.page);
      setBlogSlug(activeRoute.slug);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleNavigate = (page: PageType, slug: string | null = null) => {
    let url = '/';
    if (page !== 'home') {
      url = `/${page}`;
      if (page === 'blog' && slug) {
        url = `/blog/${slug}`;
      }
    }
    
    window.history.pushState({}, '', url);
    setCurrentPage(page);
    setBlogSlug(slug);
  };

  const activeBlogPost = blogSlug 
    ? BLOG_POSTS.find((p) => p.slug === blogSlug) || null 
    : null;

  return (
    <div className="flex flex-col min-h-screen bg-cream-50 text-navy-950">
      
      {/* Dynamic SEO Meta Handlers */}
      <SEOHandler page={currentPage} blogPost={activeBlogPost} />

      {/* Sticky header */}
      <Navbar 
        currentPage={currentPage} 
        currentBlogSlug={blogSlug} 
        onNavigate={handleNavigate} 
      />

      {/* Main viewport based on active state parameters */}
      <main className="flex-grow">
        {currentPage === 'home' && <Homepage onNavigate={handleNavigate} />}
        {currentPage === 'word-counter' && <WordCounter />}
        {currentPage === 'grammar-fixer' && <GrammarFixer />}
        {currentPage === 'paraphraser' && <Paraphraser />}
        {currentPage === 'tone-changer' && <ToneChanger />}
        {currentPage === 'summarizer' && <Summarizer />}
        {currentPage === 'blog' && (
          <Blog currentBlogSlug={blogSlug} onNavigate={handleNavigate} />
        )}
        {currentPage === 'about' && <About onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <Contact />}
        {currentPage === 'privacy-policy' && <PrivacyPolicy />}
      </main>

      {/* Unified professional footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
