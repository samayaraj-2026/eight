// ============================================================
// src/app/product/page.tsx
// ============================================================
"use client";

import ProductCard from "../components/ProductCard";
import { useState, useEffect } from "react";
import { Product } from "@/types";

export async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch("/api/product");
    const data = await response.json() as { products: Product[] };
    return data.products;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return [];
  }
}

export default function ProductList(): React.ReactElement {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading]   = useState<boolean>(true);

  useEffect(() => {
    void getProducts().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64 py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
        <p className="ml-4 text-lg font-medium text-gray-600">Loading Products…</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-center font-bold text-2xl sm:text-3xl mb-8 text-gray-900">
        Our Products
      </h1>
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
