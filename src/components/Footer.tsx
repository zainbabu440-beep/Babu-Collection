/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, Mail, MapPin, Clock, MessageSquare, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
  onExploreCategory: (category: string) => void;
}

export default function Footer({ setCurrentTab, onExploreCategory }: FooterProps) {
  const categories = [
    "Men's Wear",
    "Men's Footwear",
    "Women's Collection",
    "Fragrances",
    "Accessories"
  ];

  return (
    <footer className="bg-slate-900 text-gray-300 border-t border-slate-800 font-sans transition-colors duration-200" id="main-footer">
      
      {/* Upper footer widget section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Intro column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-primary to-brand-secondary text-white font-black text-sm">
                B
              </div>
              <span className="font-display font-black text-white text-lg sm:text-xl tracking-tight">
                Babu <span className="text-brand-primary">Collection</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Inception of handcrafted royalty and curated modern attire. Experience Daraz-inspired choice built with absolute premium materials, tailoring precision, and pure spiritual fragrances.
            </p>
            <div className="flex items-center gap-2 pt-2 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
              <span>Verified Seller</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Zain Babu Group</span>
            </div>
          </div>

          {/* Quick categories navigation */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm text-white tracking-wider uppercase">Shop Categories</h4>
            <ul className="space-y-2 text-xs">
              {categories.map((cat, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onExploreCategory(cat)}
                    className="hover:text-brand-primary text-gray-400 font-medium transition-colors cursor-pointer text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer services policies */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm text-white tracking-wider uppercase">Customer Trust</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setCurrentTab('AboutUs')}
                  className="hover:text-brand-primary text-gray-400 font-medium transition-colors cursor-pointer text-left"
                >
                  Our Heritage & About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentTab('Contact')}
                  className="hover:text-brand-primary text-gray-400 font-medium transition-colors cursor-pointer text-left"
                >
                  Get Help / Contact Zain
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentTab('PrivacyPolicy')}
                  className="hover:text-brand-primary text-gray-400 font-medium transition-colors cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentTab('TermsConditions')}
                  className="hover:text-brand-primary text-gray-400 font-medium transition-colors cursor-pointer text-left"
                >
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Address / Contact details */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm text-white tracking-wider uppercase">Contact Zain</h4>
            <div className="space-y-3 text-xs text-gray-400">
              
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                <span>Gulberg III, Main Boulevard, Lahore, Punjab, Pakistan</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-brand-highlight shrink-0" />
                <a href="tel:+923214559440" className="hover:text-white transition-colors">
                  +92 321 4559440
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brand-secondary shrink-0" />
                <a href="mailto:zain.babu440@gmail.com" className="hover:text-white transition-colors">
                  zain.babu440@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-brand-accent shrink-0" />
                <span>Mon - Sat: 10:00 AM - 09:00 PM (PKT)</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Lower copyright disclaimer banner */}
      <div className="border-t border-slate-800 bg-slate-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 font-medium">
          <div>
            <span>© {new Date().getFullYear()} <strong>Babu Collection</strong>. All Rights Reserved. Designed for elite e-commerce.</span>
          </div>
          
          <div className="flex items-center gap-1.5 text-gray-400 font-bold">
            <span>Powered by</span>
            <ShieldCheck className="h-3.5 w-3.5 text-brand-primary" />
            <span className="text-brand-primary">WhatsApp Checkout Ledger</span>
          </div>
          
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500" />
            <span>for Zain Babu</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
