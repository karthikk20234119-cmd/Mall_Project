// ─── Property Types ─────────────────────────────────────────────
export interface Property {
  name: string;
  tagline: string;
  location: string;
  city: string;
  state: string;
  gla: number;
  glaUnit: string;
  annualVisitors: string;
  parkingSpaces: number;
  totalTenants: number;
  diningOptions: number;
  entertainmentPct: number;
  retailPct: number;
  yearOpened: number;
  owner: string;
  heroHeadline: string;
  heroSubheadline: string;
}

// ─── Stat Counter Types ─────────────────────────────────────────
export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  description?: string;
  icon?: string;
}

// ─── Demographics ───────────────────────────────────────────────
export interface DemographicRing {
  radius: string;
  population: string;
  medianHHI: string;
  description: string;
}

export interface TransportAccess {
  mode: string;
  icon: string;
  detail: string;
  distance?: string;
}

// ─── Tenant Types ───────────────────────────────────────────────
export type TenantCategory = 'luxury' | 'mid-tier' | 'fnb' | 'entertainment' | 'wellness';

export interface Tenant {
  name: string;
  category: TenantCategory;
  featured?: boolean;
  description?: string;
  logoPlaceholder?: string;
}

export interface TenantCategoryBreakdown {
  category: string;
  percentage: number;
  color: string;
}

// ─── Attraction Types ───────────────────────────────────────────
export interface Attraction {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stats: AttractionStat[];
  highlights: string[];
  icon: string;
  colorAccent: string;
}

export interface AttractionStat {
  label: string;
  value: string;
}

// ─── Dining Types ───────────────────────────────────────────────
export type DiningCategory = 'fine-dining' | 'casual' | 'fast-casual' | 'bar-lounge' | 'dessert' | 'international';

export interface Restaurant {
  name: string;
  category: DiningCategory;
  description: string;
  cuisine?: string;
  priceRange?: string;
}

// ─── Event Types ────────────────────────────────────────────────
export interface VenueEvent {
  name: string;
  brand: string;
  type: string;
  description?: string;
}

export interface VenueCapacity {
  venue: string;
  capacity: string;
  sqft?: string;
  features: string[];
}

// ─── Form Types ─────────────────────────────────────────────────
export interface BookingFormData {
  name: string;
  email: string;
  company: string;
  eventType: string;
  expectedAttendance: string;
  preferredDate: string;
  message: string;
}

// ─── Navigation Types ───────────────────────────────────────────
export interface NavItem {
  id: string;
  label: string;
  href: string;
}
