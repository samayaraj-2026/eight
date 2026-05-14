"use client";

import Link from "next/link";
import useCartStore from "@/store/useCartStore";

export default function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);
  const decreaseItem = useCartStore((state) => state.decreaseItem);
  const cart = useCartStore((state) => state.cart);

  const cartItem = cart.find((item) => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col">
      <div className="p-4 flex justify-center bg-gray-50">
        <img
          src={product?.thumbnail}
          alt={product?.title}
          className="h-40 w-full object-contain"
        />
      </div>
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-gray-800 line-clamp-2 leading-snug">{product?.title}</p>
          <p className="text-base font-bold text-gray-700 mt-1">${product?.price}</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Link href={`/product/${product.id}`}>
            <button className="text-xs text-white font-semibold bg-green-500 hover:bg-green-600 px-3 py-1.5 rounded-lg transition">
              View →
            </button>
          </Link>

          {quantity === 0 ? (
            <button
              onClick={() => addItem(product)}
              className="text-xs text-white font-semibold bg-yellow-500 hover:bg-yellow-600 px-3 py-1.5 rounded-lg transition"
            >
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center bg-gray-100 border border-gray-200 rounded-lg px-1 py-0.5 gap-1">
              <button
                onClick={() => decreaseItem(product.id)}
                className="bg-white text-orange-500 w-7 h-7 rounded-md shadow text-base font-bold flex items-center justify-center"
              >−</button>
              <span className="w-5 text-center text-sm font-semibold">{quantity}</span>
              <button
                onClick={() => addItem(product)}
                className="bg-white text-orange-500 w-7 h-7 rounded-md shadow text-base font-bold flex items-center justify-center"
              >+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}