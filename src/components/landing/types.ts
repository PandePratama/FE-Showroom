export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  original_price?: number;
  transmission: "Manual" | "Automatic" | "CVT" | "DCT";
  fuel: "Bensin" | "Diesel" | "Hybrid" | "Electric" | "LPG";
  mileage: number;
  location: string;
  branch_id?: number;
  images: string[];
  thumbnail: string;
  condition: "Baru" | "Bekas" | "Second";
  color?: string;
  engine_capacity?: string;
  description?: string;
  is_featured?: boolean;
  is_promoted?: boolean;
  whatsapp?: string;
  slug: string;
}

export interface Branch {
  id: number;
  name: string;
  address: string;
  phone: string;
  whatsapp: string;
  email?: string;
  image: string;
  map_url?: string;
  open_hours: string;
  close_hours: string;
  car_count: number;
  slug: string;
}

export interface SalesPerson {
  id: number;
  name: string;
  photo?: string;
  whatsapp: string;
  position: string;
}

export interface BranchFacility {
  id: number;
  name: string;
  icon?: string;
}

export interface BranchDetail extends Branch {
  headline: string;
  subheadline: string;
  banner: string;
  established_year: number;
  total_sold: number;
  total_customers: number;
  description: string;
  history: string;
  facilities: BranchFacility[];
  images: string[];
  video_url?: string;
  latitude?: number;
  longitude?: number;
  faqs: FAQItem[];
  sales: SalesPerson[];
  testimonials: Testimonial[];
  cars: Car[];
  promos: Promo[];
}

export interface Promo {
  id: number;
  title: string;
  description: string;
  image?: string;
  valid_until?: string;
  discount?: string;
  terms?: string;
  is_active: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  photo?: string;
  rating: number;
  comment: string;
  date?: string;
  car_model?: string;
}

export interface Brand {
  id: number;
  name: string;
  logo: string;
  car_count: number;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}
