export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface Project {
  id: string;
  name: string;
  category: "completed" | "ongoing";
  location: string;
  description: string;
  coverImage: string;
  images: string[]; // Album images
  completionYear: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  requirements: string;
  status: "unread" | "contacted" | "resolved";
  date: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  text: string;
  rating: number;
}

export interface SiteSettings {
  logoUrl: string;
  companyName: string;
  contactPhone: string;
  contactEmail: string;
  instagramUrl: string;
  whatsappNumber: string;
  aboutText: string;
  disclaimer: string;
  heroSlides: HeroSlide[];
  reviews: Review[];
}

export interface DatabaseSchema {
  settings: SiteSettings;
  projects: Project[];
  inquiries: Inquiry[];
  adminHash: string; // Plain-text or simple hashed string for admin auth
}
