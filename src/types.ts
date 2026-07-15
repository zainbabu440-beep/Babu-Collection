/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  discountPercentage?: number;
  category: string;
  images: string[];
  stock: number;
  sku: string;
  brand: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  isFeatured: boolean;
  isBestSeller: boolean;
  isNewArrival: boolean;
  views: number;
  clicks: number;
}

export interface Banner {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  link: string;
  isActive: boolean;
}

export interface TrafficSource {
  name: string;
  count: number;
}

export interface CountryData {
  name: string;
  count: number;
}

export interface CityData {
  name: string;
  count: number;
}

export interface DeviceData {
  desktop: number;
  mobile: number;
  tablet: number;
}

export interface ChartDataPoint {
  label: string;
  count: number;
}

export interface AnalyticsData {
  totalVisitors: number;
  uniqueVisitors: number;
  returningVisitors: number;
  todayVisitors: number;
  weeklyVisitors: number;
  monthlyVisitors: number;
  averageTime: number; // in seconds
  bounceRate: number; // percentage
  clicks: number; // total Buy Now clicks
  trafficSources: TrafficSource[];
  countries: CountryData[];
  cities: CityData[];
  devices: DeviceData;
  activeVisitors: number;
  dailyTraffic: ChartDataPoint[];
  weeklyTraffic: ChartDataPoint[];
  monthlyTraffic: ChartDataPoint[];
}
