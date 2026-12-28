export interface Category {
  id: number; // unique number
  name: string; // shown to visitors, e.g. "Hair"
  slug: string; // short lowercase name used in code, e.g. "hair"
}

export interface Service {
  id: number;
  category: Category; // an object with the three fields above
  name: string;
  description: string;
  price: number;
  is_from_price: boolean;
}
