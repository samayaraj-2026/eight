"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import useCartStore from "@/store/useCartStore";
import Link from "next/link";
import BackButton from "../components/Button";

export default function CheckoutPage(): React.ReactElement {
  const { data: session } = useSession();
  const router = useRouter();

  // Pull cart items and the clearItem action from the Zustand store
  const { cart, clearItem } = useCartStore();
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Track whether the order API call is in-flight
  const [loading, setLoading] = useState<boolean>(false);

  const firstName = session?.user?.name?.split(" ")[0] ?? "";
  const lastName  = session?.user?.name?.split(" ")[1] ?? "";

  // Called when user clicks "Place Order"
  const handleOrder = async (): Promise<void> => {
    if (cart.length === 0) return;

    setLoading(true);
    try {
      // POST to the orders API – send cart items and grand total
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart, total }),
      });

      if (!res.ok) {
        const data = await res.json() as { message: string };
        alert(data.message ?? "Something went wrong");
        return;
      }

      // Order created successfully → clear cart and go to order history
      clearItem();
      router.push("/orders");
    } catch (err) {
      console.error("Order error:", err);
      alert("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <BackButton />
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-8 text-gray-900">Checkout</h1>

        {session?.user && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0">
              {session.user.name?.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-green-800">{session.user.name}</p>
              <p className="text-sm text-green-600">{session.user.email}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* ── Shipping Details ─────────────────────────────────────── */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border">
            <h2 className="text-xl font-bold mb-5 text-gray-800">Shipping Details</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">First Name</label>
                  <input
                    type="text"
                    defaultValue={firstName}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Last Name</label>
                  <input
                    type="text"
                    defaultValue={lastName}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                <input
                  type="email"
                  defaultValue={session?.user?.email ?? ""}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Address</label>
                <input
                  type="text"
                  placeholder="123 Main St"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">City</label>
                  <input
                    type="text"
                    placeholder="Chennai"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Pincode</label>
                  <input
                    type="text"
                    placeholder="600001"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ── Order Summary ─────────────────────────────────────────── */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border h-fit">
            <h2 className="text-xl font-bold mb-5 text-gray-800">Order Summary</h2>
            {cart.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-gray-500">Your cart is empty.</p>
                <Link href="/product">
                  <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition">
                    Browse Products
                  </button>
                </Link>
              </div>
            ) : (
              <>
                <div className="space-y-3 max-h-60 overflow-y-auto mb-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 py-2 border-b last:border-0">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-12 h-12 object-contain rounded-lg bg-gray-50 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">{item.title}</p>
                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold text-green-600 shrink-0">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Delivery</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-2">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Place Order button — now async, shows spinner while loading */}
                <button
                  id="place-order-btn"
                  onClick={() => { void handleOrder(); }}
                  disabled={loading}
                  className="w-full mt-5 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl uppercase transition text-sm"
                >
                  {loading ? "Placing Order…" : "Place Order"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
