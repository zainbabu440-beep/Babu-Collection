/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Banner } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Royal Heritage Peshawari Chappal',
    description: 'Masterfully handcrafted from premium calfskin leather with a durable double-soled tire rubber base. Features impeccable contrast stitching and an adjustable buckle strap for ultimate comfort and royal stature.',
    price: 4500,
    discountPrice: 3299,
    discountPercentage: 27,
    category: "Men's Footwear",
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600',
      'https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=600'
    ],
    stock: 24,
    sku: 'BC-M-PESH-01',
    brand: 'Babu Collection',
    status: 'In Stock',
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    views: 142,
    clicks: 18
  },
  {
    id: 'prod-2',
    name: 'Premium Egyptian Cotton Shalwar Kameez',
    description: 'Impeccably tailored unstitched suit made of authentic 100% long-staple Egyptian cotton. Breathable, crisp finish, elegant luster, and dynamic color-retention. Perfect for festive occasions and formal wear.',
    price: 6500,
    discountPrice: 4850,
    discountPercentage: 25,
    category: "Men's Wear",
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=600',
      'https://images.unsplash.com/photo-1621572574659-4530510619db?q=80&w=600',
      'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=600'
    ],
    stock: 15,
    sku: 'BC-M-SHAL-02',
    brand: 'Babu Collection Premium',
    status: 'In Stock',
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    views: 215,
    clicks: 34
  },
  {
    id: 'prod-3',
    name: 'Deves Oud Premium Attar (Concentrated Oil)',
    description: 'A rich, deep, and sensual fragrance composed of hand-picked Agarwood (Oud) chips, Cambodian rose extracts, and premium warm musk. Completely alcohol-free, providing an ultra-long-lasting projection and spiritual warmth.',
    price: 3500,
    discountPrice: 2499,
    discountPercentage: 29,
    category: "Fragrances",
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=600'
    ],
    stock: 8,
    sku: 'BC-F-OUD-03',
    brand: 'Deves Fragrances',
    status: 'Low Stock',
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    views: 310,
    clicks: 45
  },
  {
    id: 'prod-4',
    name: 'Luxury Chronograph Rose Gold Edition Watch',
    description: 'An architectural masterpiece featuring a surgical-grade stainless steel bezel, authentic Japanese quartz movement, dynamic sub-dials, and a premium textured leather strap. Highly water-resistant with a scratch-proof sapphire crystal glass face.',
    price: 12000,
    discountPrice: 8999,
    discountPercentage: 25,
    category: "Accessories",
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600',
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=600',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=600'
    ],
    stock: 5,
    sku: 'BC-A-WATCH-04',
    brand: 'Babu Signature',
    status: 'Low Stock',
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: true,
    views: 189,
    clicks: 22
  },
  {
    id: 'prod-5',
    name: 'Luxury Velvet Embroidered Festive Shawl',
    description: 'An elegant plush micro-velvet shawl embroidered meticulously along the borders in premium gold tilla work and sequence highlights. Offers a royal touch to any winter ethnic wear.',
    price: 8500,
    discountPrice: 5999,
    discountPercentage: 29,
    category: "Women's Collection",
    images: [
      'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=600',
      'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?q=80&w=600'
    ],
    stock: 12,
    sku: 'BC-W-SHAWL-05',
    brand: 'Babu Collection',
    status: 'In Stock',
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    views: 94,
    clicks: 12
  },
  {
    id: 'prod-6',
    name: 'Sartorial Grain Leather Bi-Fold Wallet',
    description: 'Handcrafted with natural full-grain textured cowhide leather. Sleek profile featuring 6 card slots, double currency compartment, and quick-access ID slider. Complete with RFID blocking safety liners.',
    price: 2500,
    discountPrice: 1699,
    discountPercentage: 32,
    category: "Accessories",
    images: [
      'https://images.unsplash.com/photo-1627124357773-41a34a652a82?q=80&w=600',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?q=80&w=600'
    ],
    stock: 45,
    sku: 'BC-A-WALL-06',
    brand: 'Babu Leatherworks',
    status: 'In Stock',
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    views: 156,
    clicks: 19
  },
  {
    id: 'prod-7',
    name: 'Premium Embroidered Unstitched Lawn Suit',
    description: 'Breathtaking 3-piece designer unstitched suit featuring a fully embroidered premium lawn shirt front, a silk-chiffon printed digital dupatta, and dyed cambric trousers. Perfect for summer grandeur.',
    price: 7500,
    discountPrice: 5499,
    discountPercentage: 27,
    category: "Women's Collection",
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600'
    ],
    stock: 18,
    sku: 'BC-W-SUIT-07',
    brand: 'Babu Collection',
    status: 'In Stock',
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    views: 284,
    clicks: 41
  },
  {
    id: 'prod-8',
    name: 'Classic Gold Aviator Polarized Sunglasses',
    description: 'Timeless tear-drop design with highly durable polished double-bridge gold frames, adjustable silicone pads, and premium polarized dark green composite lenses offering complete UV400 shield.',
    price: 3200,
    discountPrice: 2199,
    discountPercentage: 31,
    category: "Accessories",
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600'
    ],
    stock: 0,
    sku: 'BC-A-SUN-08',
    brand: 'Babu Signature',
    status: 'Out of Stock',
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
    views: 75,
    clicks: 5
  }
];

export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'banner-1',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
    title: 'Eid Special Heritage Collection',
    subtitle: 'Experience royal hand-stitched Peshawari Chappals and premium cotton Shalwar Kameez with exclusive launches.',
    link: "Men's Wear",
    isActive: true
  },
  {
    id: 'banner-2',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop',
    title: 'The Signature Oud & Fragrance Festival',
    subtitle: 'Elevate your presence with concentrated pure attars and spiritual luxury scents up to 30% off.',
    link: 'Fragrances',
    isActive: true
  },
  {
    id: 'banner-3',
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop',
    title: 'Women’s Summer Grandeur Lawn 2026',
    subtitle: 'Adorn yourself in magnificent handcrafted embroidered patterns and exquisite silk chiffon prints.',
    link: "Women's Collection",
    isActive: true
  }
];

export const CATEGORIES_LIST = [
  "Men's Wear",
  "Men's Footwear",
  "Women's Collection",
  "Fragrances",
  "Accessories"
];
