/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShoppingCart, Eye, Tag, AlertTriangle } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onBuyNow: (product: Product, e: any) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails, onBuyNow }) => {
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;

  // Render original price and discount details
  const displayPrice = hasDiscount ? product.discountPrice : product.price;
  const originalPrice = product.price;

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={() => onViewDetails(product)}
      className="group relative flex flex-col h-full bg-white dark:bg-slate-900 border border-gray-50 dark:border-gray-800/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-150/50 dark:hover:shadow-none hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-square w-full bg-gray-50 dark:bg-slate-950 overflow-hidden shrink-0">
        <img
          src={product.images[0]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {hasDiscount && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold text-white bg-brand-primary flex items-center gap-1 shadow-sm">
              <Tag className="h-3 w-3" />
              <span>{product.discountPercentage || Math.round((1 - (product.discountPrice! / product.price)) * 100)}% OFF</span>
            </span>
          )}
          {product.isFeatured && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold text-white bg-brand-highlight shadow-sm">
              Featured
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold text-gray-900 bg-brand-secondary shadow-sm">
              New
            </span>
          )}
        </div>

        {/* Stock Status Badge */}
        <div className="absolute top-3 right-3 z-10">
          {isOutOfStock ? (
            <span className="px-2 py-1 rounded-full text-[9px] font-bold text-white bg-red-600 dark:bg-red-700 uppercase tracking-wider shadow-sm">
              Sold Out
            </span>
          ) : isLowStock ? (
            <span className="px-2 py-1 rounded-full text-[9px] font-bold text-white bg-brand-secondary dark:bg-amber-600 uppercase tracking-wider flex items-center gap-1 shadow-sm animate-pulse">
              <AlertTriangle className="h-2.5 w-2.5" />
              <span>Only {product.stock} Left</span>
            </span>
          ) : (
            <span className="px-2 py-1 rounded-full text-[9px] font-bold text-white bg-brand-accent dark:bg-emerald-700 uppercase tracking-wider shadow-sm">
              In Stock
            </span>
          )}
        </div>

        {/* Quick View Button on Hover */}
        <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
            className="px-4 py-2 rounded-xl bg-white/95 text-slate-800 font-bold text-xs flex items-center gap-1.5 hover:bg-white hover:scale-105 transition-all shadow-md backdrop-blur-sm cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5 text-brand-primary" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        {/* Category & Brand */}
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide mb-1.5">
          <span className="text-brand-highlight">{product.category}</span>
          <span className="text-gray-400 dark:text-gray-500 font-semibold">{product.brand}</span>
        </div>

        {/* Product Name */}
        <h3 className="font-display font-extrabold text-slate-900 dark:text-gray-100 text-sm sm:text-base group-hover:text-brand-primary transition-colors line-clamp-1 mb-1">
          {product.name}
        </h3>

        {/* Product Description */}
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed mb-4 flex-1">
          {product.description}
        </p>

        {/* Price Section */}
        <div className="flex items-baseline gap-2 mb-4 shrink-0">
          <span className="font-display font-black text-brand-primary text-base sm:text-lg">
            Rs. {displayPrice?.toLocaleString()}
          </span>
          {hasDiscount && (
            <span className="text-xs text-gray-400 dark:text-gray-500 line-through font-medium">
              Rs. {originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Action Button */}
        <button
          onClick={(e) => onBuyNow(product, e)}
          disabled={isOutOfStock}
          className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
            isOutOfStock
              ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
              : 'bg-brand-accent hover:bg-brand-accent/95 text-white shadow-lg shadow-green-100/60 dark:shadow-none hover:shadow-xl hover:shadow-green-200/50 hover:-translate-y-0.5 active:translate-y-0'
          }`}
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          <span>{isOutOfStock ? 'Sold Out' : 'Order via WhatsApp'}</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
