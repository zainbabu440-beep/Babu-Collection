/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  TrendingUp, Users, MousePointer, Clock, RefreshCw, BarChart2,
  Package, LayoutGrid, Image as ImageIcon, Percent, Plus, Edit2,
  Trash2, ToggleLeft, ToggleRight, Check, X, ShieldAlert, MapPin,
  Laptop, Smartphone, Tablet, ExternalLink, RefreshCw as ResetIcon
} from 'lucide-react';
import { Product, Banner, AnalyticsData } from '../types';
import { CATEGORIES_LIST } from '../data/initialProducts';

interface AdminDashboardViewProps {
  products: Product[];
  banners: Banner[];
  analytics: AnalyticsData;
  onUpdateProducts: (newProducts: Product[]) => void;
  onUpdateBanners: (newBanners: Banner[]) => void;
  onUpdateCategories: (newCats: string[]) => void;
  onResetAnalytics: () => void;
}

export default function AdminDashboardView({
  products,
  banners,
  analytics,
  onUpdateProducts,
  onUpdateBanners,
  onUpdateCategories,
  onResetAnalytics,
}: AdminDashboardViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'products' | 'inventory' | 'banners' | 'discounts'>('analytics');
  
  // Product Form State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [formName, setFormName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formPrice, setFormPrice] = useState(0);
  const [formDiscPrice, setFormDiscPrice] = useState('');
  const [formCategory, setFormCategory] = useState(CATEGORIES_LIST[0]);
  const [formBrand, setFormBrand] = useState('');
  const [formStock, setFormStock] = useState(10);
  const [formSku, setFormSku] = useState('');
  const [formStatus, setFormStatus] = useState<'In Stock' | 'Low Stock' | 'Out of Stock'>('In Stock');
  const [formImages, setFormImages] = useState<string[]>(['']);
  const [formIsFeatured, setFormIsFeatured] = useState(false);
  const [formIsBestSeller, setFormIsBestSeller] = useState(false);
  const [formIsNewArrival, setFormIsNewArrival] = useState(false);

  // New Category Input
  const [newCategoryName, setNewCategoryName] = useState('');

  // Banner Form State
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [isAddingBanner, setIsAddingBanner] = useState(false);
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerSubtitle, setBannerSubtitle] = useState('');
  const [bannerImg, setBannerImg] = useState('');
  const [bannerLink, setBannerLink] = useState(CATEGORIES_LIST[0]);
  const [bannerActive, setBannerActive] = useState(true);

  // Discount Management State
  const [bulkDiscountPercentage, setBulkDiscountPercentage] = useState(10);
  const [bulkDiscountCategory, setBulkDiscountCategory] = useState('All');

  // Multi Image File upload simulation
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const urlsArray: string[] = [];
    Array.from(files).forEach(file => {
      // Create Object URL for display
      const url = URL.createObjectURL(file as any);
      urlsArray.push(url);
    });

    // Merge with existing images
    setFormImages(prev => {
      const filtered = prev.filter(u => u.trim() !== '');
      return [...filtered, ...urlsArray];
    });
  };

  const handleAddImageUrlField = () => {
    setFormImages(prev => [...prev, '']);
  };

  const handleImageUrlChange = (index: number, val: string) => {
    const updated = [...formImages];
    updated[index] = val;
    setFormImages(updated);
  };

  const handleRemoveImageField = (index: number) => {
    if (formImages.length === 1) {
      setFormImages(['']);
    } else {
      setFormImages(formImages.filter((_, i) => i !== index));
    }
  };

  // Open Add Product Form
  const openAddForm = () => {
    setEditingProduct(null);
    setFormName('');
    setFormDesc('');
    setFormPrice(0);
    setFormDiscPrice('');
    setFormCategory(CATEGORIES_LIST[0]);
    setFormBrand('Babu Collection');
    setFormStock(15);
    setFormSku(`BC-SKU-${Math.floor(1000 + Math.random() * 9000)}`);
    setFormStatus('In Stock');
    setFormImages(['']);
    setFormIsFeatured(false);
    setFormIsBestSeller(false);
    setFormIsNewArrival(true);
    setIsAddingNew(true);
  };

  // Open Edit Product Form
  const openEditForm = (p: Product) => {
    setEditingProduct(p);
    setFormName(p.name);
    setFormDesc(p.description);
    setFormPrice(p.price);
    setFormDiscPrice(p.discountPrice ? p.discountPrice.toString() : '');
    setFormCategory(p.category);
    setFormBrand(p.brand);
    setFormStock(p.stock);
    setFormSku(p.sku);
    setFormStatus(p.status);
    setFormImages(p.images.length > 0 ? p.images : ['']);
    setFormIsFeatured(p.isFeatured);
    setFormIsBestSeller(p.isBestSeller);
    setFormIsNewArrival(p.isNewArrival);
    setIsAddingNew(true);
  };

  // Save/Update Product
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanImages = formImages.filter(img => img.trim() !== '');
    if (cleanImages.length === 0) {
      cleanImages.push('https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600'); // placeholder
    }

    const priceNum = Number(formPrice);
    const discPriceNum = formDiscPrice !== '' ? Number(formDiscPrice) : undefined;
    
    // Calculate percentage if discountPrice is provided
    let finalPercentage: number | undefined = undefined;
    if (discPriceNum && discPriceNum < priceNum) {
      finalPercentage = Math.round(((priceNum - discPriceNum) / priceNum) * 100);
    }

    const calculatedStatus = Number(formStock) === 0 
      ? 'Out of Stock' 
      : Number(formStock) <= 5 
        ? 'Low Stock' 
        : 'In Stock';

    if (editingProduct) {
      // Edit
      const updated = products.map(p => {
        if (p.id === editingProduct.id) {
          return {
            ...p,
            name: formName,
            description: formDesc,
            price: priceNum,
            discountPrice: discPriceNum,
            discountPercentage: finalPercentage,
            category: formCategory,
            brand: formBrand,
            stock: Number(formStock),
            sku: formSku,
            status: calculatedStatus as 'In Stock' | 'Low Stock' | 'Out of Stock',
            images: cleanImages,
            isFeatured: formIsFeatured,
            isBestSeller: formIsBestSeller,
            isNewArrival: formIsNewArrival,
          };
        }
        return p;
      });
      onUpdateProducts(updated as Product[]);
    } else {
      // Add
      const newProd: Product = {
        id: `prod-${Date.now()}`,
        name: formName,
        description: formDesc,
        price: priceNum,
        discountPrice: discPriceNum,
        discountPercentage: finalPercentage,
        category: formCategory,
        brand: formBrand,
        stock: Number(formStock),
        sku: formSku,
        status: calculatedStatus as 'In Stock' | 'Low Stock' | 'Out of Stock',
        images: cleanImages,
        isFeatured: formIsFeatured,
        isBestSeller: formIsBestSeller,
        isNewArrival: formIsNewArrival,
        views: 0,
        clicks: 0
      };
      onUpdateProducts([newProd, ...products]);
    }
    setIsAddingNew(false);
    setEditingProduct(null);
  };

  // Delete Product
  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Are you absolutely sure you want to delete this product from Babu Collection?')) {
      const filtered = products.filter(p => p.id !== id);
      onUpdateProducts(filtered);
    }
  };

  // Quick Stock Increment
  const adjustStock = (id: string, delta: number) => {
    const updated = products.map(p => {
      if (p.id === id) {
        const newStock = Math.max(0, p.stock + delta);
        const calculatedStatus = newStock === 0 
          ? 'Out of Stock' 
          : newStock <= 5 
            ? 'Low Stock' 
            : 'In Stock';
        return {
          ...p,
          stock: newStock,
          status: calculatedStatus as 'In Stock' | 'Low Stock' | 'Out of Stock'
        };
      }
      return p;
    });
    onUpdateProducts(updated as Product[]);
  };

  // Category additions
  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim() === '') return;
    if (CATEGORIES_LIST.includes(newCategoryName.trim())) {
      alert('This category already exists!');
      return;
    }
    const updated = [...CATEGORIES_LIST, newCategoryName.trim()];
    onUpdateCategories(updated);
    setNewCategoryName('');
  };

  // Banners actions
  const openBannerAdd = () => {
    setEditingBanner(null);
    setBannerTitle('');
    setBannerSubtitle('');
    setBannerImg('');
    setBannerLink(CATEGORIES_LIST[0]);
    setBannerActive(true);
    setIsAddingBanner(true);
  };

  const openBannerEdit = (b: Banner) => {
    setEditingBanner(b);
    setBannerTitle(b.title);
    setBannerSubtitle(b.subtitle);
    setBannerImg(b.imageUrl);
    setBannerLink(b.link);
    setBannerActive(b.isActive);
    setIsAddingBanner(true);
  };

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    const finalImg = bannerImg.trim() !== '' ? bannerImg.trim() : 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200';
    if (editingBanner) {
      const updated = banners.map(b => {
        if (b.id === editingBanner.id) {
          return {
            ...b,
            title: bannerTitle,
            subtitle: bannerSubtitle,
            imageUrl: finalImg,
            link: bannerLink,
            isActive: bannerActive
          };
        }
        return b;
      });
      onUpdateBanners(updated);
    } else {
      const newBanner: Banner = {
        id: `banner-${Date.now()}`,
        title: bannerTitle,
        subtitle: bannerSubtitle,
        imageUrl: finalImg,
        link: bannerLink,
        isActive: bannerActive
      };
      onUpdateBanners([...banners, newBanner]);
    }
    setIsAddingBanner(false);
    setEditingBanner(null);
  };

  const handleDeleteBanner = (id: string) => {
    if (window.confirm('Are you sure you want to delete this home page banner?')) {
      onUpdateBanners(banners.filter(b => b.id !== id));
    }
  };

  // Bulk Discount Apply
  const applyBulkDiscount = () => {
    if (window.confirm(`Are you sure you want to apply a ${bulkDiscountPercentage}% discount to ${bulkDiscountCategory === 'All' ? 'all products' : 'the ' + bulkDiscountCategory + ' category'}?`)) {
      const updated = products.map(p => {
        if (bulkDiscountCategory === 'All' || p.category === bulkDiscountCategory) {
          const discPrice = Math.round(p.price * (1 - bulkDiscountPercentage / 100));
          return {
            ...p,
            discountPrice: discPrice,
            discountPercentage: bulkDiscountPercentage
          };
        }
        return p;
      });
      onUpdateProducts(updated);
      alert('Bulk discount applied successfully!');
    }
  };

  const resetAllDiscounts = () => {
    if (window.confirm('Remove all product discounts? Original retail prices will be restored.')) {
      const updated = products.map(p => {
        const { discountPrice, discountPercentage, ...rest } = p;
        return rest as Product;
      });
      onUpdateProducts(updated);
      alert('All discounts cleared.');
    }
  };

  // Get most viewed product
  const mostViewedProducts = [...products]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  return (
    <div className="bg-slate-50 dark:bg-slate-950/40 min-h-screen py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-200" id="admin-dashboard-container">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-extrabold text-xs uppercase tracking-widest">
                Owner Mode Active
              </span>
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            </div>
            <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-950 dark:text-white">
              Babu Collection Executive Panel
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Welcome back, <strong className="text-brand-primary">Zain</strong>. Review real-time visitor logs, manage inventory, and launch site-wide discounts.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onResetAnalytics}
              className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 border border-gray-200 dark:border-gray-800 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
              title="Reset Simulated Statistics to Seed Values"
            >
              <ResetIcon className="h-3.5 w-3.5" />
              <span>Reset Analytics</span>
            </button>
          </div>
        </div>

        {/* Dashboard Sub-Tabs Navigation */}
        <div className="flex overflow-x-auto gap-2 p-1 bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm no-scrollbar">
          {[
            { id: 'analytics', label: 'Overview & Analytics', icon: BarChart2 },
            { id: 'products', label: 'Product Management', icon: Package },
            { id: 'inventory', label: 'Inventory & Stocks', icon: LayoutGrid },
            { id: 'banners', label: 'Homepage Banners', icon: ImageIcon },
            { id: 'discounts', label: 'Discounts & Categories', icon: Percent },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm tracking-wide shrink-0 transition-all cursor-pointer ${
                  isActive
                    ? 'text-white bg-brand-primary shadow-md shadow-brand-primary/10'
                    : 'text-slate-600 dark:text-gray-300 hover:text-brand-primary hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* SUB TAB 1: OVERVIEW & ANALYTICS */}
        {activeSubTab === 'analytics' && (
          <div className="space-y-8" id="analytics-section">
            
            {/* Real-Time Metrics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { label: 'Today\'s Visitors', val: analytics.todayVisitors, suffix: '', icon: Users, color: 'text-brand-primary bg-brand-primary/10' },
                { label: 'Weekly Traffic', val: analytics.weeklyVisitors, suffix: '', icon: TrendingUp, color: 'text-brand-highlight bg-brand-highlight/10' },
                { label: 'Monthly Traffic', val: analytics.monthlyVisitors, suffix: '', icon: BarChart2, color: 'text-purple-600 bg-purple-500/10' },
                { label: 'Real-Time Active', val: analytics.activeVisitors, suffix: ' online', icon: RefreshCw, color: 'text-emerald-600 bg-emerald-500/10 animate-spin-slow' },
                { label: 'Total Unique', val: analytics.uniqueVisitors, suffix: '', icon: Users, color: 'text-blue-600 bg-blue-500/10' },
                { label: 'Buy Now Clicks', val: analytics.clicks, suffix: ' actions', icon: MousePointer, color: 'text-pink-600 bg-pink-500/10' },
                { label: 'Bounce Rate', val: analytics.bounceRate, suffix: '%', icon: ShieldAlert, color: 'text-red-600 bg-red-500/10' },
                { label: 'Avg Session Time', val: `${Math.floor(analytics.averageTime / 60)}m ${analytics.averageTime % 60}s`, suffix: '', icon: Clock, color: 'text-amber-600 bg-amber-500/10' },
              ].map((m, i) => {
                const Icon = m.icon;
                return (
                  <div key={i} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest leading-none">{m.label}</span>
                      <div className={`p-2 rounded-xl ${m.color}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                    <p className="font-display font-black text-slate-900 dark:text-white text-lg sm:text-2xl tracking-tight">
                      {typeof m.val === 'number' ? m.val.toLocaleString() : m.val}
                      <span className="text-xs font-medium text-gray-400 dark:text-gray-500 ml-1">{m.suffix}</span>
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Custom Interactive SVG Traffic Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Daily Traffic Chart */}
              <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-1">Simulated Daily Traffic Flow</h3>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">Real-time visitor patterns over the last 7 calendar days.</p>
                </div>
                
                {/* SVG Line Chart */}
                <div className="h-56 w-full relative flex items-end">
                  <svg viewBox="0 0 500 180" className="w-full h-full text-brand-primary">
                    <defs>
                      <linearGradient id="gradient-area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF6A3D" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#FF6A3D" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    
                    {/* Grid Lines */}
                    <line x1="0" y1="30" x2="500" y2="30" stroke="#f3f4f6" strokeWidth="1" className="dark:stroke-slate-800" />
                    <line x1="0" y1="80" x2="500" y2="80" stroke="#f3f4f6" strokeWidth="1" className="dark:stroke-slate-800" />
                    <line x1="0" y1="130" x2="500" y2="130" stroke="#f3f4f6" strokeWidth="1" className="dark:stroke-slate-800" />

                    {/* Area under line */}
                    <path
                      d="M 10 160 Q 90 90 170 110 T 330 40 T 490 60 L 490 160 L 10 160 Z"
                      fill="url(#gradient-area)"
                    />

                    {/* Stroke Path */}
                    <path
                      d="M 10 160 Q 90 90 170 110 T 330 40 T 490 60"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />

                    {/* Node points with hover effect */}
                    <circle cx="10" cy="160" r="5" className="fill-brand-secondary hover:r-7 transition-all cursor-pointer" />
                    <circle cx="90" cy="90" r="5" className="fill-brand-secondary hover:r-7 transition-all cursor-pointer" />
                    <circle cx="170" cy="110" r="5" className="fill-brand-secondary hover:r-7 transition-all cursor-pointer" />
                    <circle cx="330" cy="40" r="5" className="fill-brand-secondary hover:r-7 transition-all cursor-pointer" />
                    <circle cx="490" cy="60" r="5" className="fill-brand-secondary hover:r-7 transition-all cursor-pointer" />
                  </svg>
                </div>

                <div className="flex justify-between text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider pt-4 border-t border-gray-100 dark:border-gray-800 mt-2">
                  <span>July 9</span>
                  <span>July 11</span>
                  <span>July 13</span>
                  <span>Today (July 15)</span>
                </div>
              </div>

              {/* Devices and Sessions Bar */}
              <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-1">Device Distribution</h3>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">User devices analyzing viewport sizing constraints.</p>
                </div>

                <div className="space-y-5">
                  {[
                    { label: 'Mobile Viewports', percent: analytics.devices.mobile, color: 'bg-brand-primary', icon: Smartphone },
                    { label: 'Desktop Monitors', percent: analytics.devices.desktop, color: 'bg-brand-highlight', icon: Laptop },
                    { label: 'Tablet Displays', percent: analytics.devices.tablet, color: 'bg-brand-secondary', icon: Tablet },
                  ].map((dev, idx) => {
                    const Icon = dev.icon;
                    return (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs font-bold">
                          <span className="flex items-center gap-1 text-slate-700 dark:text-gray-300">
                            <Icon className="h-4 w-4 text-gray-400" />
                            <span>{dev.label}</span>
                          </span>
                          <span className="text-slate-950 dark:text-white font-mono">{dev.percent}%</span>
                        </div>
                        <div className="h-2 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div className={`h-full ${dev.color} rounded-full`} style={{ width: `${dev.percent}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-gray-50 dark:border-gray-800/60 text-center mt-4">
                  <p className="text-[10px] text-gray-400 dark:text-gray-500">
                    Calculated from the total unique IP handshakes in this session.
                  </p>
                </div>
              </div>

            </div>

            {/* Geographical Distribution & Top Traffic Sources */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Traffic Sources Table */}
              <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm">
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-4">Top Referrals & Sources</h3>
                <div className="space-y-3">
                  {analytics.trafficSources.map((source, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-50 dark:border-gray-800/40 last:border-0">
                      <span className="text-xs font-semibold text-slate-700 dark:text-gray-300 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                        <span>{source.name}</span>
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">{source.count.toLocaleString()} sessions</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Cities */}
              <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm">
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-4">Cities Logged</h3>
                <div className="space-y-3">
                  {analytics.cities.map((city, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-50 dark:border-gray-800/40 last:border-0">
                      <span className="text-xs font-semibold text-slate-700 dark:text-gray-300 flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-gray-400" />
                        <span>{city.name}</span>
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">{city.count.toLocaleString()} shoppers</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Most Viewed Products */}
              <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm">
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-4">Most Visited Products</h3>
                <div className="space-y-3.5">
                  {mostViewedProducts.map((p, idx) => (
                    <div key={p.id} className="flex items-center gap-3">
                      {/* Ranking */}
                      <span className="text-xs font-black text-gray-300 dark:text-gray-700 font-mono w-4">#{idx + 1}</span>
                      
                      {/* Image Thumbnail */}
                      <div className="w-9 h-9 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                        <img src={p.images[0]} alt={p.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                      
                      {/* Product details */}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-900 dark:text-gray-100 truncate">{p.name}</p>
                        <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium font-mono">{p.sku}</p>
                      </div>

                      {/* Views Count */}
                      <span className="text-xs font-mono font-extrabold text-brand-primary shrink-0">{p.views} views</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* SUB TAB 2: PRODUCT MANAGEMENT (CRUD) */}
        {activeSubTab === 'products' && (
          <div className="space-y-6" id="products-section">
            
            {/* Control Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="font-display font-black text-lg sm:text-xl text-slate-950 dark:text-white">
                Core Catalog ({products.length} Products Available)
              </h2>
              <button
                onClick={openAddForm}
                className="px-4 py-2.5 rounded-xl bg-brand-primary text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-brand-primary/95 hover:shadow-lg hover:shadow-brand-primary/20 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add New Product</span>
              </button>
            </div>

            {/* Catalog Grid Table */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-850/30 text-[10px] sm:text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                      <th className="py-4 px-6">Product Details</th>
                      <th className="py-4 px-6">SKU & Code</th>
                      <th className="py-4 px-6">Price</th>
                      <th className="py-4 px-6">Stock Status</th>
                      <th className="py-4 px-6">Attributes</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                    {products.map((p) => {
                      const hasDiscount = p.discountPrice && p.discountPrice < p.price;
                      return (
                        <tr key={p.id} className="hover:bg-gray-50/30 dark:hover:bg-slate-800/10 transition-colors">
                          
                          {/* Image & Title */}
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-gray-800 overflow-hidden shrink-0">
                                <img src={p.images[0]} alt={p.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                              </div>
                              <div className="min-w-0">
                                <h4 className="font-bold text-slate-900 dark:text-gray-100 text-sm truncate max-w-xs">{p.name}</h4>
                                <span className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider">{p.category}</span>
                              </div>
                            </div>
                          </td>

                          {/* SKU */}
                          <td className="py-4 px-6 font-mono text-xs font-bold text-slate-700 dark:text-gray-400">
                            {p.sku}
                          </td>

                          {/* Price Details */}
                          <td className="py-4 px-6">
                            <div className="flex flex-col text-xs">
                              {hasDiscount ? (
                                <>
                                  <span className="font-extrabold text-brand-primary">Rs. {p.discountPrice?.toLocaleString()}</span>
                                  <span className="text-[10px] text-gray-400 line-through">Rs. {p.price.toLocaleString()}</span>
                                </>
                              ) : (
                                <span className="font-bold text-slate-900 dark:text-gray-200">Rs. {p.price.toLocaleString()}</span>
                              )}
                            </div>
                          </td>

                          {/* Stock Count */}
                          <td className="py-4 px-6">
                            <div className="flex flex-col">
                              <span className="text-xs font-extrabold text-slate-800 dark:text-gray-200">{p.stock} units</span>
                              <span className={`text-[9px] font-black uppercase tracking-wider ${
                                p.stock === 0 
                                  ? 'text-red-500' 
                                  : p.stock <= 5 
                                    ? 'text-amber-500 animate-pulse' 
                                    : 'text-emerald-500'
                              }`}>{p.status}</span>
                            </div>
                          </td>

                          {/* Attribute Badges */}
                          <td className="py-4 px-6">
                            <div className="flex flex-wrap gap-1">
                              {p.isFeatured && (
                                <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-brand-primary/10 text-brand-primary">
                                  Featured
                                </span>
                              )}
                              {p.isBestSeller && (
                                <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-brand-highlight/10 text-brand-highlight">
                                  Best
                                </span>
                              )}
                              {p.isNewArrival && (
                                <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase bg-brand-secondary/10 text-slate-700 dark:text-brand-secondary">
                                  New
                                </span>
                              )}
                            </div>
                          </td>

                          {/* CRUD Actions */}
                          <td className="py-4 px-6 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => openEditForm(p)}
                                className="p-2 rounded-lg text-gray-500 hover:text-brand-primary hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                title="Edit Product details"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p.id)}
                                className="p-2 rounded-lg text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                                title="Delete Product"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>

                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Add / Edit Form Modal Dialog */}
            {isAddingNew && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
                <div className="absolute inset-0" onClick={() => setIsAddingNew(false)} />
                <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-6 md:p-8 z-10 overflow-y-auto max-h-[90vh]">
                  
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4 mb-6">
                    <h3 className="font-display font-black text-lg sm:text-xl text-slate-950 dark:text-white">
                      {editingProduct ? 'Edit Babu Collection Product' : 'Add New Premium Product'}
                    </h3>
                    <button onClick={() => setIsAddingNew(false)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 transition-all cursor-pointer">
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveProduct} className="space-y-6">
                    
                    {/* Basic info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Product Name</label>
                        <input
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="e.g. Handmade Leather Peshawari Chappal"
                          className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">SKU Code</label>
                        <input
                          type="text"
                          required
                          value={formSku}
                          onChange={(e) => setFormSku(e.target.value)}
                          className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                        />
                      </div>

                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Product Description</label>
                      <textarea
                        required
                        value={formDesc}
                        onChange={(e) => setFormDesc(e.target.value)}
                        placeholder="Write a high-end description of material, stitch, sizing, and details..."
                        rows={3}
                        className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                      />
                    </div>

                    {/* Financial details & category */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Retail Price (Rs.)</label>
                        <input
                          type="number"
                          required
                          value={formPrice}
                          onChange={(e) => setFormPrice(Number(e.target.value))}
                          className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Discount Price (Rs.)</label>
                        <input
                          type="number"
                          value={formDiscPrice}
                          onChange={(e) => setFormDiscPrice(e.target.value)}
                          placeholder="Leave empty for retail"
                          className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Product Category</label>
                        <select
                          value={formCategory}
                          onChange={(e) => setFormCategory(e.target.value)}
                          className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                        >
                          {CATEGORIES_LIST.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>

                    </div>

                    {/* Stock, Brand, Status */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Stock Quantity</label>
                        <input
                          type="number"
                          required
                          value={formStock}
                          onChange={(e) => setFormStock(Number(e.target.value))}
                          className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Brand Name</label>
                        <input
                          type="text"
                          required
                          value={formBrand}
                          onChange={(e) => setFormBrand(e.target.value)}
                          className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Initial Status</label>
                        <select
                          value={formStatus}
                          onChange={(e) => setFormStatus(e.target.value as any)}
                          className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                        >
                          <option value="In Stock">In Stock</option>
                          <option value="Low Stock">Low Stock</option>
                          <option value="Out of Stock">Out of Stock</option>
                        </select>
                      </div>

                    </div>

                    {/* Multi Image Upload / URL entries */}
                    <div className="space-y-4 border-t border-gray-100 dark:border-gray-800 pt-5">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Upload Multiple Product Images</h4>
                        <button
                          type="button"
                          onClick={handleAddImageUrlField}
                          className="text-xs font-bold text-brand-primary hover:underline flex items-center gap-0.5"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add URL Field</span>
                        </button>
                      </div>

                      {/* File Upload Selector */}
                      <div className="border border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-4 bg-gray-50/50 dark:bg-gray-900 text-center">
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handleImageFileChange}
                          className="hidden"
                          id="admin-image-file-picker"
                        />
                        <label htmlFor="admin-image-file-picker" className="cursor-pointer group flex flex-col items-center gap-1">
                          <ImageIcon className="h-7 w-7 text-gray-400 group-hover:text-brand-primary transition-colors" />
                          <span className="text-xs font-bold text-slate-700 dark:text-gray-300">Drag & Drop or Choose Local Image Files</span>
                          <span className="text-[10px] text-gray-400">Multiple image uploads supported simultaneously.</span>
                        </label>
                      </div>

                      {/* URL input listings */}
                      <div className="space-y-2">
                        {formImages.map((imgUrl, index) => (
                          <div key={index} className="flex gap-2 items-center">
                            <span className="text-[11px] font-bold text-gray-400 font-mono w-4">#{index+1}</span>
                            <input
                              type="text"
                              value={imgUrl}
                              onChange={(e) => handleImageUrlChange(index, e.target.value)}
                              placeholder="Paste Unsplash or static image URL link"
                              className="flex-1 h-9 px-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-850 text-xs focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary"
                            />
                            {imgUrl.trim() !== '' && (
                              <div className="w-9 h-9 rounded bg-gray-100 overflow-hidden border border-gray-100 shrink-0">
                                <img src={imgUrl} alt="Preview" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={() => handleRemoveImageField(index)}
                              className="p-1 text-gray-400 hover:text-red-500"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Site toggles (Featured, Best, New) */}
                    <div className="border-t border-gray-100 dark:border-gray-800 pt-5">
                      <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider mb-4">Storefront Classifications</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        
                        <div className="flex items-center justify-between p-3 border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-850 rounded-xl">
                          <span className="text-xs font-bold text-slate-700 dark:text-gray-300">Featured Product</span>
                          <button
                            type="button"
                            onClick={() => setFormIsFeatured(!formIsFeatured)}
                            className="text-brand-primary"
                          >
                            {formIsFeatured ? <ToggleRight className="h-8 w-8" /> : <ToggleLeft className="h-8 w-8 text-gray-300" />}
                          </button>
                        </div>

                        <div className="flex items-center justify-between p-3 border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-850 rounded-xl">
                          <span className="text-xs font-bold text-slate-700 dark:text-gray-300">Best Seller</span>
                          <button
                            type="button"
                            onClick={() => setFormIsBestSeller(!formIsBestSeller)}
                            className="text-brand-primary"
                          >
                            {formIsBestSeller ? <ToggleRight className="h-8 w-8" /> : <ToggleLeft className="h-8 w-8 text-gray-300" />}
                          </button>
                        </div>

                        <div className="flex items-center justify-between p-3 border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-850 rounded-xl">
                          <span className="text-xs font-bold text-slate-700 dark:text-gray-300">New Arrival</span>
                          <button
                            type="button"
                            onClick={() => setFormIsNewArrival(!formIsNewArrival)}
                            className="text-brand-primary"
                          >
                            {formIsNewArrival ? <ToggleRight className="h-8 w-8" /> : <ToggleLeft className="h-8 w-8 text-gray-300" />}
                          </button>
                        </div>

                      </div>
                    </div>

                    {/* Actions */}
                    <div className="border-t border-gray-100 dark:border-gray-800 pt-5 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setIsAddingNew(false)}
                        className="px-5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-bold text-gray-500 hover:bg-gray-50 hover:text-slate-700 dark:hover:bg-gray-800 dark:hover:text-gray-200 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-brand-primary text-white font-bold text-xs hover:bg-brand-primary/95 cursor-pointer flex items-center gap-1.5"
                      >
                        <Check className="h-4 w-4" />
                        <span>{editingProduct ? 'Update Product' : 'Add Product'}</span>
                      </button>
                    </div>

                  </form>
                </div>
              </div>
            )}

          </div>
        )}

        {/* SUB TAB 3: INVENTORY MANAGEMENT */}
        {activeSubTab === 'inventory' && (
          <div className="space-y-6" id="inventory-section">
            <h2 className="font-display font-black text-lg sm:text-xl text-slate-950 dark:text-white">
              Sellers Inventory Log & Status Controls
            </h2>

            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-850/30 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                    <th className="py-4 px-6">Product Item</th>
                    <th className="py-4 px-6">SKU Code</th>
                    <th className="py-4 px-6">Current Stock</th>
                    <th className="py-4 px-6">Adjust Stock (Single-Click)</th>
                    <th className="py-4 px-6">Status Tag</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800/40">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50/20 dark:hover:bg-slate-800/10">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded bg-gray-100 overflow-hidden shrink-0">
                            <img src={p.images[0]} alt={p.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                          </div>
                          <span className="font-bold text-slate-900 dark:text-gray-200 text-sm line-clamp-1">{p.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-mono text-xs font-bold text-slate-600 dark:text-gray-400">{p.sku}</td>
                      <td className="py-4 px-6">
                        <span className="font-mono font-black text-slate-900 dark:text-white text-sm">{p.stock} Units</span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => adjustStock(p.id, -1)}
                            className="w-8 h-8 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-brand-primary hover:text-brand-primary flex items-center justify-center font-bold text-xs"
                            title="Subtract 1 Stock Unit"
                          >
                            -
                          </button>
                          <button
                            onClick={() => adjustStock(p.id, 1)}
                            className="w-8 h-8 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-brand-primary hover:text-brand-primary flex items-center justify-center font-bold text-xs"
                            title="Add 1 Stock Unit"
                          >
                            +
                          </button>
                          <button
                            onClick={() => adjustStock(p.id, 10)}
                            className="px-2 h-8 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-brand-primary hover:text-brand-primary flex items-center justify-center font-bold text-[10px]"
                            title="Restock 10 Units"
                          >
                            +10
                          </button>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                          p.stock === 0 
                            ? 'bg-red-50 text-red-500 border border-red-100 dark:bg-red-950/20 dark:border-red-900/20' 
                            : p.stock <= 5 
                              ? 'bg-amber-50 text-amber-500 border border-amber-100 animate-pulse dark:bg-amber-950/20 dark:border-amber-900/20' 
                              : 'bg-emerald-50 text-emerald-500 border border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/20'
                        }`}>{p.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SUB TAB 4: HOMEPAGE BANNERS */}
        {activeSubTab === 'banners' && (
          <div className="space-y-6" id="banners-section">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="font-display font-black text-lg sm:text-xl text-slate-950 dark:text-white">
                Homepage Hero Slides Slider Manager
              </h2>
              <button
                onClick={openBannerAdd}
                className="px-4 py-2.5 rounded-xl bg-brand-primary text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-brand-primary/95 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Create New Banner</span>
              </button>
            </div>

            {/* List Banners */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {banners.map((b) => (
                <div key={b.id} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">
                  <div className="relative h-40 bg-gray-100 overflow-hidden">
                    <img src={b.imageUrl} alt={b.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    <div className="absolute top-3 right-3">
                      <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider ${
                        b.isActive ? 'bg-emerald-500 text-white shadow-sm' : 'bg-gray-400 text-white'
                      }`}>
                        {b.isActive ? 'Active Slide' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] text-brand-primary font-black uppercase tracking-widest">{b.link} collection linked</span>
                      <h4 className="font-display font-extrabold text-slate-900 dark:text-white text-base mt-1 line-clamp-1">{b.title}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">{b.subtitle}</p>
                    </div>
                    
                    <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-gray-50 dark:border-gray-800">
                      <button
                        onClick={() => openBannerEdit(b)}
                        className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-800 text-xs font-bold hover:text-brand-primary text-slate-600 dark:text-gray-400 flex items-center gap-1 cursor-pointer"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteBanner(b.id)}
                        className="px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-800 text-xs font-bold hover:text-red-500 text-slate-600 dark:text-gray-400 flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Banner Add / Edit Modal */}
            {isAddingBanner && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
                <div className="absolute inset-0" onClick={() => setIsAddingBanner(false)} />
                <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 z-10 shadow-2xl">
                  
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4 mb-6">
                    <h3 className="font-display font-black text-lg text-slate-950 dark:text-white">
                      {editingBanner ? 'Modify Banner Slide' : 'Design New Banner Slide'}
                    </h3>
                    <button onClick={() => setIsAddingBanner(false)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 cursor-pointer">
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveBanner} className="space-y-4">
                    
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Banner Display Title</label>
                      <input
                        type="text"
                        required
                        value={bannerTitle}
                        onChange={(e) => setBannerTitle(e.target.value)}
                        placeholder="e.g. Signature Oud Fragrance Festival"
                        className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Banner Subtitle / Description</label>
                      <textarea
                        required
                        value={bannerSubtitle}
                        onChange={(e) => setBannerSubtitle(e.target.value)}
                        placeholder="Write dynamic sales copywriting..."
                        rows={2}
                        className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Banner Image URL</label>
                      <input
                        type="text"
                        required
                        value={bannerImg}
                        onChange={(e) => setBannerImg(e.target.value)}
                        placeholder="Paste landscape Unsplash image URL"
                        className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Explore Category Target</label>
                        <select
                          value={bannerLink}
                          onChange={(e) => setBannerLink(e.target.value)}
                          className="w-full h-10 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                        >
                          {CATEGORIES_LIST.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center justify-between p-3 border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-850 rounded-xl mt-5">
                        <span className="text-xs font-bold text-slate-700 dark:text-gray-300">Set Slide Active</span>
                        <button
                          type="button"
                          onClick={() => setBannerActive(!bannerActive)}
                          className="text-brand-primary"
                        >
                          {bannerActive ? <ToggleRight className="h-8 w-8" /> : <ToggleLeft className="h-8 w-8 text-gray-300" />}
                        </button>
                      </div>

                    </div>

                    <div className="border-t border-gray-100 dark:border-gray-800 pt-5 flex items-center justify-end gap-3 mt-4">
                      <button
                        type="button"
                        onClick={() => setIsAddingBanner(false)}
                        className="px-5 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-bold text-gray-500 hover:bg-gray-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 rounded-xl bg-brand-primary text-white font-bold text-xs hover:bg-brand-primary/95 cursor-pointer"
                      >
                        <span>{editingBanner ? 'Update Slide' : 'Create Slide'}</span>
                      </button>
                    </div>

                  </form>
                </div>
              </div>
            )}

          </div>
        )}

        {/* SUB TAB 5: DISCOUNTS & CATEGORIES */}
        {activeSubTab === 'discounts' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="discounts-section">
            
            {/* Discount Management Card */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
              <div className="space-y-1">
                <div className="p-2 w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-2">
                  <Percent className="h-5 w-5" />
                </div>
                <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-lg">Site-Wide Campaigns & Discount Manager</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Apply a blanket percentage discount to categories instantly. Clears existing discounts automatically.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Target Category</label>
                  <select
                    value={bulkDiscountCategory}
                    onChange={(e) => setBulkDiscountCategory(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  >
                    <option value="All">All Categories ({products.length} Products)</option>
                    {CATEGORIES_LIST.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-bold text-gray-500">
                    <span className="uppercase tracking-wide">Discount Percentage</span>
                    <span className="text-brand-primary text-sm font-mono font-black">{bulkDiscountPercentage}% OFF</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="75"
                    step="5"
                    value={bulkDiscountPercentage}
                    onChange={(e) => setBulkDiscountPercentage(Number(e.target.value))}
                    className="w-full accent-brand-primary"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 font-bold font-mono">
                    <span>5%</span>
                    <span>25%</span>
                    <span>50%</span>
                    <span>75%</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={applyBulkDiscount}
                    className="flex-1 py-3 px-4 rounded-xl bg-brand-primary text-white font-bold text-xs hover:bg-brand-primary/95 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    Apply Bulk Campaign
                  </button>
                  <button
                    onClick={resetAllDiscounts}
                    className="py-3 px-4 rounded-xl border border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 text-xs font-bold transition-all cursor-pointer"
                  >
                    Remove All Discounts
                  </button>
                </div>
              </div>
            </div>

            {/* Custom Category Adding Card */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
              <div className="space-y-1">
                <div className="p-2 w-10 h-10 rounded-xl bg-brand-highlight/10 text-brand-highlight flex items-center justify-center mb-2">
                  <LayoutGrid className="h-5 w-5" />
                </div>
                <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-lg">Category Registrar</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Register new categories to catalog and link customized homepage banners.</p>
              </div>

              <form onSubmit={handleAddCategory} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Category Name</label>
                  <input
                    type="text"
                    required
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="e.g. Unstitched Lawn, Luxury Footwear..."
                    className="w-full h-11 px-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-slate-800 dark:text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-brand-highlight text-white font-bold text-xs hover:bg-brand-highlight/95 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Plus className="h-4 w-4" />
                  <span>Register Category</span>
                </button>
              </form>

              <div className="border-t border-gray-50 dark:border-gray-800 pt-4">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-2">Active Categories ({CATEGORIES_LIST.length})</span>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES_LIST.map((c, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-bold bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-750 text-slate-700 dark:text-gray-300">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
