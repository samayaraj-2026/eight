"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import BackButton from "../components/Button";
import { Order } from "@/types";

// ── Status badge colors ───────────────────────────────────────────────────────
const STATUS_STYLES: Record<Order["status"], string> = {
  pending:    "bg-yellow-100 text-yellow-700 border-yellow-300",
  processing: "bg-blue-100   text-blue-700   border-blue-300",
  shipped:    "bg-purple-100 text-purple-700 border-purple-300",
  delivered:  "bg-green-100  text-green-700  border-green-300",
};

// ── Status badge icon (emoji) ─────────────────────────────────────────────────
const STATUS_ICON: Record<Order["status"], string> = {
  pending:    "🕐",
  processing: "⚙️",
  shipped:    "🚚",
  delivered:  "✅",
};

export default function OrdersPage(): React.ReactElement {
  const { data: session, status } = useSession();

  // orders fetched from GET /api/orders
  const [orders, setOrders]     = useState<Order[]>([]);
  const [loading, setLoading]   = useState<boolean>(true);
  const [error, setError]       = useState<string | null>(null);

  // Fetch orders as soon as the session is available
  useEffect(() => {
    if (status !== "authenticated") return;

    const fetchOrders = async (): Promise<void> => {
      try {
        const res = await fetch("/api/orders");
        if (!res.ok) {
          setError("Failed to load orders.");
          return;
        }
        const data = await res.json() as Order[];
        // Show newest orders first
        setOrders(data.slice().reverse());
      } catch {
        setError("Network error. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    void fetchOrders();
  }, [status]);

  // ── Loading state ─────────────────────────────────────────────────────────
  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          {/* Simple CSS spinner — no extra libraries needed */}
          <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading your orders…</p>
        </div>
      </div>
    );
  }

  // ── Not logged in ─────────────────────────────────────────────────────────
  if (status === "unauthenticated") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center">
          <p className="text-xl font-semibold text-gray-700 mb-4">Please log in to view your orders.</p>
          <Link href="/login">
            <button className="bg-sky-500 hover:bg-sky-600 text-white font-bold px-6 py-3 rounded-xl transition">
              Login
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // ── Error state ───────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <p className="text-red-500 font-medium">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <BackButton />

      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8">

        {/* ── Page header ─────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">My Orders</h1>
            <p className="text-sm text-gray-500 mt-1">
              Welcome, <span className="font-semibold text-sky-600">{session?.user?.name}</span>
            </p>
          </div>
          {/* Quick link to browse more products */}
          <Link href="/product">
            <button className="bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition shrink-0">
              + Shop More
            </button>
          </Link>
        </div>

        {/* ── Empty state ──────────────────────────────────────────────── */}
        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl border shadow-sm p-12 text-center">
            {/* Package icon */}
            <svg
              className="mx-auto w-16 h-16 text-gray-300 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"
              />
            </svg>
            <h2 className="text-xl font-bold text-gray-700 mb-2">No orders yet</h2>
            <p className="text-gray-400 text-sm mb-6">
              Looks like you haven&apos;t placed any orders. Start shopping!
            </p>
            <Link href="/product">
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition">
                Browse Products
              </button>
            </Link>
          </div>
        ) : (
          /* ── Orders list ──────────────────────────────────────────── */
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border shadow-sm overflow-hidden"
              >
                {/* Order header row */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 sm:p-5 border-b bg-gray-50">
                  <div className="flex flex-col xs:flex-row xs:items-center gap-2">
                    {/* Order ID */}
                    <span className="text-sm font-bold text-gray-800">{order.id}</span>
                    {/* Status badge */}
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_STYLES[order.status]}`}
                    >
                      {STATUS_ICON[order.status]} {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  <div className="text-right">
                    {/* Grand total */}
                    <p className="text-base font-bold text-gray-900">${order.total.toFixed(2)}</p>
                    {/* Placed date — formatted as "20 May 2026" */}
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                {/* Order items list */}
                <div className="divide-y">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 sm:p-5">
                      {/* Product thumbnail */}
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-14 h-14 object-contain rounded-lg bg-gray-50 shrink-0 border"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">{item.title}</p>
                        <p className="text-xs text-gray-400 mt-0.5">Qty: {item.quantity}</p>
                      </div>
                      {/* Line total */}
                      <p className="text-sm font-bold text-green-600 shrink-0">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Order footer: item count summary */}
                <div className="px-4 sm:px-5 py-3 bg-gray-50 border-t text-xs text-gray-400">
                  {order.items.reduce((a, b) => a + b.quantity, 0)} item(s) &middot; Free delivery
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
