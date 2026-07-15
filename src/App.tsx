/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_BANNERS, CATEGORIES_LIST } from './data/initialProducts';
import { Product, Banner, AnalyticsData } from './types';

// Importing Custom Sub-components
import Navbar from './components/Navbar';
import HeroSlider from './components/HeroSlider';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import AdminLoginModal from './components/AdminLoginModal';
import AdminDashboardView from './components/AdminDashboardView';
import Footer from './components/Footer';

// Static Views
import {
  AboutUsView,
  ContactView,
  PrivacyPolicyView,
  TermsConditionsView,
  Fallback404View
} from './components/StaticPages';

// Icons for custom widgets
import { Phone, Grid, ArrowRight, Star, Sparkles, Filter, CheckCircle } from 'lucide-react';

export default function App() {
  // --- Persistent Storage State ---
  const [products, setProducts] = useState<Product[]>(() => {
    const cached = localStorage.getItem('babu_products');
    return cached ? JSON.parse(cached) : INITIAL_PRODUCTS;
  });

  const [banners, setBanners] = useState<Banner[]>(() => {
    const cached = localStorage.getItem('babu_banners');
    return cached ? JSON.parse(cached) : INITIAL_BANNERS;
  });

  const [categories, setCategories] = useState<string[]>(() => {
    const cached = localStorage.getItem('babu_categories');
    return cached ? JSON.parse(cached) : CATEGORIES_LIST;
  });

  const [analytics, setAnalytics] = useState<AnalyticsData>(() => {
    const cached = localStorage.getItem('babu_analytics');
    if (cached) return JSON.parse(cached);
    
    // Default seed analytics
    return {
      totalVisitors: 1540,
      uniqueVisitors: 840,
      returningVisitors: 700,
      todayVisitors: 45,
      weeklyVisitors: 312,
      monthlyVisitors: 1245,
      averageTime: 185, // 3m 5s
      bounceRate: 32.4,
      clicks: 154,
      trafficSources: [
        { name: 'WhatsApp Referrals', count: 682 },
        { name: 'Direct URL Visits', count: 412 },
        { name: 'Instagram Campaigns', count: 284 },
        { name: 'Google Organic', count: 162 }
      ],
      countries: [
        { name: 'Pakistan', count: 1482 },
        { name: 'United Arab Emirates', count: 38 },
        { name: 'United Kingdom', count: 20 }
      ],
      cities: [
        { name: 'Lahore', count: 620 },
        { name: 'Karachi', count: 380 },
        { name: 'Islamabad', count: 240 },
        { name: 'Faisalabad', count: 110 },
        { name: 'Peshawar', count: 90 }
      ],
      devices: { desktop: 28, mobile: 65, tablet: 7 },
      activeVisitors: 8,
      dailyTraffic: [
        { label: 'Jul 9', count: 110 },
        { label: 'Jul 10', count: 134 },
        { label: 'Jul 11', count: 98 },
        { label: 'Jul 12', count: 142 },
        { label: 'Jul 13', count: 156 },
        { label: 'Jul 14', count: 140 },
        { label: 'Jul 15', count: 45 }
      ],
      weeklyTraffic: [
        { label: 'Week 25', count: 840 },
        { label: 'Week 26', count: 950 },
        { label: 'Week 27', count: 1120 },
        { label: 'Week 28', count: 1245 }
      ],
      monthlyTraffic: [
        { label: 'May', count: 3200 },
        { label: 'Jun', count: 4100 },
        { label: 'Jul', count: 1245 }
      ]
    };
  });

  // --- Router & Interactive State ---
  const [currentTab, setCurrentTab] = useState<string>('Home'); // Home, Products, Categories, AboutUs, Contact, PrivacyPolicy, TermsConditions, AdminDashboard
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const cached = localStorage.getItem('babu_theme');
    return cached === 'dark';
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('babu_admin_active') === 'true';
  });

  const [showAdminLogin, setShowAdminLogin] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLoadingSkeletons, setIsLoadingSkeletons] = useState<boolean>(false);

  // --- Sync storage ---
  useEffect(() => {
    localStorage.setItem('babu_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('babu_banners', JSON.stringify(banners));
  }, [banners]);

  useEffect(() => {
    localStorage.setItem('babu_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('babu_analytics', JSON.stringify(analytics));
  }, [analytics]);

  // --- Apply dark mode ---
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('babu_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('babu_theme', 'light');
    }
  }, [isDarkMode]);

  // --- Real-time visitor log simulation ---
  useEffect(() => {
    const isReturning = localStorage.getItem('babu_returning_visitor') === 'true';
    
    setAnalytics(prev => {
      const updated = { ...prev };
      
      // Update overall counters
      updated.totalVisitors += 1;
      updated.todayVisitors += 1;

      if (!isReturning) {
        localStorage.setItem('babu_returning_visitor', 'true');
        updated.uniqueVisitors += 1;
      } else {
        updated.returningVisitors += 1;
      }

      // Simulate a small fluctuation in active online shoppers
      updated.activeVisitors = Math.floor(4 + Math.random() * 12);

      return updated;
    });

    // Simulated interval to mimic active buyers checking items
    const interval = setInterval(() => {
      setAnalytics(prev => ({
        ...prev,
        activeVisitors: Math.max(3, Math.min(20, prev.activeVisitors + (Math.random() > 0.5 ? 1 : -1)))
      }));
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  // --- Trigger Loading state on Tab switch ---
  const handleTabChange = (tabName: string) => {
    setIsLoadingSkeletons(true);
    setCurrentTab(tabName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setIsLoadingSkeletons(false), 450);
  };

  // --- Admin Auth ---
  const handleAdminLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    localStorage.setItem('babu_admin_active', 'true');
    handleTabChange('AdminDashboard');
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.setItem('babu_admin_active', 'false');
    handleTabChange('Home');
  };

  // --- View Details & increment metrics ---
  const handleViewProductDetails = (product: Product) => {
    // Increment specific product views in DB
    const updated = products.map(p => {
      if (p.id === product.id) {
        return { ...p, views: p.views + 1 };
      }
      return p;
    });
    setProducts(updated);
    setSelectedProduct({ ...product, views: product.views + 1 });
  };

  // --- Buy Now Checkout & Redirect ---
  const handleBuyNow = (product: Product, quantity = 1) => {
    // Increment click analytical metrics
    setAnalytics(prev => ({
      ...prev,
      clicks: prev.clicks + 1
    }));

    // Increment specific product clicks in DB
    const updated = products.map(p => {
      if (p.id === product.id) {
        const dStock = Math.max(0, p.stock - quantity);
        const calcStatus = dStock === 0 ? 'Out of Stock' : dStock <= 5 ? 'Low Stock' : 'In Stock';
        return { 
          ...p, 
          clicks: p.clicks + 1,
          stock: dStock,
          status: calcStatus
        };
      }
      return p;
    });
    setProducts(updated);

    // Format WhatsApp message as strictly requested
    const formattedPrice = product.discountPrice ? product.discountPrice : product.price;
    const qtyText = quantity > 1 ? ` (Quantity: ${quantity})` : '';
    const msg = `Hello Babu Collection,

I want to order this product.

Product Name: ${product.name}${qtyText}
Product Price: Rs. ${formattedPrice.toLocaleString()}

Please confirm my order.`;

    // WhatsApp Direct Link
    const waNumber = '923214559440';
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
    
    // Open in a new tab safely
    window.open(waUrl, '_blank', 'noreferrer');
    setSelectedProduct(null);
  };

  // --- Explore category CTA from banners ---
  const handleExploreCategory = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setSearchQuery('');
    handleTabChange('Products');
  };

  // --- Reset simulated analytical charts to base value ---
  const handleResetAnalytics = () => {
    if (window.confirm('Reset all analytics views to default factory seed values?')) {
      localStorage.removeItem('babu_analytics');
      // Reset products views
      const resetProds = products.map(p => ({ ...p, views: Math.floor(Math.random() * 50), clicks: Math.floor(Math.random() * 10) }));
      setProducts(resetProds);
      window.location.reload();
    }
  };

  // --- Filter Products Catalog ---
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Category view groups
  const productCategoriesCount = categories.reduce((acc, cat) => {
    acc[cat] = products.filter(p => p.category === cat).length;
    return acc;
  }, {} as { [key: string]: number });

  return (
    <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-gray-100 min-h-screen flex flex-col font-sans transition-colors duration-200" id="babu-app-root">
      
      {/* 1. STICKY NAVBAR NAVIGATION */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={handleTabChange}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onTriggerAdminLogin={() => setShowAdminLogin(true)}
        isAdminLoggedIn={isAdminLoggedIn}
        onAdminLogout={handleAdminLogout}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />

      {/* 2. CORE VIEW ROUTER PORTAL */}
      <main className="flex-1">
        {isLoadingSkeletons ? (
          /* Premium Loading Skeletons Overlay */
          <div className="max-w-7xl mx-auto px-4 py-12 space-y-8" id="loading-skeletons">
            <div className="h-64 sm:h-[400px] w-full rounded-3xl animate-skeleton" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(idx => (
                <div key={idx} className="space-y-4">
                  <div className="aspect-square w-full rounded-2xl animate-skeleton" />
                  <div className="h-4 w-3/4 rounded animate-skeleton" />
                  <div className="h-3 w-1/2 rounded animate-skeleton" />
                  <div className="h-8 w-full rounded-xl animate-skeleton" />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* HOME VIEW */}
            {currentTab === 'Home' && (
              <div className="space-y-12 pb-16" id="home-view-stage">
                
                {/* Hero Banner Carousel */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
                  <HeroSlider banners={banners} onExploreCategory={handleExploreCategory} />
                </div>

                {/* Grid categories fast filter */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-start gap-3">
                      <span className="w-2 h-10 bg-brand-highlight rounded-full shrink-0" />
                      <div className="space-y-1">
                        <h2 className="font-display font-black text-xl sm:text-2xl text-slate-950 dark:text-white leading-tight">
                          Explore Handcrafted Collections
                        </h2>
                        <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Browse our exquisite premium classifications.</p>
                      </div>
                    </div>
                    <button onClick={() => handleTabChange('Categories')} className="text-xs font-bold text-brand-primary flex items-center gap-1 hover:underline cursor-pointer">
                      <span>View All Categories</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    {categories.map((cat, idx) => {
                      // Custom placeholder backgrounds matching colors beautifully
                      const colorSchemes = [
                        'from-brand-primary/10 to-brand-primary/20 hover:border-brand-primary text-brand-primary',
                        'from-brand-highlight/10 to-brand-highlight/20 hover:border-brand-highlight text-brand-highlight',
                        'from-purple-500/10 to-purple-500/20 hover:border-purple-500 text-purple-600 dark:text-purple-400',
                        'from-emerald-500/10 to-emerald-500/20 hover:border-emerald-500 text-brand-accent',
                        'from-pink-500/10 to-pink-500/20 hover:border-pink-500 text-pink-600'
                      ];
                      const selectedScheme = colorSchemes[idx % colorSchemes.length];

                      return (
                        <div
                          key={cat}
                          onClick={() => handleExploreCategory(cat)}
                          className={`p-6 rounded-2xl bg-gradient-to-br ${selectedScheme} border border-transparent shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer text-center space-y-2`}
                        >
                          <Grid className="h-6 w-6 mx-auto opacity-80" />
                          <h4 className="font-display font-black text-xs sm:text-sm tracking-wide line-clamp-1">{cat}</h4>
                          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold block uppercase">
                            {productCategoriesCount[cat] || 0} Items
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Featured Products Showcase */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-start gap-3">
                      <span className="w-2 h-12 bg-brand-accent rounded-full shrink-0" />
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-brand-primary">
                          <Sparkles className="h-4.5 w-4.5" />
                          <span className="text-[10px] font-black uppercase tracking-widest">Selected Masterpieces</span>
                        </div>
                        <h2 className="font-display font-black text-xl sm:text-2xl text-slate-950 dark:text-white leading-none">
                          Featured Best Sellers
                        </h2>
                      </div>
                    </div>
                    <button
                      onClick={() => { setSelectedCategory('All'); handleTabChange('Products'); }}
                      className="px-4 py-2 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-brand-primary text-slate-700 dark:text-gray-300 hover:text-brand-primary font-bold text-xs transition-colors cursor-pointer"
                    >
                      Browse Store Catalog
                    </button>
                  </div>

                  {/* Product card bento grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    {products.filter(p => p.isFeatured || p.isBestSeller).slice(0, 4).map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onViewDetails={handleViewProductDetails}
                        onBuyNow={(p, e) => { e.stopPropagation(); handleBuyNow(p); }}
                      />
                    ))}
                  </div>
                </section>

                {/* Promotional banner split section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="rounded-3xl bg-slate-950 text-white relative overflow-hidden p-8 sm:p-12 lg:p-16 border border-slate-900 shadow-xl">
                    <div className="absolute inset-0 opacity-25">
                      <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1200" referrerPolicy="no-referrer" alt="Decorative fabric background" className="w-full h-full object-cover" />
                    </div>
                    
                    <div className="relative z-10 max-w-xl space-y-4">
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-brand-primary/20 text-brand-primary border border-brand-primary/30 text-[10px] font-bold uppercase tracking-widest">
                        Campaign Promo
                      </div>
                      <h3 className="font-display font-black text-2xl sm:text-4xl tracking-tight leading-tight">
                        Authentic Peshawari Artistry directly from Lahore
                      </h3>
                      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-sans">
                        Sourced piece-by-piece from local master spinners and cordwainers. Rest assured, every stitch is certified under our 7-Day easy replacement guarantee with direct WhatsApp status logs.
                      </p>
                      <div className="pt-2 flex flex-wrap gap-3">
                        <button
                          onClick={() => handleExploreCategory("Men's Footwear")}
                          className="px-5 py-3 rounded-xl bg-brand-primary hover:bg-brand-primary/90 font-bold text-xs text-white transition-all cursor-pointer"
                        >
                          View Royal Chappals
                        </button>
                        <button
                          onClick={() => handleTabChange('Contact')}
                          className="px-5 py-3 rounded-xl border border-white/20 hover:border-white text-gray-200 hover:text-white hover:bg-white/5 font-bold text-xs transition-all cursor-pointer"
                        >
                          Request Custom Sizing
                        </button>
                      </div>
                    </div>
                  </div>
                </section>

                {/* New Arrivals list */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                  <div className="flex items-start gap-3">
                    <span className="w-2 h-10 bg-brand-primary rounded-full shrink-0" />
                    <div className="space-y-1">
                      <h2 className="font-display font-black text-xl sm:text-2xl text-slate-950 dark:text-white leading-none">
                        Fresh New Arrivals
                      </h2>
                      <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">Be the first to secure our fresh unstitched cotton series and newly formulated fragrances.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    {products.filter(p => p.isNewArrival).slice(0, 4).map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onViewDetails={handleViewProductDetails}
                        onBuyNow={(p, e) => { e.stopPropagation(); handleBuyNow(p); }}
                      />
                    ))}
                  </div>
                </section>

              </div>
            )}

            {/* COMPLETE PRODUCTS LISTING & SEARCH */}
            {currentTab === 'Products' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8" id="products-view-stage">
                
                {/* Listing Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-950 dark:text-white">
                      Babu Collection Showroom
                    </h1>
                    <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                      Showing {filteredProducts.length} premium items. Type keywords or select category filters below.
                    </p>
                  </div>
                  
                  {/* Category Filter Chips on Products Tab */}
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
                    <button
                      onClick={() => setSelectedCategory('All')}
                      className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer ${
                        selectedCategory === 'All'
                          ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/10'
                          : 'bg-gray-50 dark:bg-slate-800 text-slate-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-750'
                      }`}
                    >
                      All Items
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer ${
                          selectedCategory === cat
                            ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/10'
                            : 'bg-gray-50 dark:bg-slate-800 text-slate-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-750'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Catalog Grid View */}
                {filteredProducts.length === 0 ? (
                  <Fallback404View onReturnHome={() => { setSelectedCategory('All'); setSearchQuery(''); handleTabChange('Home'); }} />
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onViewDetails={handleViewProductDetails}
                        onBuyNow={(p, e) => { e.stopPropagation(); handleBuyNow(p); }}
                      />
                    ))}
                  </div>
                )}

              </div>
            )}

            {/* CATEGORIES DIRECT VIEW */}
            {currentTab === 'Categories' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8" id="categories-view-stage">
                <div className="space-y-1">
                  <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-950 dark:text-white">
                    Explore Departments
                  </h1>
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    Locate tailored sections covering garments, footwear, accessories, and scents.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((cat, idx) => {
                    const sampleImgs = [
                      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=600', // men wear
                      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600', // footwear
                      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600', // women
                      'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600', // oud
                      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600'  // access
                    ];
                    const selectedImg = sampleImgs[idx % sampleImgs.length];
                    const count = productCategoriesCount[cat] || 0;

                    return (
                      <div
                        key={cat}
                        onClick={() => handleExploreCategory(cat)}
                        className="group relative h-64 sm:h-80 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all cursor-pointer"
                      >
                        <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/50 transition-colors z-10" />
                        <img src={selectedImg} alt={cat} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        
                        <div className="absolute inset-0 z-20 p-6 sm:p-8 flex flex-col justify-end text-white">
                          <span className="text-[10px] text-brand-secondary font-black uppercase tracking-widest">{count} Boutique Products</span>
                          <h3 className="font-display font-black text-xl sm:text-2xl mt-1">{cat}</h3>
                          
                          <div className="pt-3 flex items-center gap-1 text-xs font-bold text-white/95 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span>Browse department</span>
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STATIC VIEWS DIRECT ROUTE */}
            {currentTab === 'AboutUs' && <AboutUsView />}
            {currentTab === 'Contact' && <ContactView />}
            {currentTab === 'PrivacyPolicy' && <PrivacyPolicyView />}
            {currentTab === 'TermsConditions' && <TermsConditionsView />}

            {/* 404 FALLBACK ROUTE */}
            {currentTab === '404' && <Fallback404View onReturnHome={() => handleTabChange('Home')} />}

            {/* ADMIN DASHBOARD (Durable state modifications) */}
            {currentTab === 'AdminDashboard' && isAdminLoggedIn && (
              <AdminDashboardView
                products={products}
                banners={banners}
                analytics={analytics}
                onUpdateProducts={setProducts}
                onUpdateBanners={setBanners}
                onUpdateCategories={setCategories}
                onResetAnalytics={handleResetAnalytics}
              />
            )}
          </>
        )}
      </main>

      {/* 3. STATIC FOOTER COMPONENT */}
      <Footer setCurrentTab={handleTabChange} onExploreCategory={handleExploreCategory} />

      {/* 4. MODAL: PRODUCT DETAILS QUICK-VIEW */}
      <ProductDetailsModal
        product={selectedProduct}
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        onBuyNowDirect={handleBuyNow}
        relatedProducts={products.filter(p => p.category === selectedProduct?.category && p.id !== selectedProduct?.id).slice(0, 4)}
        onSelectRelated={handleViewProductDetails}
      />

      {/* 5. MODAL: HIDDEN ADMIN PASSWORD GATEWAY */}
      <AdminLoginModal
        isOpen={showAdminLogin}
        onClose={() => setShowAdminLogin(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />

      {/* 6. FLOATING STICKY WHATSAPP COMPONENTIAL BUTTON */}
      <a
        href="https://wa.me/923214559440?text=Hello%20Babu%20Collection%2C%20I%20have%20a%20question%20regarding%20your%20products."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-400 text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer group/wa"
        id="floating-whatsapp-button"
        title="Contact Zain Babu on WhatsApp"
      >
        <Phone className="h-6 w-6 animate-pulse" />
        <span className="absolute right-14 bg-slate-900/90 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl whitespace-nowrap opacity-0 group-hover/wa:opacity-100 transition-opacity backdrop-blur border border-slate-800">
          Chat with Zain
        </span>
      </a>

    </div>
  );
}
