export interface Product {
  id: string;
  name: string;
  capacity?: string;
  warranty: string;
  price?: number;
  features: string[];
  image: string;
}

export interface PricingPlan {
  id: string;
  capacity: string;
  price: string;
  details: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
}

export interface Lead {
  id: string;
  name: string;
  mobile: string;
  address: string;
  requirement: string;
  message: string;
  date: string;
  status: string;
}
