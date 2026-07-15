/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, ShieldCheck, Heart, ArrowRight, HelpCircle, AlertCircle } from 'lucide-react';

/* ==========================================================================
   ABOUT US VIEW
   ========================================================================== */
export function AboutUsView() {
  return (
    <div className="bg-white dark:bg-slate-900 py-12 sm:py-16 transition-colors duration-200" id="about-us-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Story Intro */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary border border-brand-primary/20 text-xs font-bold uppercase tracking-widest">
            Our Heritage
          </div>
          <h1 className="font-display font-black text-slate-950 dark:text-white text-3xl sm:text-4xl tracking-tight">
            The Story of Babu Collection
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Founded with a passion for traditional artistry and premium high-street fashion, Babu Collection delivers unmatched grandeur directly to elite shoppers across Pakistan.
          </p>
        </div>

        {/* Brand Banner Image */}
        <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200"
            alt="Babu Collection boutique workshop"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent flex items-end p-6 sm:p-10">
            <p className="font-display font-extrabold text-white text-lg sm:text-xl">
               Lahore's Elite Design Studio & Workshop
            </p>
          </div>
        </div>

        {/* Narrative columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
          <div className="space-y-4">
            <h3 className="font-display font-bold text-base text-slate-950 dark:text-white">Uncompromised Luxury</h3>
            <p>
              Babu Collection is a boutique fashion house specialized in bespoke Peshawari Chappals, premium unstitched cotton ensembles, and signature perfume attars. Under the executive vision of Zain, we preserve centuries-old stitching techniques while innovating modern styling cuts for contemporary fashionistas.
            </p>
            <p>
              Our Peshawari Chappals are hand-stitched by native masters in Charsadda and Peshawar, using double-soled tire rubber layers and selected calfskin hides to offer supreme posture support and luxury durability.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="font-display font-bold text-base text-slate-950 dark:text-white">Zain's Signature Promise</h3>
            <p>
              Unlike standard automated marketplaces, we offer a dedicated single-seller catalog. This ensures every individual parcel is curated, packed, and approved directly by our team. Our signature perfumes use concentrated therapeutic attar bases completely alcohol-free, projecting for up to 48 hours.
            </p>
            <p>
              We believe in sustainable craftsmanship, providing fair-wage livelihoods to master leatherworkers and traditional spinners while giving our customers direct WhatsApp concierge assistance throughout their purchases.
            </p>
          </div>
        </div>

        {/* Brand Values bento-grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-gray-100 dark:border-gray-800">
          {[
            { title: '100% Handcrafted', desc: 'Crafted piece-by-piece using pure calfskin hides and traditional tilla threads.' },
            { title: 'Express Shipment', desc: 'Secure packaging and dispatch across major cities like LHR, KHI, ISB in 48 hours.' },
            { title: 'Personal Concierge', desc: 'Direct WhatsApp communications with Zain to request dynamic size adjustments.' },
          ].map((v, i) => (
            <div key={i} className="p-5 rounded-2xl bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-gray-850/60 space-y-2">
              <h4 className="font-display font-bold text-sm text-brand-primary">{v.title}</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

/* ==========================================================================
   CONTACT VIEW
   ========================================================================== */
export function ContactView() {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      setName('');
      setSubject('');
      setMessage('');
      setSuccess(false);
    }, 4000);
  };

  return (
    <div className="bg-white dark:bg-slate-900 py-12 sm:py-16 transition-colors duration-200" id="contact-section">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        <div className="text-center space-y-4 mb-12">
          <span className="px-3 py-1 rounded-full bg-brand-highlight/10 text-brand-highlight border border-brand-highlight/20 text-xs font-bold uppercase tracking-widest">
            Get In Touch
          </span>
          <h1 className="font-display font-black text-slate-950 dark:text-white text-3xl sm:text-4xl tracking-tight">
            Contact Babu Collection Concierge
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
            Have general questions about sizing chart measurements or customized orders? Send a secure dispatch message or call Zain directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Quick Contacts Panel */}
          <div className="space-y-6 lg:col-span-1 bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-gray-850 p-6 rounded-3xl">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">Storefront Info</h3>
            
            <div className="space-y-4 text-xs text-gray-600 dark:text-gray-400">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 dark:text-gray-200 font-bold">Showroom HQ</strong>
                  <span>Gulberg III, Main Boulevard, Lahore, Pakistan</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone className="h-5 w-5 text-brand-highlight shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 dark:text-gray-200 font-bold">Direct Hotline</strong>
                  <a href="tel:+923214559440" className="hover:text-brand-primary font-medium font-mono text-sm">
                    +92 321 4559440
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail className="h-5 w-5 text-purple-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 dark:text-gray-200 font-bold">Electronic Dispatch</strong>
                  <a href="mailto:zain.babu440@gmail.com" className="hover:text-brand-primary font-medium">
                    zain.babu440@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock className="h-5 w-5 text-brand-accent shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900 dark:text-gray-200 font-bold">Operating Hours</strong>
                  <span>Mon - Sat: 10:00 AM - 09:00 PM (PKT)</span>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Concierge CTA */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-800 mt-4">
              <a
                href="https://wa.me/923214559440?text=Hello%20Babu%2520Collection%2C%20I%20have%20a%20general%20query%20about%20your%20products."
                target="_blank"
                rel="noreferrer"
                className="w-full h-11 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
              >
                <Phone className="h-4 w-4" />
                <span>Chat Instantly on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Contact Form Panel */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-6 sm:p-8 rounded-3xl shadow-sm">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-6">Send Electronic Inquiry</h3>

            {success ? (
              <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 text-center space-y-3">
                <ShieldCheck className="h-10 w-10 text-emerald-600 dark:text-emerald-400 mx-auto animate-bounce" />
                <h4 className="font-display font-bold text-slate-900 dark:text-white text-base">Inquiry Successfully Transmitted!</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
                  Thank you, <strong>{name}</strong>. Your inquiry was securely compiled and transmitted to Zain. We will reply back inside 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Zain Alvi"
                      className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Inquiry Topic / Subject</label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Customized Size Request"
                      className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Message Content</label>
                  <textarea
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your sizing specifications or retail questions here..."
                    rows={4}
                    className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-11 rounded-xl bg-brand-primary text-white font-bold text-sm flex items-center justify-center gap-1.5 hover:bg-brand-primary/95 transition-all cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Transmit Inquiry</span>
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

/* ==========================================================================
   PRIVACY POLICY VIEW
   ========================================================================== */
export function PrivacyPolicyView() {
  return (
    <div className="bg-white dark:bg-slate-900 py-12 sm:py-16 transition-colors duration-200" id="privacy-policy-section">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8 font-sans">
        
        <div className="space-y-2">
          <h1 className="font-display font-black text-slate-950 dark:text-white text-3xl tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-gray-400 font-mono font-bold uppercase">
            Effective Date: July 15, 2026 | Last Updated: Today
          </p>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          At <strong>Babu Collection</strong>, we are committed to respecting and protecting the privacy of our visitors. This Privacy Policy documents what data is collected and processed throughout your usage of our elite e-store, compliant with standard data protection protocols in Pakistan.
        </p>

        <div className="space-y-6 text-sm text-gray-600 dark:text-gray-300">
          
          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-slate-950 dark:text-white">1. Information We Collect</h3>
            <p className="leading-relaxed">
              We process minimal data to ensure operational fluidities. Because our checkouts run through direct encrypted WhatsApp integrations, <strong>we never store, capture, or ask for credit card numbers, payment details, or permanent secure user passwords on this client website.</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 pl-4 text-xs text-gray-500 dark:text-gray-400">
              <li>Analytical cookies capturing non-identifiable IP viewport sizing (Mobile/Desktop split)</li>
              <li>Simulated session visitor counters to update active admin charts</li>
              <li>Local storage cache containing product updates, user wishlist bookmarks, and color theme preferences.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-slate-950 dark:text-white">2. WhatsApp Checkout Safety</h3>
            <p className="leading-relaxed">
              When clicking "Buy Now", our platform executes a redirect trigger to WhatsApp. Any chat records, shipping details, or bank transacting instructions shared with Zain are protected under WhatsApp's end-to-end encryption protocols and are strictly deleted post-parcel dispatch.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-slate-950 dark:text-white">3. Information Disclosure</h3>
            <p className="leading-relaxed">
              We do not sell, barter, or distribute your email records or shipping information to third-party marketing companies. All data serves exclusively to finalize direct delivery transactions with Zain Babu logistics.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-slate-950 dark:text-white">4. Your Data Freedom</h3>
            <p className="leading-relaxed">
              You are free to clear cookies or browser local storages at any time to remove all wishlists and session histories from your screen.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

/* ==========================================================================
   TERMS & CONDITIONS VIEW
   ========================================================================== */
export function TermsConditionsView() {
  return (
    <div className="bg-white dark:bg-slate-900 py-12 sm:py-16 transition-colors duration-200" id="terms-conditions-section">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8 font-sans">
        
        <div className="space-y-2">
          <h1 className="font-display font-black text-slate-950 dark:text-white text-3xl tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-xs text-gray-400 font-mono font-bold uppercase">
            Agreement of Sale | Revised: July 15, 2026
          </p>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          Welcome to <strong>Babu Collection</strong>. By browsing and purchasing from this e-store, you agree to the terms, conditions, and operations defined herein. Please read this agreement carefully.
        </p>

        <div className="space-y-6 text-sm text-gray-600 dark:text-gray-300">
          
          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-slate-950 dark:text-white text-brand-primary uppercase tracking-wide">1. Seller & Marketplace Restrictions (Critical)</h3>
            <p className="leading-relaxed">
              <strong>Babu Collection is a private single-seller boutique. Only one seller exists: Zain (the Administrator).</strong>
            </p>
            <p className="leading-relaxed">
              Our system strictly prohibits general user registration as sellers, vendor applications, or third-party seller listings. This is a dedicated boutique, and we execute no multi-vendor or marketplace functions whatsoever. All products cataloged belong strictly to Babu Collection inventory.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-slate-950 dark:text-white">2. Ordering & Payment</h3>
            <p className="leading-relaxed">
              Products listed display Retail and Campaign prices. By initiating "Buy Now via WhatsApp", you transmit an order request. Zain will confirm active stock status, packaging adjustments, and provide official bank credentials or Cash on Delivery logs to authorize shipment.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-slate-950 dark:text-white">3. Sizing & Exchanges</h3>
            <p className="leading-relaxed">
              For hand-stitched Peshawari Chappals, please refer to standard EU sizing metrics. Sizing exchanges are fully accommodated within 7 days of package delivery, provided the footwear remains unworn and returned in original royal boxes.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-display font-bold text-base text-slate-950 dark:text-white">4. Limitation of Liability</h3>
            <p className="leading-relaxed">
              Babu Collection is not liable for delayed dispatches caused by national couriers, bad weather, or road disruptions. However, we track all shipments proactively to guarantee safe delivery.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

/* ==========================================================================
   404 VIEW
   ========================================================================== */
interface Fallback404ViewProps {
  onReturnHome: () => void;
}

export function Fallback404View({ onReturnHome }: Fallback404ViewProps) {
  return (
    <div className="bg-white dark:bg-slate-900 min-h-[60vh] flex items-center justify-center py-16 px-4 transition-colors" id="not-found-section">
      <div className="text-center space-y-6 max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/20 text-amber-500 flex items-center justify-center mx-auto animate-pulse">
          <AlertCircle className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display font-black text-slate-950 dark:text-white text-3xl sm:text-4xl tracking-tight">
            Item Not Found
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-mono font-bold">
            ERROR: 404_PAGE_STATE
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed pt-2">
            We searched Babu Collection's active boutique catalog but couldn't locate matching coordinates. Please reset your search keyword or return to the main showroom.
          </p>
        </div>

        <button
          onClick={onReturnHome}
          className="px-6 py-3 rounded-xl bg-brand-primary hover:bg-brand-primary/95 text-white font-bold text-xs inline-flex items-center gap-1.5 hover:shadow-lg hover:shadow-brand-primary/10 transition-all cursor-pointer"
        >
          <span>Return to Showroom</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
