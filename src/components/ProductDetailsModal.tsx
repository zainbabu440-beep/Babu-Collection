/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import {
  X, ShoppingCart, ShieldAlert, Sparkles, Truck, RefreshCw,
  MessageSquare, ChevronLeft, ChevronRight, Share2, Heart, Star
} from 'lucide-react';
import { Product } from '../types';

interface ProductDetailsModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onBuyNowDirect: (product: Product, quantity: number) => void;
  relatedProducts: Product[];
  onSelectRelated: (product: Product) => void;
}

export default function ProductDetailsModal({
  product,
  isOpen,
  onClose,
  onBuyNowDirect,
  relatedProducts,
  onSelectRelated,
}: ProductDetailsModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showShareNotification, setShowShareNotification] = useState(false);

  if (!isOpen || !product) return null;

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const activePrice = hasDiscount ? product.discountPrice! : product.price;

  const handleShareClick = () => {
    // Copy fake link
    const dummyUrl = `${window.location.origin}/product/${product.id}`;
    navigator.clipboard.writeText(dummyUrl).then(() => {
      setShowShareNotification(true);
      setTimeout(() => setShowShareNotification(false), 2000);
    });
  };

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % product.images.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm" id="product-details-modal">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-2xl z-10 overflow-y-auto max-h-[92vh] flex flex-col no-scrollbar">
        {/* Modal Scrollable Content */}
        <div className="p-5 sm:p-8">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 hover:text-slate-700 dark:hover:text-gray-100 transition-colors z-20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Main Layout Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Left: Product Images Gallery */}
            <div className="space-y-4">
              
              {/* Primary Image Viewer */}
              <div className="relative aspect-square w-full rounded-2xl bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-gray-850 overflow-hidden group/gallery">
                <img
                  src={product.images[activeImageIdx]}
                  alt={`${product.name} - View ${activeImageIdx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-all duration-300"
                />

                {/* Left/Right controls for multiple images */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 hover:bg-white hover:scale-110 shadow text-slate-700 dark:text-gray-100 transition-all opacity-0 group-hover/gallery:opacity-100 cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 hover:bg-white hover:scale-110 shadow text-slate-700 dark:text-gray-100 transition-all opacity-0 group-hover/gallery:opacity-100 cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                {/* Tag Overlay */}
                {hasDiscount && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-brand-primary text-white text-xs font-black rounded-lg shadow-sm">
                    {product.discountPercentage || Math.round((1 - (product.discountPrice! / product.price)) * 100)}% OFF
                  </span>
                )}
              </div>

              {/* Thumbnails Grid */}
              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto py-1 no-scrollbar">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gray-50 dark:bg-slate-950 border overflow-hidden shrink-0 transition-all cursor-pointer ${
                        idx === activeImageIdx
                          ? 'border-brand-primary ring-2 ring-brand-primary/10'
                          : 'border-gray-100 dark:border-gray-800 hover:border-brand-primary/50'
                      }`}
                    >
                      <img src={img} alt="Thumbnail preview" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

            </div>

            {/* Right: Product Details Panel */}
            <div className="flex flex-col justify-between space-y-6">
              
              {/* Product Header */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-brand-primary bg-brand-primary/5 rounded-md">
                    {product.category}
                  </span>
                  <span className="text-xs font-bold text-gray-400">
                    SKU: {product.sku}
                  </span>
                </div>

                <h1 className="font-display font-black text-slate-900 dark:text-white text-xl sm:text-2xl lg:text-3xl tracking-tight leading-tight">
                  {product.name}
                </h1>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400" />
                    <Star className="h-4 w-4 fill-amber-400/20" />
                  </div>
                  <span className="text-xs text-gray-500 font-bold dark:text-gray-400">4.8 (34 customer reviews)</span>
                </div>
              </div>

              {/* Price & Discounts Block */}
              <div className="bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-gray-850 p-4 rounded-2xl flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block leading-none">Best Selling Retail Price</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-black text-slate-950 dark:text-white text-xl sm:text-2xl">
                      Rs. {activePrice.toLocaleString()}
                    </span>
                    {hasDiscount && (
                      <span className="text-sm text-gray-400 line-through font-medium">
                        Rs. {product.price.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                {hasDiscount && (
                  <div className="px-3 py-1.5 rounded-xl bg-brand-primary/10 text-brand-primary border border-brand-primary/20 text-xs font-bold shrink-0">
                    Save Rs. {(product.price - product.discountPrice!).toLocaleString()} ({product.discountPercentage}% off)
                  </div>
                )}
              </div>

              {/* Product Specifications Description */}
              <div className="space-y-2">
                <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Product Highlights</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Brand Registrar */}
              <div className="grid grid-cols-2 gap-4 text-xs py-3 border-y border-gray-100 dark:border-gray-800">
                <div>
                  <span className="text-gray-400 block font-medium">Authentic Brand</span>
                  <strong className="text-slate-800 dark:text-gray-200">{product.brand}</strong>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Availability</span>
                  {isOutOfStock ? (
                    <strong className="text-red-500">Out of Stock</strong>
                  ) : isLowStock ? (
                    <strong className="text-amber-500 animate-pulse">Low Stock ({product.stock} left)</strong>
                  ) : (
                    <strong className="text-emerald-500">In Stock (Dispatching in 24h)</strong>
                  )}
                </div>
              </div>

              {/* Customer Actions: Qty Selector and Buy button */}
              <div className="space-y-4">
                {!isOutOfStock && (
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider shrink-0">Select Quantity</span>
                    <div className="flex items-center rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden bg-gray-50 dark:bg-gray-800">
                      <button
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="px-3 py-2 text-slate-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 font-bold transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 text-sm font-black font-mono text-slate-900 dark:text-white">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                        className="px-3 py-2 text-slate-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 font-bold transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-xs text-gray-400 font-medium font-mono">
                      (Total: Rs. {(activePrice * quantity).toLocaleString()})
                    </span>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => onBuyNowDirect(product, quantity)}
                    disabled={isOutOfStock}
                    className={`flex-1 py-3.5 px-6 rounded-2xl text-sm font-bold tracking-wide flex items-center justify-center gap-2 cursor-pointer transition-all ${
                      isOutOfStock
                        ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-brand-primary to-brand-primary/95 hover:from-brand-primary/95 hover:to-brand-primary text-white hover:shadow-xl hover:shadow-brand-primary/10 hover:-translate-y-0.5 active:translate-y-0'
                    }`}
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <span>{isOutOfStock ? 'Sold Out / Booking Closed' : 'Place Order via WhatsApp'}</span>
                  </button>

                  {/* Favorite & Share buttons */}
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                      isFavorite 
                        ? 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/30 text-red-500' 
                        : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-400'
                    }`}
                    title="Add to wishlist"
                  >
                    <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500' : ''}`} />
                  </button>
                  <button
                    onClick={handleShareClick}
                    className="p-3.5 rounded-2xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-400 cursor-pointer transition-all"
                    title="Copy Product Link"
                  >
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>

                {/* Share Notification Alert */}
                {showShareNotification && (
                  <div className="text-center py-1.5 px-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold animate-pulse">
                    Product share link copied to clipboard!
                  </div>
                )}
              </div>

              {/* Secure checkout info */}
              <div className="bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100/50 dark:border-emerald-900/10 rounded-2xl p-4 space-y-2 text-xs">
                <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider">
                  <Sparkles className="h-4 w-4" />
                  <span>Premium Store Assurance</span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                  Once clicked, WhatsApp will open with the prefilled message containing your SKU. Zain will confirm shipping information, bank transfer details, or Cash on Delivery.
                </p>
                <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] text-gray-400 font-medium font-sans">
                  <div className="flex items-center gap-1">
                    <Truck className="h-3.5 w-3.5 text-brand-primary" />
                    <span>Free Home Delivery (Rs 5k+)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <RefreshCw className="h-3.5 w-3.5 text-brand-highlight" />
                    <span>7-Day Easy Exchange</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Related Products Recommendation Slider */}
          {relatedProducts.length > 0 && (
            <div className="border-t border-gray-100 dark:border-gray-800 pt-8 mt-10 space-y-4">
              <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                You May Also Like
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {relatedProducts.map((p) => {
                  const rPrice = p.discountPrice || p.price;
                  return (
                    <div
                      key={p.id}
                      onClick={() => {
                        onSelectRelated(p);
                        setActiveImageIdx(0);
                        setQuantity(1);
                      }}
                      className="group cursor-pointer bg-slate-50 dark:bg-slate-950 border border-gray-50 dark:border-gray-850 p-3 rounded-2xl hover:shadow-md hover:-translate-y-0.5 transition-all"
                    >
                      <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 mb-2">
                        <img src={p.images[0]} alt={p.name} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-gray-200 line-clamp-1 truncate">{p.name}</h4>
                      <p className="text-xs font-extrabold text-brand-primary mt-1">Rs. {rPrice.toLocaleString()}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
