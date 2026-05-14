"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set) => ({
      cart: [],
      currentUserId: null, 

      initCart: (userId) => {
        set((state) => {
          if (state.currentUserId !== userId) {
            return { cart: [], currentUserId: userId };
          }
          return { currentUserId: userId };
        });
      },

      clearCartOnLogout: () => {
        set({ cart: [], currentUserId: null });
      },

      addItem: async (product) => {
        try {
          await fetch("/api/cart", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product),
          });
        } catch (err) {
          console.error("Add item error:", err);
        }

        set((state) => {
          const existing = state.cart.find((item) => item.id === product.id);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }
          return { cart: [...state.cart, { ...product, quantity: 1 }] };
        });
      },

      removeItem: async (id) => {
        try {
          await fetch("/api/cart", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }),
          });
        } catch (err) {
          console.error("Remove item error:", err);
        }

        set((state) => ({
          cart: state.cart.filter((item) => item.id !== id),
        }));
      },

      decreaseItem: async (productId) => {
        try {
          await fetch("/api/cart", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: productId }),
          });
        } catch (err) {
          console.error("Decrease item error:", err);
        }

        set((state) => ({
          cart: state.cart
            .map((item) =>
              item.id === productId
                ? { ...item, quantity: Math.max(0, item.quantity - 1) }
                : item
            )
            .filter((item) => item.quantity > 0),
        }));
      },

      clearItem: () => set({ cart: [], currentUserId: null }),
    }),
    { name: "cart-storage" }
  )
);

export default useCartStore;