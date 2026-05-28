import React, { useState } from 'react';
import { SlidersHorizontal, Copy, Check, ArrowRight, RefreshCw, AlertTriangle } from 'lucide-react';

type SummaryType = 'Short one to two sentences' | 'Medium one paragraph' | 'Detailed bullet points';

export default function Summarizer() {
  const [inputText, setInputText] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [summaryType, setSummaryType] = useState<SummaryType>('Medium one paragraph');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSummarize = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setError(null);
    setSummaryText('');

    const promptText = `Summarize the following text as ${summaryType}. Return only the summary with no explanation:\n\n${inputText}`;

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
        setSummaryText(resultText.trim());
      } else {
        throw new Error("Unexpected answer structure returned by API.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Unable to generate summary at this moment. Please verify your network state or API setups and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!summaryText) return;
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-cream-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header Block */}
        <div className="text-center space-y-3">
          <h1 className="sculpted-heading text-4xl md:text-5xl font-black text-navy-950">AI Text Summarizer</h1>
          <p className="text-gray-500 max-w-lg mx-auto text-sm sm:text-base">
            Condense essays, articles, or reports into clear, helpful insights in seconds with advanced summaries.
          </p>
        </div>

        {/* AdSense Top Slot */}
        {/* Before the tool: ad-top-summarizer */}
        <div id="ad-top-summarizer" className="w-full min-h-[90px] bg-cream-100 border border-dashed border-cream-200 rounded-xl flex items-center justify-center text-xs text-navy-800">
          <span className="font-mono text-gray-400 font-medium">Advertisement Placeholder (Top Slot)</span>
        </div>

        {/* Tool Interaction Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left: Input Text Column */}
          <div className="bg-white border border-cream-200 rounded-2xl shadow-sm p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cream-100 pb-3">
                <label className="block text-xs uppercase font-mono tracking-widest text-navy-900 font-bold">Input Text</label>
                
                {/* Length Selector Dropdown */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-mono font-medium">LENGTH:</span>
                  <select
                    value={summaryType}
                    onChange={(e) => setSummaryType(e.target.value as SummaryType)}
                    className="p-1 px-2.5 rounded border border-cream-200 bg-cream-50 text-xs font-semibold text-navy-900 focus:outline-none focus:ring-1 focus:ring-gold-500 font-mono cursor-pointer"
                  >
                    <option value="Short one to two sentences">Short (1-2 Sentences)</option>
                    <option value="Medium one paragraph">Medium (1 Paragraph)</option>
                    <option value="Detailed bullet points">Detailed (Bullet Points)</option>
                  </select>
                </div>
              </div>

              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your long essays, reports, or articles here to condense..."
                className="w-full min-h-[280px] focus:outline-none focus:ring-0 text-navy-950 text-base leading-relaxed resize-y placeholder-gray-300 font-normal bg-transparent"
              />
            </div>
            
            <div className="pt-4 border-t border-cream-100 flex justify-end">
              <button
                onClick={handleSummarize}
                disabled={loading || !inputText.trim()}
                className="px-6 py-3 bg-navy-900 hover:bg-gold-500 hover:text-navy-950 text-white font-semibold rounded-xl text-sm transition-all duration-300 shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" /> Summarizing...
                  </>
                ) : (
                  <>
                    Summarize <ArrowRight size={14} />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Output */}
          <div className="bg-white border border-cream-200 rounded-2xl shadow-sm p-6 space-y-4 flex flex-col justify-between relative min-h-[380px]">
            <div>
              <div className="flex justify-between items-center mb-4 border-b border-cream-100 pb-3">
                <label className="block text-xs uppercase font-mono tracking-widest text-navy-900 font-bold">Summary Result</label>
                {summaryText && (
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
                  <span className="text-xs text-navy-900 font-mono tracking-wider font-semibold animate-pulse">CONDENSING IDEAS...</span>
                </div>
              )}

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {!loading && !summaryText && !error && (
                <div className="h-[280px] flex items-center justify-center text-gray-300 text-sm italic font-sans">
                  The summarized output will be displayed here...
                </div>
              )}

              {summaryText && (
                <div className="text-navy-950 text-base leading-relaxed h-[280px] overflow-y-auto whitespace-pre-wrap font-sans">
                  {summaryText}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* AdSense Bottom Slot */}
        {/* After the tool output: ad-bottom-summarizer */}
        <div id="ad-bottom-summarizer" className="w-full min-h-[90px] bg-cream-100 border border-dashed border-cream-200 rounded-xl flex items-center justify-center text-xs text-navy-800">
          <span className="font-mono text-gray-400 font-medium">Advertisement Placeholder (Bottom Slot)</span>
        </div>

        {/* Divider */}
        <hr className="border-cream-200" />

        {/* 300+ Words SEO Section */}
        <section className="bg-white rounded-2xl border border-cream-200 p-8 space-y-10 prose-custom max-w-4xl mx-auto shadow-sm">
          
          <div>
            <h2>What is a Text Summarizer?</h2>
            <p>
              A text summarizer is an AI-powered editing tool designed to identify the most important concepts in a long article and condense them into a shorter, highly readable format. By using semantic analysis, the tool extracts key sub-arguments and filters out background context. This allows you to absorb key ideas without having to spend hours reading through pages of text.
            </p>
          </div>

          <div>
            <h2>When to Use a Summarizer</h2>
            <p>Summarization tools are extremely useful for professionals and researchers in many fields:</p>
            <ul>
              <li><strong>Academic Research:</strong> Quickly review complex, multi-page journal essays to determine if they are relevant to your project bibliography.</li>
              <li><strong>Business Intelligence:</strong> Process market research briefs, industry trend reports, or business emails to extract key details instantly.</li>
              <li><strong>Study Reviews:</strong> Condense textbook chapters or long lecture transcripts into tidy bulleted lists to make studying for exams much easier.</li>
            </ul>
          </div>

          <div>
            <h2>How to Summarize Without Losing Meaning</h2>
            <p>To write high-quality summaries that remain faithful to the original text, follow these practices:</p>
            <ol>
              <li><strong>Identify Major Sections First:</strong> Scan the article's headings to understand the overall layout before feeding the content to the AI.</li>
              <li><strong>Determine Your Target length:</strong> Choose the right summary style for your needs. Use <strong>Detailed Bullet Points</strong> to check research papers, or <strong>Short</strong> for quick email intros.</li>
              <li><strong>Evaluate the Output:</strong> Read the summarized copy to ensure all critical concepts, figures, and facts are accurately represented.</li>
            </ol>
          </div>

          <div>
            <h2>Frequently Asked Questions</h2>
            <div className="space-y-6 pt-4 divide-y divide-cream-100">
              
              <div className="pt-0">
                <h3 className="font-bold text-navy-950 text-base">How does AI summarization work?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Our tool uses abstractive AI models to understand the core message of your text and rewrite it in a shorter style. This results in incredibly smooth, natural-sounding summaries.
                </p>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-navy-950 text-base">Is this good for summarizing articles?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Yes! It is highly effective at summarizing online publications, business whitepapers, reviews, tutorials, and newspaper columns in seconds.
                </p>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-navy-950 text-base">Can I summarize books with this tool?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  While our tool can handle thousands of words, it is best suited for chapters, articles, and briefs rather than entire novels. For best results, we recommend summarizing books chapter by chapter!
                </p>
              </div>

            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
