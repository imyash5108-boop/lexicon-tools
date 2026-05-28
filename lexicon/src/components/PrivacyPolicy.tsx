import React from 'react';
import { ShieldAlert, BookOpen } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="bg-cream-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header Block */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cream-100 border border-cream-200 text-gold-600 text-xs font-mono font-bold uppercase tracking-wider rounded-full">
            <ShieldAlert size={14} /> Compliance & Safety
          </div>
          <h1 className="sculpted-heading text-4xl sm:text-5xl font-black text-navy-950 tracking-tight">Privacy Policy</h1>
          <div className="w-16 h-1 bg-gold-500 mx-auto rounded"></div>
          <p className="text-gray-400 text-xs font-mono tracking-wide">LAST UPDATED: MAY 2026</p>
        </div>

        {/* Legal block list */}
        <section className="bg-white rounded-2xl border border-cream-200 p-8 sm:p-10 space-y-8 prose-custom shadow-sm text-gray-650 leading-relaxed text-sm sm:text-base">
          
          <div>
            <h2>Introduction</h2>
            <p>
              At Lexicon, accessible from <a href="/" className="text-gold-500 underline font-semibold">https://ayedutools.online</a>, our visitors' safety and data privacy represent our highest concerns. This privacy outline outlines the types of metrics and info that are collected and loaded by Lexicon, and how we utilize them.
            </p>
          </div>

          <div>
            <h2>Information We Collect</h2>
            <p>
              <strong>We do not store, retain, or log any text users enter into our editing panels.</strong> All text or prose is processed in active volatile memory (RAM) strictly to complete requested operations with the linguistic artificial intelligence engines. Once your summary, tone rewrite, paraphrasing, or grammar correction is generated and displayed back to you, the text is immediately purged from our servers.
            </p>
            <p>
              We do collect standard server log criteria dynamically. This is limited to network identifiers, device browser configurations, operating platforms, timeline logging, and referral page markers to analyze traffic patterns and prevent systems abuse.
            </p>
          </div>

          <div>
            <h2>How We Use Information</h2>
            <p>We use log information and generic analytics solely to maintain and improve our services, including:</p>
            <ul>
              <li>Monitoring and countering automated crawling, spamming, and platform threats.</li>
              <li>Evaluating and fixing server crashes, database errors, and visual display bugs.</li>
              <li>Refining site performance, speed capacities, and layout scaling metrics.</li>
            </ul>
          </div>

          <div>
            <h2>Cookies and Tracking</h2>
            <p>
              We utilize cookies (small identifiers stored on your devices) to store visitor preferences and optimize browsing interfaces. Additionally, we work with tracking channels—specifically <strong>Google Analytics</strong> and <strong>Google AdSense</strong>.
            </p>
            <p>
              These third-party tools use cookies, web beacons, and other tracking technologies to automatically collect information like your IP address, browser type, and user behavior. This data helps them measure the effectiveness of their advertising campaigns and personalize the ads you see.
            </p>
          </div>

          <div>
            <h2>Third-Party Services</h2>
            <p>You can consult the privacy policies of our primary partners for more details on how they handle information:</p>
            <ul>
              <li>
                <strong>Google Analytics:</strong> Details regarding data tracking and opt-out modules can be accessed at: 
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-gold-500 underline font-medium hover:text-gold-600 block sm:inline ml-1">Google Privacy Policy</a>.
              </li>
              <li>
                <strong>Google AdSense:</strong> Google utilizes DART cookies to serve personalized ads based on your visits to our site. You can opt out of DART cookies by visiting the 
                <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-gold-500 underline font-medium hover:text-gold-600 block sm:inline ml-1">Google Ads Policy page</a>.
              </li>
            </ul>
          </div>

          <div>
            <h2>Your Privacy Rights</h2>
            <p>
              Depending on your location, you may have specific data rights under regulations like GDPR or CCPA. Since we do not collect personal profiles, email directories, or user accounts, we are unable to search or display specific customer records. If you submit a query via our Contact form, you have the right to request the deletion of that message and your associated email address.
            </p>
          </div>

          <div>
            <h2>Children's Privacy Protection</h2>
            <p>
              We are committed to helping protect children's online privacy under the COPPA framework. Lexicon does not knowingly target, collect, or store personal information from children under the age of 13. If you believe your child has submitted personal details through our forms, please contact us immediately, and we will take prompt action to remove the data from our logs.
            </p>
          </div>

          <div>
            <h2>Changes to This Privacy Outline</h2>
            <p>
              We may update our Privacy Policy from time to time to reflect changes in regulatory compliance or service updates. Any updates will be posted directly on this page with an updated "Last Updated" date. We recommend checking back periodically to stay informed about how we protect your information.
            </p>
          </div>

          <div>
            <h2>Operational Contact Details</h2>
            <p>
              If you have any questions, concerns, or requests regarding this Privacy Policy or how your data is handled on our site, please feel free to reach out to us at:
            </p>
            <p className="font-mono bg-cream-50 p-4 border border-cream-200 rounded-xl inline-block text-navy-950 font-bold">
              hello@lexicontools.com
            </p>
          </div>

        </section>

      </div>
    </div>
  );
}
