/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, ShoppingBag, Menu, X, Sun, Moon, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onTriggerAdminLogin: () => void;
  isAdminLoggedIn: boolean;
  onAdminLogout: () => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  searchQuery,
  setSearchQuery,
  onTriggerAdminLogin,
  isAdminLoggedIn,
  onAdminLogout,
  isDarkMode,
  setIsDarkMode,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchMobile, setShowSearchMobile] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '0001') {
      // Secret Admin code triggered
      setSearchQuery('');
      onTriggerAdminLogin();
      setMobileMenuOpen(false);
    } else {
      setSearchQuery(val);
      if (val.trim() !== '') {
        setCurrentTab('Products');
      }
    }
  };

  const navLinks = [
    { name: 'Home', tab: 'Home' },
    { name: 'Products', tab: 'Products' },
    { name: 'Categories', tab: 'Categories' },
    { name: 'About Us', tab: 'AboutUs' },
    { name: 'Contact', tab: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur shadow-sm transition-colors duration-200" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => { setCurrentTab('Home'); setSearchQuery(''); }} id="brand-logo-container">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-primary text-white font-black shadow-md shadow-brand-primary/20">
              <span className="font-display text-xl tracking-tight">B</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 dark:text-white">
                Babu <span className="text-brand-primary">Collection</span>
              </span>
              <p className="text-[10px] text-gray-500 font-bold tracking-wider uppercase -mt-1 dark:text-gray-400">Premium E-Store</p>
            </div>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md relative" id="desktop-search-container">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search premium products, clothing, fragrances..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full h-11 pl-11 pr-4 rounded-full border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm placeholder-gray-400 transition-all font-sans"
              />
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3.5 text-xs text-gray-400 hover:text-brand-primary font-medium"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 sm:gap-2">
            {navLinks.map((link) => {
              const isActive = currentTab === link.tab;
              return (
                <button
                  key={link.tab}
                  id={`nav-link-${link.tab.toLowerCase()}`}
                  onClick={() => {
                    setCurrentTab(link.tab);
                    setMobileMenuOpen(false);
                    // Reset search on tab change unless clicking products
                    if (link.tab !== 'Products') setSearchQuery('');
                  }}
                  className={`px-3 py-2 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'text-brand-primary bg-brand-primary/5 dark:bg-brand-primary/10'
                      : 'text-slate-600 dark:text-gray-300 hover:text-brand-primary hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Search Toggle for Mobile */}
            <button
              onClick={() => setShowSearchMobile(!showSearchMobile)}
              className="md:hidden p-2 rounded-xl text-slate-600 dark:text-gray-300 hover:text-brand-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              title="Search"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-xl text-slate-600 dark:text-gray-300 hover:text-brand-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              title="Toggle Dark Mode"
              id="theme-toggle-button"
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Shopping Bag Notification Area */}
            <div className="relative group cursor-pointer" onClick={() => setCurrentTab('Products')}>
              <div className="p-2 rounded-xl text-slate-600 dark:text-gray-300 hover:text-brand-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <span className="absolute -top-1 -right-1 bg-brand-primary text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full shadow-sm">
                B
              </span>
            </div>

            {/* Admin Badge/Access */}
            {isAdminLoggedIn ? (
              <button
                onClick={() => setCurrentTab('AdminDashboard')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/20 transition-all"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Admin</span>
              </button>
            ) : (
              <button
                onClick={onTriggerAdminLogin}
                className="hidden md:flex items-center gap-1 text-[11px] text-gray-400 hover:text-brand-primary font-medium transition-all"
                title="Admin portal code: '0001' in search box"
              >
                Admin
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-gray-300 hover:text-brand-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Search Overlay */}
      {showSearchMobile && (
        <div className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-slate-900 p-4 transition-colors">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search products... (type '0001' for Admin)"
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full h-11 pl-11 pr-4 rounded-full border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm font-sans"
            />
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}

      {/* Mobile Sidebar Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[64px] sm:top-[80px] z-30 bg-slate-950/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}>
          <div className="absolute top-0 right-0 w-3/4 max-w-xs h-full bg-white dark:bg-slate-900 p-6 shadow-2xl flex flex-col gap-6" onClick={(e) => e.stopPropagation()}>
            <span className="font-display font-extrabold text-sm tracking-wider text-gray-400 uppercase">Navigation</span>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = currentTab === link.tab;
                return (
                  <button
                    key={link.tab}
                    onClick={() => {
                      setCurrentTab(link.tab);
                      setMobileMenuOpen(false);
                      if (link.tab !== 'Products') setSearchQuery('');
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-all ${
                      isActive
                        ? 'text-brand-primary bg-brand-primary/5 dark:bg-brand-primary/10'
                        : 'text-slate-700 dark:text-gray-300 hover:text-brand-primary'
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}
            </div>

            {/* Quick Links for Policies inside Mobile Menu */}
            <div className="border-t border-gray-100 dark:border-gray-800 pt-6 mt-auto">
              <span className="font-display font-extrabold text-[10px] tracking-wider text-gray-400 uppercase block mb-3">Customer Service</span>
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => { setCurrentTab('PrivacyPolicy'); setMobileMenuOpen(false); }}
                  className="w-full text-left text-xs text-gray-500 hover:text-brand-primary"
                >
                  Privacy Policy
                </button>
                <button 
                  onClick={() => { setCurrentTab('TermsConditions'); setMobileMenuOpen(false); }}
                  className="w-full text-left text-xs text-gray-500 hover:text-brand-primary"
                >
                  Terms & Conditions
                </button>
                {isAdminLoggedIn && (
                  <button 
                    onClick={() => { setCurrentTab('AdminDashboard'); setMobileMenuOpen(false); }}
                    className="w-full text-left text-xs text-emerald-600 font-bold hover:text-emerald-500 flex items-center gap-1"
                  >
                    <ShieldCheck className="h-3 w-3" />
                    <span>Admin Dashboard</span>
                  </button>
                )}
                {isAdminLoggedIn && (
                  <button 
                    onClick={() => { onAdminLogout(); setMobileMenuOpen(false); }}
                    className="w-full text-left text-xs text-red-500 hover:text-red-400 font-medium"
                  >
                    Log Out of Admin
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
