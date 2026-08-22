export interface Project {
  id: string;
  title: string;
  category: 'gate' | 'staircase' | 'vehicle' | 'structural' | 'custom';
  image: string;
  thumbnail: string;
  summary: string;
  description: string;
  client?: string;
  location: string;
  material: string;
  completionTime: string;
  warranty: string;
  additionalImages?: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  features: string[];
}

export interface QuoteFormData {
  name: string;
  phone: string;
  service: string;
  message: string;
  estimatedSize?: string;
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
