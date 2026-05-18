import { StateCreator } from "zustand";
import { CartItem, Product } from "@/types";
import { UserSlice } from "./userSlice";

export interface CartSlice {
  cart: CartItem[];
  addItem: (product: Product) => Promise<void>;
  removeItem: (id: number) => Promise<void>;
  decreaseItem: (productId: number) => Promise<void>;
  clearItem: () => void;
}

export const createCartSlice: StateCreator<
  CartSlice & UserSlice,
  [],
  [],
  CartSlice
> = (set) => ({
  cart: [],

  addItem: async (product: Product) => {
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

  removeItem: async (id: number) => {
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

  decreaseItem: async (productId: number) => {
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
});