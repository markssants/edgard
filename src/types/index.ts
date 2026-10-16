export interface ServiceItem {
  id: string;
  title: string;
  category: 'hardware' | 'software' | 'maintenance' | 'vendas';
  icon: string;
  description: string;
  highlights: string[];
  whatsappMessage: string;
}

export interface ProductTier {
  id: string;
  brand: 'Apple' | 'Samsung' | 'Xiaomi' | 'Outros';
  title: string;
  subtitle: string;
  storageOptions: string[];
  conditions: string[];
  highlights: string[];
  tag: string;
  imageAlt: string;
  accentColor: string;
}

export interface TimelineStep {
  step: string;
  title: string;
  description: string;
  detail: string;
  icon: string;
}

export interface DifferentialItem {
  title: string;
  description: string;
  badge: string;
  icon: string;
}
