// ============================================================
// src/app/dashboard/page.tsx
// ============================================================
"use client";

import { useSession } from "next-auth/react";
import useCartStore from "@/store/useCartStore";
import Link from "next/link";
import BackButton from "../components/Button";

export default function Dashboard(): React.ReactElement {
  const { data: session } = useSession();
  const cart        = useCartStore((state) => state.cart);
  const totalItems  = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <BackButton />
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8">

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">My Dashboard</h1>

        {/* Profile */}
        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-700 mb-4">Profile Info</h2>
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <div className="w-16 h-16 bg-sky-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shrink-0">
              {session?.user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="space-y-1 text-center sm:text-left">
              <p className="text-xl font-bold text-gray-900">{session?.user?.name}</p>
              <p className="text-sm text-gray-500">{session?.user?.email}</p>
              <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                Active Account
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl border shadow-sm p-5 text-center">
            <p className="text-4xl font-bold text-sky-500">{totalItems}</p>
            <p className="text-sm text-gray-500 mt-1">Items in Cart</p>
          </div>
          <div className="bg-white rounded-2xl border shadow-sm p-5 text-center">
            <p className="text-3xl sm:text-4xl font-bold text-green-500 break-all">
              ${totalAmount.toFixed(2)}
            </p>
            <p className="text-sm text-gray-500 mt-1">Cart Total</p>
          </div>
          <div className="bg-white rounded-2xl border shadow-sm p-5 text-center xs:col-span-2 sm:col-span-1">
            <p className="text-4xl font-bold text-orange-400">#{session?.user?.id}</p>
            <p className="text-sm text-gray-500 mt-1">User ID</p>
          </div>
        </div>

        {/* Cart list */}
        <div className="bg-white rounded-2xl border shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-700 mb-4">Current Cart</h2>
          {cart.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-400 text-sm">Your cart is empty</p>
              <Link href="/product">
                <button className="mt-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition">
                  Browse Products
                </button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-12 h-12 object-contain rounded-lg bg-white shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{item.title}</p>
                    <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold text-green-600 shrink-0">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
              <div className="pt-2">
                <Link href="/cart">
                  <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-xl text-sm transition">
                    Go to Cart →
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
