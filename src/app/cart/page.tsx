// ============================================================
// src/app/cart/page.tsx
// ============================================================
"use client";

import useCartStore from "@/store/useCartStore";
import { useSession } from "next-auth/react";
import Link from "next/link";
import BackButton from "../components/Button";
import ReactStars from "react-stars";

export default function Cart(): React.ReactElement {
  const { cart, removeItem, addItem, decreaseItem } = useCartStore();
  const { data: session } = useSession();
  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalCount  = cart.reduce((a, b) => a + b.quantity, 0);

  return (
    <>
      <BackButton />
      <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        <h1 className="text-center text-2xl sm:text-3xl font-bold mb-2 text-gray-900">
          Your Cart
        </h1>

        {session?.user && (
          <p className="text-center text-sm text-gray-500 mb-6">
            Logged in as{" "}
            <span className="font-semibold text-indigo-600">{session.user.name}</span>
          </p>
        )}

        <div className="flex flex-col lg:flex-row gap-8">

          {/* Items list */}
          <div className="flex-1 space-y-5">
            {cart.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border shadow-sm">
                <svg
                  className="mx-auto h-14 w-14 text-gray-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <h3 className="mt-3 text-base font-semibold text-gray-700">Your cart is empty</h3>
                <p className="mt-1 text-sm text-gray-400">Add some awesome products!</p>
                <div className="mt-5">
                  <Link href="/product">
                    <button className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition">
                      Browse Products
                    </button>
                  </Link>
                </div>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="border rounded-2xl p-4 sm:p-5 shadow-sm bg-white relative"
                >
                  <button
                    onClick={() => void removeItem(item.id)}
                    className="absolute top-4 right-4 text-red-500 hover:text-red-700 text-xs sm:text-sm font-semibold transition"
                  >
                    Remove
                  </button>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full sm:w-36 h-36 object-contain rounded-xl bg-gray-50 self-center"
                    />
                    <div className="flex flex-col justify-between flex-1">
                      <div>
                        <h2 className="text-base sm:text-lg font-bold text-gray-900 pr-16">
                          {item.title}
                        </h2>
                        <p className="text-xs text-gray-400">ID: {item.id}</p>
                        <ReactStars count={5} value={item.rating} size={18} color2="#ffd700" edit={false} />
                        <p className="mt-1 text-sm text-gray-600 line-clamp-2">{item.description}</p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
                        <div className="flex items-center gap-1 bg-gray-100 border border-gray-200 rounded-lg px-1 py-1">
                          <button
                            onClick={() => void decreaseItem(item.id)}
                            className="bg-white text-orange-500 w-8 h-8 rounded-md shadow text-lg font-bold flex items-center justify-center hover:bg-gray-50"
                          >
                            −
                          </button>
                          <span className="w-8 text-center text-sm font-semibold text-gray-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => void addItem(item)}
                            className="bg-white text-orange-500 w-8 h-8 rounded-md shadow text-lg font-bold flex items-center justify-center hover:bg-gray-50"
                          >
                            +
                          </button>
                        </div>
                        <p className="text-base font-bold text-green-600">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
                        <span>🚚 {item.shippingInformation}</span>
                        <span>🛡️ {item.warrantyInformation}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Order summary sidebar */}
          {cart.length > 0 && (
            <div className="w-full lg:w-80 h-fit sticky top-20 bg-white border rounded-2xl p-5 shadow-md">
              <h2 className="text-gray-500 font-bold border-b pb-2 uppercase tracking-wide text-sm">
                Price Details
              </h2>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Price ({totalCount} items)</span>
                  <span className="font-semibold">${totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery</span>
                  <span className="text-green-600 font-semibold">FREE</span>
                </div>
                <hr />
                <div className="flex justify-between text-base font-bold text-gray-900">
                  <span>Total Amount</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
              </div>
              <Link href="/checkout">
                <button className="w-full mt-5 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-bold py-3 rounded-xl uppercase transition text-sm">
                  Proceed to Checkout
                </button>
              </Link>
              {!session && (
                <p className="text-xs text-center text-gray-400 mt-2">
                  You&apos;ll be asked to login at checkout
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
