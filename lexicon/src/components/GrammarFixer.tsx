import React, { useState } from 'react';
import { Sparkles, Copy, Check, RefreshCw, AlertTriangle, ArrowRight } from 'lucide-react';

export default function GrammarFixer() {
  const [inputText, setInputText] = useState('');
  const [fixedText, setFixedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFixGrammar = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setError(null);
    setFixedText('');

    const promptText = `Fix all grammar, spelling and punctuation errors in the following text. Return only the corrected text with no explanation:\n\n${inputText}`;

    try {
      const response = await fetch(
        "/api/gemini/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            prompt: promptText,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`API returned state ${response.status}`);
      }

      const data = await response.json();
      
      // Extract exactly using path: data.candidates[0].content.parts[0].text
      if (
        data &&
        data.candidates &&
        data.candidates[0] &&
        data.candidates[0].content &&
        data.candidates[0].content.parts &&
        data.candidates[0].content.parts[0]
      ) {
        const resultText = data.candidates[0].content.parts[0].text;
        setFixedText(resultText.trim());
      } else {
        throw new Error("Unexpected answer structure returned by API.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Unable to process grammar corrections at this time. Please verify your API key configuration or try again shortly.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!fixedText) return;
    navigator.clipboard.writeText(fixedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-cream-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header Block */}
        <div className="text-center space-y-3">
          <h1 className="sculpted-heading text-4xl md:text-5xl font-black text-navy-950">AI Grammar Fixer</h1>
          <p className="text-gray-500 max-w-lg mx-auto text-sm sm:text-base">
            Polishing grammar, spelling, and sentence syntax with context-aware semantic artificial intelligence.
          </p>
        </div>

        {/* AdSense Top Slot */}
        {/* Before the tool: ad-top-grammarfixer */}
        <div id="ad-top-grammarfixer" className="w-full min-h-[90px] bg-cream-100 border border-dashed border-cream-200 rounded-xl flex items-center justify-center text-xs text-navy-800">
          <span class="font-mono text-gray-400 font-medium">Advertisement Placeholder (Top Slot)</span>
        </div>

        {/* Tool Section: Two Column Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left: Input */}
          <div className="bg-white border border-cream-200 rounded-2xl shadow-sm p-6 space-y-4 flex flex-col justify-between">
            <div>
              <label htmlFor="grammar-input" className="block text-xs uppercase font-mono tracking-widest text-navy-900 font-bold mb-4">Input Text</label>
              <textarea
                id="grammar-input"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type or paste your text here to repair grammar slips..."
                className="w-full min-h-[280px] focus:outline-none focus:ring-0 text-navy-950 text-base leading-relaxed resize-y placeholder-gray-300 font-normal bg-transparent"
              />
            </div>
            
            <div className="pt-4 border-t border-cream-100 flex justify-end">
              <button
                onClick={handleFixGrammar}
                disabled={loading || !inputText.trim()}
                className="px-6 py-3 bg-navy-900 hover:bg-gold-500 hover:text-navy-950 text-white font-semibold rounded-xl text-sm transition-all duration-300 shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" /> Fixing...
                  </>
                ) : (
                  <>
                    Fix Grammar <ArrowRight size={14} />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Output */}
          <div className="bg-white border border-cream-200 rounded-2xl shadow-sm p-6 space-y-4 flex flex-col justify-between relative min-h-[380px]">
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="block text-xs uppercase font-mono tracking-widest text-navy-900 font-bold">Fixed Text</label>
                {fixedText && (
                  <button
                    onClick={handleCopy}
                    className="p-1 px-2.5 rounded hover:bg-cream-100 text-xs text-navy-950 flex items-center gap-1.5 transition-colors font-mono"
                  >
                    {copied ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                )}
              </div>
              
              {loading && (
                <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-10 flex flex-col items-center justify-center space-y-4">
                  <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-navy-900"></div>
                  <span className="text-xs text-navy-900 font-mono tracking-wider font-semibold animate-pulse">SCULPTING GRAMMAR...</span>
                </div>
              )}

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {!loading && !fixedText && !error && (
                <div className="h-[280px] flex items-center justify-center text-gray-300 text-sm italic font-sans">
                  The corrected output will be displayed here...
                </div>
              )}

              {fixedText && (
                <div className="text-navy-950 text-base leading-relaxed h-[280px] overflow-y-auto whitespace-pre-wrap font-sans">
                  {fixedText}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* AdSense Bottom Slot */}
        {/* After the tool output: ad-bottom-grammarfixer */}
        <div id="ad-bottom-grammarfixer" className="w-full min-h-[90px] bg-cream-100 border border-dashed border-cream-200 rounded-xl flex items-center justify-center text-xs text-navy-800">
          <span className="font-mono text-gray-400 font-medium">Advertisement Placeholder (Bottom Slot)</span>
        </div>

        {/* Divider */}
        <hr className="border-cream-200" />

        {/* 300+ Words SEO Section */}
        <section className="bg-white rounded-2xl border border-cream-200 p-8 space-y-10 prose-custom max-w-4xl mx-auto shadow-sm">
          
          <div>
            <h2>What is an AI Grammar Fixer?</h2>
            <p>
              An AI grammar fixer is a sophisticated linguistic tool designed to identify and repair structural mistakes, typo errors, and syntax anomalies. Unlike traditional grammar checkers that rely on static database lists, modern large language models analyze sentence flow contextually. This allows the tool to make edits that maintain the writer's intended meaning while ensuring tone consistency.
            </p>
          </div>

          <div>
            <h2>Common Grammar Mistakes This Tool Fixes</h2>
            <p>Our Lexicon artificial intelligence checker identifies and corrects a wide variety of writing slips, including:</p>
            <ul>
              <li><strong>Clause Connections & Splices:</strong> Avoid joining two standalone lines with only commas; our tool inserts semicolons or proper coordinators seamlessly.</li>
              <li><strong>Subject-Verb Alignments:</strong> Ensures verbs match singular or plural descriptors, correcting separations caused by intervening words.</li>
              <li><strong>Dangling Modifiers:</strong> Realigns sentences so descriptions point clearly to their subjects, eliminating confusing layouts.</li>
              <li><strong>Spellings & Homophones:</strong> Recognizes errors in homophones like "affect" or "effect," "its" or "it's," and fixes words in context.</li>
            </ul>
          </div>

          <div>
            <h2>How to Use the Grammar Fixer</h2>
            <p>Achieve flawless emails, student essays, or blog documents in three easy steps:</p>
            <ol>
              <li><strong>Enter Content:</strong> Place your draft inside the left input column.</li>
              <li><strong>Run AI Correction:</strong> Click the "Fix Grammar" button to send the text to our safe language processing engines.</li>
              <li><strong>Collect Polished Copy:</strong> Review the result in the right column, check modifications, and click "Copy" to export the text instantly.</li>
            </ol>
          </div>

          <div>
            <h2>Frequently Asked Questions</h2>
            <div className="space-y-6 pt-4 divide-y divide-cream-100">
              
              <div className="pt-0">
                <h3 className="font-bold text-navy-950 text-base">Is this grammar checker free?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Yes, Lexicon AI Grammar Fixer is 100% free with absolute unlimited checks, no premium upgrades, or signups.
                </p>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-navy-950 text-base">How accurate is AI grammar fixing?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Extremely accurate. Because our tool leverages context-rich Gemini models, it performs far better than traditional rigid checkers, understanding nuances and formatting text smoothly.
                </p>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-navy-950 text-base">Can I use this for essays and emails?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Absolutely. It is an excellent fit for polish-critical settings, including academic reports, student essays, job applications, resumes, and formal workplace communications.
                </p>
              </div>

            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
