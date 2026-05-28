import React, { useState, useEffect } from 'react';
import { WordStats } from '../types';
import { FileText, Type, AlignLeft, Hash, Percent, Clock, Mic, Trash2, Copy, Check } from 'lucide-react';

export default function WordCounter() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);
  const [stats, setStats] = useState<WordStats>({
    words: 0,
    characters: 0,
    charactersNoSpaces: 0,
    sentences: 0,
    paragraphs: 0,
    readingTime: 0,
    speakingTime: 0,
  });

  // Calculate stats in real-time
  useEffect(() => {
    if (!text.trim()) {
      setStats({
        words: 0,
        characters: 0,
        charactersNoSpaces: 0,
        sentences: 0,
        paragraphs: 0,
        readingTime: 0,
        speakingTime: 0,
      });
      return;
    }

    const trimmedText = text.trim();
    
    // Total Characters
    const characters = text.length;

    // Characters Without Spaces
    const charactersNoSpaces = text.replace(/\s/g, '').length;

    // Words
    const wordsArray = trimmedText.split(/\s+/).filter(Boolean);
    const words = wordsArray.length;

    // Sentences (looking for . ! ? followed by whitespace or string end)
    const sentencesArray = trimmedText.split(/[.!?]+(?:\s+|$)/).filter(Boolean);
    const sentences = sentencesArray.length;

    // Paragraphs (splitting by new lines while filtering out empty rows)
    const paragraphsArray = text.split(/\n+/).filter(p => p.trim().length > 0);
    const paragraphs = paragraphsArray.length;

    // Reading time: average 200 words per minute
    const readingTime = Number((words / 200).toFixed(1));

    // Speaking time: average 130 words per minute
    const speakingTime = Number((words / 130).toFixed(1));

    setStats({
      words,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs,
      readingTime,
      speakingTime,
    });
  }, [text]);

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearText = () => {
    setText('');
  };

  return (
    <div className="bg-cream-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header Block */}
        <div className="text-center space-y-3">
          <h1 className="sculpted-heading text-4xl md:text-5xl font-black text-navy-905">Real-time Word Counter</h1>
          <p className="text-gray-500 max-w-lg mx-auto text-sm sm:text-base">
            Type or paste your text to analyze detailed lengths, densities, and speed requirements dynamically.
          </p>
        </div>

        {/* AdSense Top Slot */}
        {/* Before the tool: ad-top-wordcounter */}
        <div id="ad-top-wordcounter" className="w-full min-h-[90px] bg-cream-100 border border-dashed border-cream-200 rounded-xl flex items-center justify-center text-xs text-navy-800">
          <span className="font-mono text-gray-400 font-medium">Advertisement Placeholder (Top Slot)</span>
        </div>

        {/* Dynamic Multi-column Tool layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Main Editing Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white border border-cream-200 rounded-2xl shadow-sm p-4 sm:p-6 overflow-hidden relative">
              
              {/* Header inside the card */}
              <div className="flex justify-between items-center pb-3 border-b border-cream-100 mb-4 text-xs font-mono tracking-wider text-gray-400">
                <span>INTERACTIVE SCULPTING ZONE</span>
                <div className="flex gap-2">
                  <button 
                    disabled={!text}
                    onClick={handleCopy}
                    className="p-1 px-2.5 rounded hover:bg-cream-100 hover:text-navy-950 flex items-center gap-1 transition-colors disabled:opacity-50"
                    title="Copy to Clipboard"
                  >
                    {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                  <button 
                    disabled={!text}
                    onClick={clearText}
                    className="p-1 px-2.5 rounded hover:bg-cream-100 hover:text-red-500 flex items-center gap-1 transition-colors text-red-400 disabled:opacity-50"
                  >
                    <Trash2 size={13} /> Clear
                  </button>
                </div>
              </div>

              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your essay, resume, blog draft, or social post here to start counting..."
                className="w-full min-h-[320px] focus:outline-none focus:ring-0 text-navy-950 text-base leading-relaxed resize-y placeholder-gray-300 font-normal bg-transparent"
                id="word-counter-textarea"
              />
            </div>
          </div>

          {/* Metric Dashboard Sidebar */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-navy-900 font-bold font-mono">Live Metrics Dashboard</h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              
              {/* Stats metric nodes */}
              {[
                { label: 'Words', value: stats.words, icon: <FileText className="text-gold-500" /> },
                { label: 'Characters', value: stats.characters, icon: <Type className="text-gold-500" /> },
                { label: 'Characters (No Spaces)', value: stats.charactersNoSpaces, icon: <Percent className="text-gold-500" /> },
                { label: 'Sentences', value: stats.sentences, icon: <AlignLeft className="text-gold-500" /> },
                { label: 'Paragraphs', value: stats.paragraphs, icon: <Hash className="text-gold-500" /> },
                { label: 'Reading Time (Min)', value: `${stats.readingTime}m`, icon: <Clock className="text-gold-500" /> },
                { label: 'Speaking Time (Min)', value: `${stats.speakingTime}m`, icon: <Mic className="text-gold-500" /> },
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className="bg-white border border-cream-200 rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow"
                >
                  <div className="p-2 bg-cream-50 rounded-lg">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-mono uppercase tracking-wider">{item.label}</div>
                    <div className="text-2xl font-bold font-mono text-navy-950 mt-0.5">{item.value}</div>
                  </div>
                </div>
              ))}
              
            </div>
          </div>

        </div>

        {/* AdSense Bottom Slot */}
        {/* After the tool output: ad-bottom-wordcounter */}
        <div id="ad-bottom-wordcounter" className="w-full min-h-[90px] bg-cream-100 border border-dashed border-cream-200 rounded-xl flex items-center justify-center text-xs text-navy-800">
          <span className="font-mono text-gray-400 font-medium">Advertisement Placeholder (Bottom Slot)</span>
        </div>

        {/* Divider */}
        <hr className="border-cream-200" />

        {/* 300+ Words SEO Section */}
        <section className="bg-white rounded-2xl border border-cream-200 p-8 space-y-10 prose-custom max-w-4xl mx-auto shadow-sm">
          
          <div>
            <h2>What is a Word Counter?</h2>
            <p>
              A word counter is an invaluable editorial tool used to verify the precise length of a written draft. By assessing metrics like sentences, word splits, and character densities, writing platforms establish limits to maintain readability and structural bounds. In academic essays, book publishing, journalism, and search engine optimization, monitoring word targets is a fundamental standard of content performance.
            </p>
          </div>

          <div>
            <h2>How to Use This Free Word Counter</h2>
            <p>Our free Lexicon Web Word Counter performs live calculations as you type. Get immediate metrics with these three simple steps:</p>
            <ol>
              <li><strong>Input Text:</strong> Copy your manuscript from your text processor or type live within the sculpting space above.</li>
              <li><strong>Verify Live Output:</strong> Watch your stats calculate instantly. The sidebar updates values for characters, spaces, and paragraphs on every single stroke with zero manual clicks.</li>
              <li><strong>Measure Timing Estimates:</strong> Analyze the timing values. Our tool automatically divides content volume against standardized speed coefficients to output speaking and reading frequencies precisely.</li>
            </ol>
          </div>

          <div>
            <h2>Why Word Count Matters for Writers and Students</h2>
            <p>
              For students and academic researchers, meeting specified draft lengths is critical for scoring assessments. Essays, thesis scripts, and scientific reviews must balance length parameters to prove research depth. For search engine optimizers and bloggers, ideal content counts verify that subjects are explained comprehensively, matching Google ranking behaviors. Our tools allow you to sculpt your sentences to meet target parameters with zero friction.
            </p>
          </div>

          <div>
            <h2>Frequently Asked Questions</h2>
            <div className="space-y-6 pt-4 divide-y divide-cream-100">
              
              <div className="pt-0">
                <h3 className="font-bold text-navy-950 text-base">How do I count words in an essay?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Simply copy and paste your entire draft inside the Lexicon Word Counter edit area. It instantly filters out whitespace to provide you with the exact word and paragraph criteria requested by your university syllabus.
                </p>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-navy-950 text-base">Does this count spaces as characters?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Yes. Our metrics panel showcases both total characters (which counts spaces) and a separate line for characters exclude spaces. This lets you satisfy strict form limits that vary across platforms.
                </p>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-navy-950 text-base">Is this word counter free?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Lexicon is 100% free for all creators, students, and professionals. There are no registration forms, daily limitations, or premium locks whatsoever.
                </p>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-navy-950 text-base">What is a good word count for a blog post?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Typically, long-form content ranging between 1,200 and 2,000 words rank higher on Google search results. This range provides enough depth to satisfy search intent while boosting indexing signals.
                </p>
              </div>

            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
