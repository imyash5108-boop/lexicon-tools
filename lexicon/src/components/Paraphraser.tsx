import React, { useState } from 'react';
import { RefreshCw, Copy, Check, ArrowRight, AlertTriangle } from 'lucide-react';

type ModeType = 'Standard' | 'Fluency' | 'Creative' | 'Formal' | 'Simplified';

export default function Paraphraser() {
  const [inputText, setInputText] = useState('');
  const [paraphrasedText, setParaphrasedText] = useState('');
  const [mode, setMode] = useState<ModeType>('Standard');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleParaphrase = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setError(null);
    setParaphrasedText('');

    const promptText = `Paraphrase the following text in ${mode} style. Return only the paraphrased text with no explanation:\n\n${inputText}`;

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
        setParaphrasedText(resultText.trim());
      } else {
        throw new Error("Unexpected answer structure returned by API.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Unable to paraphrase at this moment. Please double-check your API key or network conditions and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!paraphrasedText) return;
    navigator.clipboard.writeText(paraphrasedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-cream-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header Block */}
        <div className="text-center space-y-3">
          <h1 className="sculpted-heading text-4xl md:text-5xl font-black text-navy-950">AI Paraphrasing Tool</h1>
          <p className="text-gray-500 max-w-lg mx-auto text-sm sm:text-base">
            Rewrite any paragraph elegantly. Explore diverse styles and sentence layouts while preserving accuracy.
          </p>
        </div>

        {/* AdSense Top Slot */}
        {/* Before the tool: ad-top-paraphraser */}
        <div id="ad-top-paraphraser" className="w-full min-h-[90px] bg-cream-100 border border-dashed border-cream-200 rounded-xl flex items-center justify-center text-xs text-navy-800">
          <span className="font-mono text-gray-400 font-medium">Advertisement Placeholder (Top Slot)</span>
        </div>

        {/* Tool: Double Column Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left: Input Text Column */}
          <div className="bg-white border border-cream-200 rounded-2xl shadow-sm p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cream-100 pb-3">
                <label className="block text-xs uppercase font-mono tracking-widest text-navy-900 font-bold mb-1">Input Text</label>
                
                {/* Mode Dropdown Selector */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-mono">STYLE:</span>
                  <select
                    value={mode}
                    onChange={(e) => setMode(e.target.value as ModeType)}
                    className="p-1 px-2.5 rounded border border-cream-200 bg-cream-50 text-xs font-semibold text-navy-900 focus:outline-none focus:ring-1 focus:ring-gold-500 font-mono cursor-pointer"
                  >
                    <option value="Standard">Standard</option>
                    <option value="Fluency">Fluency</option>
                    <option value="Creative">Creative</option>
                    <option value="Formal">Formal</option>
                    <option value="Simplified">Simplified</option>
                  </select>
                </div>
              </div>

              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type or paste your text here to paraphrase..."
                className="w-full min-h-[280px] focus:outline-none focus:ring-0 text-navy-950 text-base leading-relaxed resize-y placeholder-gray-300 font-normal bg-transparent"
              />
            </div>
            
            <div className="pt-4 border-t border-cream-100 flex justify-end">
              <button
                onClick={handleParaphrase}
                disabled={loading || !inputText.trim()}
                className="px-6 py-3 bg-navy-900 hover:bg-gold-500 hover:text-navy-950 text-white font-semibold rounded-xl text-sm transition-all duration-300 shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" /> Rewriting...
                  </>
                ) : (
                  <>
                    Paraphrase <ArrowRight size={14} />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Output */}
          <div className="bg-white border border-cream-200 rounded-2xl shadow-sm p-6 space-y-4 flex flex-col justify-between relative min-h-[380px]">
            <div>
              <div className="flex justify-between items-center mb-4 border-b border-cream-100 pb-3">
                <label className="block text-xs uppercase font-mono tracking-widest text-navy-900 font-bold">Paraphrased Text</label>
                {paraphrasedText && (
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
                  <span className="text-xs text-navy-900 font-mono tracking-wider font-semibold animate-pulse">RECONSTRUCTING CODES...</span>
                </div>
              )}

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {!loading && !paraphrasedText && !error && (
                <div className="h-[280px] flex items-center justify-center text-gray-300 text-sm italic font-sans">
                  The paraphrased output will be displayed here...
                </div>
              )}

              {paraphrasedText && (
                <div className="text-navy-950 text-base leading-relaxed h-[280px] overflow-y-auto whitespace-pre-wrap font-sans">
                  {paraphrasedText}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* AdSense Bottom Slot */}
        {/* After the tool output: ad-bottom-paraphraser */}
        <div id="ad-bottom-paraphraser" className="w-full min-h-[90px] bg-cream-100 border border-dashed border-cream-200 rounded-xl flex items-center justify-center text-xs text-navy-800">
          <span className="font-mono text-gray-400 font-medium">Advertisement Placeholder (Bottom Slot)</span>
        </div>

        {/* Divider */}
        <hr className="border-cream-200" />

        {/* 300+ Words SEO Section */}
        <section className="bg-white rounded-2xl border border-cream-200 p-8 space-y-10 prose-custom max-w-4xl mx-auto shadow-sm">
          
          <div>
            <h2>What is a Paraphraser?</h2>
            <p>
              A paraphraser is an AI-powered writer's companion that translates an input text into fresh phrasing, vocabulary, and syntactic patterns while fully maintaining the original idea. Rather than performing simple context-free synonym replacement, which often results in awkward sentences, modern tools use semantic context analysis to rebuild sentences organically, keeping readability high.
            </p>
          </div>

          <div>
            <h2>When Should You Use a Paraphraser?</h2>
            <p>Paraphrasing tools are helpful across many writing contexts:</p>
            <ul>
              <li><strong>Refining Awkward Sentences:</strong> Rebuild convoluted drafts into clean, flowing paragraphs using modes like <strong>Fluency</strong>.</li>
              <li><strong>Repurposing Web Copy:</strong> Adapt existing blog material or articles for social media channels in seconds with <strong>Simplified</strong> or <strong>Creative</strong> outputs.</li>
              <li><strong>Academic Research Synopses:</strong> Integrate complex journal findings into your research papers naturally, avoiding repetitive terms.</li>
            </ul>
          </div>

          <div>
            <h2>How to Paraphrase Without Plagiarizing</h2>
            <p>While AI tools are incredibly useful for finding alternative phrasing, it's important to use them responsibly to maintain academic integrity:</p>
            <ol>
              <li><strong>Understand the Topic First:</strong> Always read the source material and make sure you understand the core argument before utilizing AI tools to paraphrase.</li>
              <li><strong>Avoid Simple Word-Swapping:</strong> Make sure your final draft features a completely new sentence structure. Our tools help with this by restructuring sentence flow entirely.</li>
              <li><strong>Always Cite Your Work:</strong> Even when you paraphrase text perfectly, the original ideas still belong to the source author. Be sure to include proper citations!</li>
            </ol>
          </div>

          <div>
            <h2>Frequently Asked Questions</h2>
            <div className="space-y-6 pt-4 divide-y divide-cream-100">
              
              <div className="pt-0">
                <h3 className="font-bold text-navy-950 text-base">Is paraphrasing cheating?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  No, paraphrasing is a standard scholarly skill when used correctly to combine arguments from multiple sources. It only becomes an issue if you try to pass off someone else's ideas as your own without providing proper credit.
                </p>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-navy-950 text-base">How is this different from copying?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Copying is a direct word-for-word duplication. In contrast, paraphrasing completely rebuilds the vocabulary, phrasing, and sentence structures to fit a new tone, while preserving the underlying concept.
                </p>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-navy-950 text-base">Can I use this for academic work?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Yes, as long as you cite your sources and use the tool as a stylistic guide rather than a way to skip understanding the research. It is a highly effective way to refine your writing style and flow.
                </p>
              </div>

            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
