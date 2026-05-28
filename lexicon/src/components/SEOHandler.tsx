import { useEffect } from 'react';
import { PageType, BlogPost } from '../types';

interface SEOHandlerProps {
  page: PageType;
  blogPost?: BlogPost | null;
}

export default function SEOHandler({ page, blogPost }: SEOHandlerProps) {
  useEffect(() => {
    let title = 'Lexicon - Free AI Writing Tools Online';
    let description = 'Free AI powered text tools for writers and students. Word counter, grammar fixer, paraphraser, tone changer and summarizer. No signup required.';
    let slugPath = '';
    let isTool = false;
    let schemaType: 'WebSite' | 'WebApplication' | 'Blog' | 'BlogPosting' | 'WebPage' | 'ContactPage' = 'WebPage';

    // Base URL specified in prompt sitemap/robots requirements
    const baseUrl = 'https://ayedutools.online';

    switch (page) {
      case 'home':
        title = 'Lexicon - Free AI Writing Tools Online | Word Counter Grammar Fixer and More';
        description = 'Free AI powered text tools for writers and students. Word counter, grammar fixer, paraphraser, tone changer and summarizer. No signup required.';
        schemaType = 'WebSite';
        break;
      case 'word-counter':
        title = 'Free Word Counter Online - Count Words Characters and Sentences Instantly';
        description = 'Count words, characters, sentences and paragraphs instantly with our free online word counter. See reading time and speaking time. No signup needed.';
        slugPath = '/word-counter';
        isTool = true;
        schemaType = 'WebApplication';
        break;
      case 'grammar-fixer':
        title = 'Free Grammar Fixer Online - Fix Grammar Spelling and Punctuation with AI';
        description = 'Fix grammar spelling and punctuation errors instantly with AI. Free online grammar fixer for students bloggers and professionals. No signup required.';
        slugPath = '/grammar-fixer';
        isTool = true;
        schemaType = 'WebApplication';
        break;
      case 'paraphraser':
        title = 'Free AI Paraphraser Online - Rewrite and Paraphrase Text Instantly';
        description = 'Paraphrase any text instantly with AI. Choose from Standard Fluency Creative or Formal modes. Free online paraphrasing tool. No signup needed.';
        slugPath = '/paraphraser';
        isTool = true;
        schemaType = 'WebApplication';
        break;
      case 'tone-changer':
        title = 'Free Tone Changer Online - Change Writing Tone with AI Instantly';
        description = 'Change the tone of any text to professional casual friendly or confident with AI. Free online tone changer tool. No signup required.';
        slugPath = '/tone-changer';
        isTool = true;
        schemaType = 'WebApplication';
        break;
      case 'summarizer':
        title = 'Free AI Text Summarizer Online - Summarize Any Text Instantly';
        description = 'Summarize long articles essays and text instantly with AI. Choose short medium or detailed summaries. Free online summarizer. No signup required.';
        slugPath = '/summarizer';
        isTool = true;
        schemaType = 'WebApplication';
        break;
      case 'blog':
        if (blogPost) {
          title = blogPost.seoTitle;
          description = blogPost.seoDescription;
          slugPath = `/blog/${blogPost.slug}`;
          schemaType = 'BlogPosting';
        } else {
          title = 'Lexicon Blog - Tips, Guides, and Insights for Better Writing';
          description = 'Discover professional tips and guides to improve your writing. Learn how to count words, fix grammar, paraphrase, and craft the perfect professional tone.';
          slugPath = '/blog';
          schemaType = 'Blog';
        }
        break;
      case 'about':
        title = 'About Lexicon - Free AI Writing Tools for Everyone';
        description = 'Learn about Lexicon a free collection of AI writing tools including word counter grammar fixer paraphraser tone changer and summarizer.';
        slugPath = '/about';
        schemaType = 'WebPage';
        break;
      case 'contact':
        title = 'Contact Lexicon - Get in Touch With Us';
        description = 'Contact the Lexicon team with questions suggestions or feedback about our free AI writing tools.';
        slugPath = '/contact';
        schemaType = 'ContactPage';
        break;
      case 'privacy-policy':
        title = 'Privacy Policy - Lexicon AI Writing Tools';
        description = 'Read the Lexicon privacy policy to understand how we collect use and protect your information.';
        slugPath = '/privacy-policy';
        schemaType = 'WebPage';
        break;
    }

    const fullUrl = `${baseUrl}${slugPath}`;

    // 1. Title
    document.title = title;

    // 2. Meta tags
    updateMetaTag('description', description);
    
    // Robots
    updateMetaTag('robots', 'index, follow');

    // Open Graph
    updateMetaTag('og:title', title, 'property');
    updateMetaTag('og:description', description, 'property');
    updateMetaTag('og:type', schemaType === 'BlogPosting' ? 'article' : 'website', 'property');
    updateMetaTag('og:url', fullUrl, 'property');
    updateMetaTag('og:site_name', 'Lexicon', 'property');

    // Twitter
    updateMetaTag('twitter:card', 'summary');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);

    // 3. Canonical Link
    updateCanonicalLink(fullUrl);

    // 4. Schema Markup JSON-LD
    updateSchemaMarkup(schemaType, title, description, fullUrl, isTool, blogPost);

  }, [page, blogPost]);

  const updateMetaTag = (attributeValue: string, contentValue: string, attributeName = 'name') => {
    let elem = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
    if (!elem) {
      elem = document.createElement('meta');
      elem.setAttribute(attributeName, attributeValue);
      document.head.appendChild(elem);
    }
    elem.setAttribute('content', contentValue);
  };

  const updateCanonicalLink = (url: string) => {
    let link: HTMLLinkElement | null = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  };

  const updateSchemaMarkup = (
    type: string,
    title: string,
    desc: string,
    url: string,
    isTool: boolean,
    post?: BlogPost | null
  ) => {
    // Remove existing JSON-LD scripts
    const existingScripts = document.querySelectorAll('script[type="application/ld+json"]');
    existingScripts.forEach((script) => script.remove());

    const script = document.createElement('script');
    script.type = 'application/ld+json';

    let schemaObject: any = {};

    if (type === 'WebSite') {
      schemaObject = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'name': 'Lexicon',
        'url': 'https://ayedutools.online',
        'description': desc,
        'potentialAction': {
          '@type': 'SearchAction',
          'target': 'https://ayedutools.online/?q={search_term_string}',
          'query-input': 'required name=search_term_string'
        }
      };
    } else if (isTool) {
      schemaObject = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        'name': title,
        'applicationCategory': 'WritingApplication',
        'operatingSystem': 'All',
        'url': url,
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD'
        },
        'description': desc
      };
    } else if (type === 'BlogPosting' && post) {
      schemaObject = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': post.title,
        'description': post.description,
        'datePublished': '2026-05-20T00:00:00Z', // approximation of publish date
        'dateModified': '2026-05-28T00:00:00Z',
        'mainEntityOfPage': {
          '@type': 'WebPage',
          '@id': url
        },
        'author': {
          '@type': 'Organization',
          'name': 'Lexicon Editorial'
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'Lexicon',
          'logo': {
            '@type': 'ImageObject',
            'url': 'https://ayedutools.online/logo.png'
          }
        }
      };
    } else {
      schemaObject = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'name': title,
        'description': desc,
        'url': url
      };
    }

    script.text = JSON.stringify(schemaObject);
    document.body.appendChild(script);
  };

  return null; // Side effect only
}
