import React, { useState } from 'react';
import { Sliders, Copy, Check, ArrowRight, RefreshCw, AlertTriangle } from 'lucide-react';

type ToneType = 'Professional' | 'Casual' | 'Friendly' | 'Confident' | 'Empathetic' | 'Persuasive';

export default function ToneChanger() {
  const [inputText, setInputText] = useState('');
  const [tonedText, setTonedText] = useState('');
  const [selectedTone, setSelectedTone] = useState<ToneType>('Professional');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChangeTone = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setError(null);
    setTonedText('');

    const promptText = `Rewrite the following text in a ${selectedTone} tone. Return only the rewritten text with no explanation:\n\n${inputText}`;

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
        setTonedText(resultText.trim());
      } else {
        throw new Error("Unexpected answer structure returned by API.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Unable to adjust writing tone at this time. Please check your system API configurations and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!tonedText) return;
    navigator.clipboard.writeText(tonedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-cream-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header Block */}
        <div className="text-center space-y-3">
          <h1 className="sculpted-heading text-4xl md:text-5xl font-black text-navy-950">AI Tone Changer</h1>
          <p className="text-gray-500 max-w-lg mx-auto text-sm sm:text-base">
            Instantly adjust the emotional resonance and communication style of your emails, posts, or essays.
          </p>
        </div>

        {/* AdSense Top Slot */}
        {/* Before the tool: ad-top-tonechanger */}
        <div id="ad-top-tonechanger" className="w-full min-h-[90px] bg-cream-100 border border-dashed border-cream-200 rounded-xl flex items-center justify-center text-xs text-navy-800">
          <span className="font-mono text-gray-400 font-medium">Advertisement Placeholder (Top Slot)</span>
        </div>

        {/* Tool Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left: Input */}
          <div className="bg-white border border-cream-200 rounded-2xl shadow-sm p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-cream-100 pb-3">
                <label className="block text-xs uppercase font-mono tracking-widest text-navy-900 font-bold">Input Text</label>
                
                {/* Tone Dropdown Selector */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-mono">CHOOSE TONE:</span>
                  <select
                    value={selectedTone}
                    onChange={(e) => setSelectedTone(e.target.value as ToneType)}
                    className="p-1 px-2.5 rounded border border-cream-200 bg-cream-50 text-xs font-semibold text-navy-900 focus:outline-none focus:ring-1 focus:ring-gold-500 font-mono cursor-pointer"
                  >
                    <option value="Professional">Professional</option>
                    <option value="Casual">Casual</option>
                    <option value="Friendly">Friendly</option>
                    <option value="Confident">Confident</option>
                    <option value="Empathetic">Empathetic</option>
                    <option value="Persuasive">Persuasive</option>
                  </select>
                </div>
              </div>

              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type or paste your casual draft here, then select a target tone..."
                className="w-full min-h-[280px] focus:outline-none focus:ring-0 text-navy-950 text-base leading-relaxed resize-y placeholder-gray-300 font-normal bg-transparent"
              />
            </div>
            
            <div className="pt-4 border-t border-cream-100 flex justify-end">
              <button
                onClick={handleChangeTone}
                disabled={loading || !inputText.trim()}
                className="px-6 py-3 bg-navy-900 hover:bg-gold-500 hover:text-navy-950 text-white font-semibold rounded-xl text-sm transition-all duration-300 shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" /> Rewriting...
                  </>
                ) : (
                  <>
                    Change Tone <ArrowRight size={14} />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Output */}
          <div className="bg-white border border-cream-200 rounded-2xl shadow-sm p-6 space-y-4 flex flex-col justify-between relative min-h-[380px]">
            <div>
              <div className="flex justify-between items-center mb-4 border-b border-cream-100 pb-3">
                <label className="block text-xs uppercase font-mono tracking-widest text-navy-900 font-bold">Tone Changed Result</label>
                {tonedText && (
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
                  <span className="text-xs text-navy-900 font-mono tracking-wider font-semibold animate-pulse">SCULPTING EMOTIONS...</span>
                </div>
              )}

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {!loading && !tonedText && !error && (
                <div className="h-[280px] flex items-center justify-center text-gray-300 text-sm italic font-sans">
                  The tone-changed output will be displayed here...
                </div>
              )}

              {tonedText && (
                <div className="text-navy-950 text-base leading-relaxed h-[280px] overflow-y-auto whitespace-pre-wrap font-sans">
                  {tonedText}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* AdSense Bottom Slot */}
        {/* After the tool output: ad-bottom-tonechanger */}
        <div id="ad-bottom-tonechanger" className="w-full min-h-[90px] bg-cream-100 border border-dashed border-cream-200 rounded-xl flex items-center justify-center text-xs text-navy-800">
          <span className="font-mono text-gray-400 font-medium">Advertisement Placeholder (Bottom Slot)</span>
        </div>

        {/* Divider */}
        <hr className="border-cream-200" />

        {/* 300+ Words SEO Section */}
        <section className="bg-white rounded-2xl border border-cream-200 p-8 space-y-10 prose-custom max-w-4xl mx-auto shadow-sm">
          
          <div>
            <h2>What is an AI Tone Changer?</h2>
            <p>
              An AI tone changer is a cutting-edge syntactic rewriter that modifies the style, voice, and emotional expression of a text to fit specific environments. Rather than just editing vocabulary, our tool adjusts syntax, sentence lengths, and framing strategies. This allows you to transform casual notes into assertive slides or formal reports with ease.
            </p>
          </div>

          <div>
            <h2>Why Tone Matters in Writing</h2>
            <p>
              How you express ideas is often just as important as what you are saying. In business communication, an inappropriate tone can damage partnerships, cause misunderstandings, or undermine authority. Conversely, using a respectful, empathetic, or persuasive style builds trust, fosters goodwill, and encourages cooperation from your audience.
            </p>
          </div>

          <div>
            <h2>Best Tones for Different Situations</h2>
            <p>Choosing the right conversational style is essential for clear communication:</p>
            <ul>
              <li><strong>Professional:</strong> Best for cover letters, business reports, and emails sent to senior executives, where clarity and professional boundaries are key.</li>
              <li><strong>Confident:</strong> Ideal for project pitches, client negotiations, and reviews, where standing behind your work is crucial.</li>
              <li><strong>Empathetic:</strong> Helpful for responding to customer feedback, handling client issues, or writing team updates during challenging periods.</li>
              <li><strong>Persuasive:</strong> Perfect for marketing copy, newsletter call-to-actions, and outreach campaigns, where motivating action is the primary goal.</li>
            </ul>
          </div>

          <div>
            <h2>Frequently Asked Questions</h2>
            <div className="space-y-6 pt-4 divide-y divide-cream-100">
              
              <div className="pt-0">
                <h3 className="font-bold text-navy-950 text-base">What is the difference between formal and professional tone?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  A formal tone uses highly traditional vocabulary and objective structures, which can sometimes feel distant. In contrast, a professional tone balances warmth with clear communication, making it highly effective for modern workplaces.
                </p>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-navy-950 text-base">Can I use this for emails?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Absolutely! It is perfect for reviewing business emails before hitting send. You can easily adjust your drafts to sound more professional, polite, or assertive depending on who you are messaging.
                </p>
              </div>

              <div className="pt-4">
                <h3 className="font-bold text-navy-950 text-base">Does writing tone affect SEO rankings?</h3>
                <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
                  Indirectly, yes. While Google doesn't rank articles based on emotional tones directly, using a helpful, engaging style increases the time users spend on your page. This sends positive signals to search algorithms, improving your visibility over time.
                </p>
              </div>

            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
