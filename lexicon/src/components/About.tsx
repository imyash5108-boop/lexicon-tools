import React from 'react';
import { PageType } from '../types';
import { Feather, Shield, Zap, Monitor, Sparkles, FileText, CheckCircle2 } from 'lucide-react';

interface AboutProps {
  onNavigate: (page: PageType, blogSlug?: string | null) => void;
}

export default function About({ onNavigate }: AboutProps) {
  
  const benefitCards = [
    {
      title: '100% Free Forever',
      desc: 'Our entire toolkit is completely free. No subscription models, surprise paywalls, or features locked behind credits.',
      icon: <Shield className="h-6 w-6 text-gold-500" />
    },
    {
      title: 'No Sign-up Required',
      desc: 'Privacy-focused writing. Simply open the page and write instantly. No emails tracking your manuscripts, credentials, or sessions.',
      icon: <CheckCircle2 className="h-6 w-6 text-gold-500" />
    },
    {
      title: 'Powered by Gemini AI',
      desc: 'Leverages advanced linguistic large language models to provide human-like paragraph structure, grammar corrections, and style tones.',
      icon: <Zap className="h-6 w-6 text-gold-500" />
    },
    {
      title: 'Works on All Devices',
      desc: 'Beautiful responsive layout engineered to perform flawlessly on any device: smartphones, tablets, laptops, and desktop browsers.',
      icon: <Monitor className="h-6 w-6 text-gold-500" />
    }
  ];

  return (
    <div className="bg-cream-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Header Block */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 p-1.5 px-3 rounded-full bg-cream-100 border border-cream-200 text-gold-600 text-xs font-mono font-bold uppercase tracking-wider">
            <Feather size={14} className="text-gold-500" /> Master of Pen and Prompt
          </div>
          <h1 className="sculpted-heading text-4xl sm:text-5xl font-black text-navy-950 tracking-tight">About Lexicon</h1>
          <div className="w-16 h-1 bg-gold-500 mx-auto rounded"></div>
        </div>

        {/* Introduction Paragraph Content (4 paragraph block requested) */}
        <section className="bg-white rounded-2xl border border-cream-200 p-8 sm:p-10 space-y-6 prose-custom shadow-sm">
          <p>
            Lexicon represents a premium collection of AI-powered writing utilities, created specifically to empower student writers, bloggers, and business professionals with the tools to sculpt their communication. Writing in an era of digital noise is a demanding craft, requiring precision, correct syntax, and the proper emotional tone to resonate with readers. Lexicon serves as an intuitive digital canvas, removing technical barriers so creators can focus on crafting their concepts.
          </p>
          <p>
            Unlike traditional rule-based spell check utilities that often generate awkward sentences, Lexicon understands the nuances of human expression. By utilizing advanced contextual language intelligence, our Grammar Fixer, Paraphraser, Tone Changer, and Summarizer analyze your drafts block by block, ensuring corrections feel smooth and accurate. Each tool is built to respect your unique writing style while helping you achieve professional clarity.
          </p>
          <p>
            Our project is grounded in the belief that everyone should have access to professional-grade editing software without facing predatory pricing or restrictive trial thresholds. Lexicon operates with a firm commitment to privacy and simplicity: we do not log, retain, or store any text entered into our editors, and we never compel visitors to register accounts. The web interface remains clean, responsive, and completely ready to count, paraphrase, or simplify whenever inspiration strikes.
          </p>
          <p>
            Today, Lexicon assists thousands of users globally as they polish cover letters, prepare academic essays, refine blog copy, and shape business messages. By uniting immediate word calculations with generative language utilities, we offer an all-in-one suite that is accessible anywhere with an active internet connection. We are continuously refining our linguistic parameters to keep Lexicon at the absolute forefront of creative typing assistants.
          </p>
        </section>

        {/* Mission Section */}
        <section className="space-y-4 text-center">
          <h2 className="sculpted-heading text-3xl font-black text-navy-900">Our Mission</h2>
          <div className="w-10 h-1 bg-gold-500 mx-auto rounded mb-3"></div>
          <p className="text-gray-650 max-w-xl mx-auto leading-relaxed text-base sm:text-lg italic font-serif">
            "To democratize professional digital writing and editing tools, making advanced linguistic AI completely available to every writer on Earth for free."
          </p>
        </section>

        {/* Why Lexicon Benefit Cards grid */}
        <section className="space-y-6">
          <h2 className="sculpted-heading text-2xl sm:text-3xl font-bold tracking-tight text-navy-905 text-center">Why Authors Rely on Lexicon</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {benefitCards.map((card, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-cream-200 p-6 rounded-2xl flex items-start gap-4 hover:shadow-md transition duration-300"
              >
                <div className="p-3 bg-cream-50 rounded-xl shrink-0">
                  {card.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="sculpted-heading font-black text-lg text-navy-950">{card.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-sans">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Our Tools Section - Brief description of what each of the 5 tools does */}
        <section className="bg-white border border-cream-200 p-8 sm:p-10 rounded-2xl shadow-sm space-y-6">
          <h2 className="sculpted-heading text-2xl sm:text-3xl font-bold tracking-tight text-navy-950">Overview of Our Tools</h2>
          <div className="w-12 h-1 bg-gold-500 rounded"></div>
          
          <div className="divide-y divide-cream-100 space-y-6 pt-4">
            {[
              { label: 'Word Counter', desc: 'Outputs real-time counts, densities, paragraph tallies, and speaking times. Essential for academic constraints.', path: 'word-counter' as PageType },
              { label: 'Grammar Fixer', desc: 'Repairs typos, syntax slips, spelling errors, and awkward formatting immediately under contextual guidance.', path: 'grammar-fixer' as PageType },
              { label: 'Paraphraser', desc: 'Rephrases complex lines across Standard, Fluency, Creative, Formal, or Simplified layout styles.', path: 'paraphraser' as PageType },
              { label: 'Tone Changer', desc: 'Shapes letters and notes into professional, professional, friendly, empathetic, or persuasive drafts.', path: 'tone-changer' as PageType },
              { label: 'Summarizer', desc: 'Condenses books chapter logs, articles, or transcripts into bulleted or paragraph summaries immediately.', path: 'summarizer' as PageType },
            ].map((tool, idx) => (
              <div key={idx} className={`pt-6 ${idx === 0 ? 'pt-0' : ''} flex flex-col sm:flex-row sm:items-center justify-between gap-4 group`}>
                <div className="space-y-1.5">
                  <h4 className="sculpted-heading font-black text-lg text-navy-950 group-hover:text-gold-600 transition-colors">{tool.label}</h4>
                  <p className="text-sm text-gray-500 font-sans max-w-lg leading-relaxed">{tool.desc}</p>
                </div>
                <div>
                  <button
                    onClick={() => { onNavigate(tool.path, null); window.scrollTo(0,0); }}
                    className="px-4 py-2 border border-cream-200 hover:border-gold-500 bg-cream-50 hover:bg-gold-500 text-navy-950 font-sans font-semibold text-xs rounded-lg transition duration-300"
                  >
                    Open {tool.label}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
