import type { Timestamp } from 'firebase/firestore';

export type Product = {
  id: string; // This will be the document ID (slug)
  name: string;
  slug: string;
  description: string;
  price: number;
  images: { id: string; url: string; alt: string; hint: string }[];
  sizes: string[];
  colors: string[];
  category: string;
};

export type Category = {
  id: string; // This will be the document ID
  name: string;
  slug: string;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: { url: string; alt: string };
  size: string;
  color: string;
};

export type Order = {
  id: string;
  customerName: string;
  total: number;
  status: 'En attente' | 'Expédiée' | 'Livrée' | 'Annulée';
  date: string;
  items: number;
};

export type UserProfile = {
  uid: string;
  email: string;
  name?: string;
  role: 'client' | 'admin';
  createdAt: Timestamp;
};
