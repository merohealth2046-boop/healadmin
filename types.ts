
export interface Author {
  name: string;
  avatar: string;
  role: string;
}

export interface Post {
  id: string;
  title: string;
  summary: string;
  content: string;
  author: Author;
  date: string;
  category: string;
  tags: string[];
  imageUrl: string;
  readTime: string;
}

export interface SiteSettings {
  siteName: string;
  siteDescription: string;
  heroBannerUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  twitterUrl?: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  // WordPress Integration
  useWordPress: boolean;
  wpBaseUrl: string;
}

export enum Category {
  Operations = "Hospital Operations",
  PatientCare = "Patient Care",
  Analytics = "Analytics",
  DigitalHealth = "Digital Health",
  Policy = "Healthcare Policy"
}
