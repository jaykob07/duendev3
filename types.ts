export interface Product {
  id: string;
  name: string;
  reference: string;
  price: number;
  imageUrl: string;
  features: string;
  category?: string;
}

export type ViewState = 'gallery' | 'login' | 'admin';

export interface User {
  username: string;
  role: 'admin' | 'user';
}