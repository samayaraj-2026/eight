// ============================================================
// src/types/index.ts  — shared TypeScript types for the project
// ============================================================

// ── Product ──────────────────────────────────────────────────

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

// ── Cart ─────────────────────────────────────────────────────

export interface CartItem extends Product {
  quantity: number;
}

// ── Shoe card (About page) ────────────────────────────────────

export interface ShoeCard {
  img: string;
  name: string;
  type: string;
  price: string;
}

// ── Nav link ─────────────────────────────────────────────────

export interface NavLink {
  href: string;
  label: string;
}

// ── Auth (next-auth augmentation) ────────────────────────────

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
