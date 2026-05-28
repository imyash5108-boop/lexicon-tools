import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate fields
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setErrorMsg('All fields are required. Please fill out the empty fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setErrorMsg('Please supply a valid email address.');
      return;
    }

    // Success response
    setErrorMsg('');
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="bg-cream-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header Block */}
        <div className="text-center space-y-4">
          <h1 className="sculpted-heading text-4xl sm:text-5xl font-black text-navy-950 tracking-tight">Contact Us</h1>
          <div className="w-16 h-1 bg-gold-500 mx-auto rounded"></div>
          <p className="text-gray-500 max-w-sm sm:max-w-md mx-auto text-sm sm:text-base leading-relaxed">
            Have a question, feedback, or suggesting? We would love to hear from you.
          </p>
        </div>

        {/* Column Layout: Info and Form split */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Left Side: Editorial Address Card */}
          <div className="bg-navy-950 text-white rounded-2xl p-6 sm:p-8 border border-navy-900 shadow-lg space-y-6 md:col-span-1">
            <div className="space-y-2">
              <h3 className="sculpted-heading text-xl font-bold tracking-wide text-gold-500">Get in Touch</h3>
              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                Connect directly with our operations, developer, and editorial divisions for quick support.
              </p>
            </div>

            <div className="pt-6 border-t border-navy-900 flex items-center gap-3">
              <div className="p-2.5 bg-navy-900 text-gold-500 rounded-lg">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-xxs text-gray-400 font-mono tracking-wider uppercase">Direct Email</p>
                <a 
                  href="mailto:hello@lexicontools.com" 
                  className="text-sm font-semibold tracking-wide text-white hover:text-gold-500 transition-colors"
                >
                  hello@lexicontools.com
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Form Card */}
          <div className="bg-white border border-cream-200 rounded-2xl p-6 sm:p-8 shadow-sm md:col-span-2">
            {submitted ? (
              <div className="py-8 text-center space-y-4 animate-fade-in">
                <div className="inline-block p-4 bg-emerald-50 text-emerald-600 rounded-full">
                  <CheckCircle2 size={40} className="mx-auto" />
                </div>
                <h3 className="sculpted-heading text-2xl font-bold text-navy-950">Thank You!</h3>
                <p className="text-gray-500 text-sm max-w-sm mx-auto leading-relaxed">
                  Thank you for your message we will get back to you soon.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 bg-navy-900 text-white hover:bg-gold-500 hover:text-navy-950 font-semibold text-xs rounded-lg tracking-wider transition duration-300"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {errorMsg && (
                  <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs uppercase font-mono tracking-widest text-navy-900 font-bold">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="E.g., Charlotte Bronte"
                    className="w-full p-3 bg-cream-50 border border-cream-200 focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm text-navy-950 rounded-xl placeholder-gray-300"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs uppercase font-mono tracking-widest text-navy-900 font-bold">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="E.g., charlotte@bronte.com"
                    className="w-full p-3 bg-cream-50 border border-cream-200 focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm text-navy-950 rounded-xl placeholder-gray-300"
                    required
                  />
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="block text-xs uppercase font-mono tracking-widest text-navy-900 font-bold">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="E.g., Suggestion for Tone styles"
                    className="w-full p-3 bg-cream-50 border border-cream-200 focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm text-navy-950 rounded-xl placeholder-gray-300"
                    required
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs uppercase font-mono tracking-widest text-navy-900 font-bold">Message</label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write details of your message here..."
                    className="w-full p-3 bg-cream-50 border border-cream-200 focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm text-navy-950 rounded-xl placeholder-gray-300 min-h-[120px] resize-y"
                    required
                  />
                </div>

                {/* Submit */}
                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-navy-900 hover:bg-gold-500 hover:text-navy-950 text-white font-semibold text-sm rounded-xl tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    Send Message <Send size={14} />
                  </button>
                </div>

              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
