export interface ProductDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface ProductMeta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
  
}

export interface ProductReview {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: ProductDimensions;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: ProductReview[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: ProductMeta;
  images: string[];
  thumbnail: string;
}

export interface ProductsApiResponse {
  products: Product[];
}


export interface CartItem extends Product {
  quantity: number;
}

// ── Order System Types (Day 12) ──────────────────────────────────────────────

// Snapshot of a product at the time of purchase
export interface OrderItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  thumbnail: string;
}

// A single placed order
export interface Order {
  id: string;               // unique order id  e.g. "ORD-1716199200000"
  userId: string;           // the buyer
  items: OrderItem[];       // products purchased
  total: number;            // order grand total
  status: "pending" | "processing" | "shipped" | "delivered";
  createdAt: string;        // ISO date string
}


export interface ShoeCard {
  img: string;
  name: string;
  type: string;
  price: string;
}


export interface NavLink {
  href: string;
  label: string;
}


import { DefaultSession } from "next-auth";
import { JWT as DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id?: string;
  }
}
