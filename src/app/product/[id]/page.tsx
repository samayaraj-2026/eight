
"use client";

import React, { useEffect, useState, use } from "react";
import BackButton from "@/app/components/Button";
import { getProducts } from "../page";
import ReactStars from "react-stars";
import useCartStore from "@/store/useCartStore";
import { Product } from "@/types";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps): React.ReactElement {
  const { id } = use(params);
  const { data: session } = useSession();
  const router = useRouter();
  
  const [products, setProducts] = useState<Product[]>([]);
  const [activeImg, setActiveImg] = useState<string | null>(null);

  const product   = products.find((item) => item.id === Number(id));
  const { addItem, decreaseItem, cart } = useCartStore();
  const cartItem  = cart.find((item) => item.id === product?.id);
  const quantity  = cartItem ? cartItem.quantity : 0;

  const handleAddItem = () => {
    if (!session) {
      router.push("/login");
      return;
    }
    if (product) {
      void addItem(product);
    }
  };

  const handleDecreaseItem = () => {
    if (!session) {
      router.push("/login");
      return;
    }
    if (product) {
      void decreaseItem(product.id);
    }
  };

  useEffect(() => {
    void getProducts().then((data) => setProducts(data));
  }, []);

  useEffect(() => {
    if (product?.thumbnail) setActiveImg(product.thumbnail);
  }, [product]);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-64 py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-blue-500" />
      </div>
    );
  }

  const allImages = product.images?.length ? product.images : [product.thumbnail];

  return (
    <>
      <BackButton />
      <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8">
        <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
          <div className="flex flex-col md:flex-row gap-6 p-4 sm:p-6">


            <div className="flex flex-col items-center gap-3 md:w-64 shrink-0">
              <img
                src={activeImg ?? product.thumbnail}
                alt={product.title}
                className="w-full max-w-xs h-56 sm:h-64 object-contain rounded-xl bg-gray-50 border"
              />
              {allImages.length > 1 && (
                <div className="flex gap-2 flex-wrap justify-center">
                  {allImages.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`thumb-${i}`}
                      onClick={() => setActiveImg(img)}
                      className={`w-14 h-14 object-contain rounded-lg border-2 cursor-pointer transition ${
                        activeImg === img
                          ? "border-indigo-500"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>


            <div className="flex-1 space-y-3">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{product.title}</h1>
                {product.discountPercentage > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shrink-0">
                    {product.discountPercentage}% OFF
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-2xl font-bold text-green-600">${product.price}</span>
                <ReactStars count={5} value={product.rating} size={20} color2="#ffd700" edit={false} />
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    product.availabilityStatus === "In Stock"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {product.availabilityStatus}
                </span>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-700">
                <p><span className="font-semibold">Brand:</span> {product.brand}</p>
                <p><span className="font-semibold">Category:</span> {product.category}</p>
                <p><span className="font-semibold">Shipping:</span> {product.shippingInformation}</p>
                <p><span className="font-semibold">Return:</span> {product.returnPolicy}</p>
                <p><span className="font-semibold">Warranty:</span> {product.warrantyInformation}</p>
                <p><span className="font-semibold">SKU:</span> {product.sku}</p>
                <p><span className="font-semibold">Tags:</span> {product.tags?.join(", ")}</p>
                <p><span className="font-semibold">Stock:</span> {product.stock}</p>
              </div>

              <div className="pt-2">
                {quantity === 0 ? (
                  <button
                    onClick={handleAddItem}
                    className="bg-yellow-500 hover:bg-yellow-600 active:bg-yellow-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition"
                  >
                    Add to Cart
                  </button>
                ) : (
                  <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 w-fit rounded-xl px-1 py-1">
                    <button
                      onClick={handleDecreaseItem}
                      className="bg-white text-orange-500 w-9 h-9 rounded-lg shadow font-bold text-lg flex items-center justify-center"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-bold">{quantity}</span>
                    <button
                      onClick={handleAddItem}
                      className="bg-white text-orange-500 w-9 h-9 rounded-lg shadow font-bold text-lg flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                )}
              </div>

              {product.reviews?.length > 0 && (
                <div className="pt-4 border-t mt-4">
                  <h3 className="font-semibold text-gray-800 mb-3">Customer Reviews</h3>
                  <div className="space-y-3">
                    {product.reviews.map((review, i) => (
                      <div key={i} className="bg-gray-50 rounded-xl p-3">
                        <div className="flex items-center justify-between flex-wrap gap-1">
                          <p className="text-sm font-semibold text-gray-800">{review.reviewerName}</p>
                          <ReactStars count={5} value={review.rating} size={14} color2="#ffd700" edit={false} />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
