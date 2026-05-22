"use client";

import { create, StateCreator } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CartItem, Product } from "@/types";

interface CartSlice {
  cart: CartItem[];
  userCarts: Record<string, CartItem[]>;
  addItem: (product: Product) => Promise<void>;
  removeItem: (id: number) => Promise<void>;
  decreaseItem: (productId: number) => Promise<void>;
  clearItem: () => void;
}

interface UserSlice {
  currentUserId: string | null;
  initCart: (userId: string) => void;
  clearCartOnLogout: () => void;
}

type CartStore = CartSlice & UserSlice;

const createCartSlice: StateCreator<
  CartStore,
  [["zustand/persist", unknown]],
  [],
  CartSlice
> = (set) => ({
  cart: [],
  userCarts: {},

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
      let newCart: CartItem[];
      if (existing) {
        newCart = state.cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newCart = [...state.cart, { ...product, quantity: 1 }];
      }

      const updatedUserCarts = { ...state.userCarts };
      if (state.currentUserId) {
        updatedUserCarts[state.currentUserId] = newCart;
      }

      return {
        cart: newCart,
        userCarts: updatedUserCarts,
      };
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

    set((state) => {
      const newCart = state.cart.filter((item) => item.id !== id);
      const updatedUserCarts = { ...state.userCarts };
      if (state.currentUserId) {
        updatedUserCarts[state.currentUserId] = newCart;
      }
      return {
        cart: newCart,
        userCarts: updatedUserCarts,
      };
    });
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

    set((state) => {
      const newCart = state.cart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity - 1) }
            : item
        )
        .filter((item) => item.quantity > 0);

      const updatedUserCarts = { ...state.userCarts };
      if (state.currentUserId) {
        updatedUserCarts[state.currentUserId] = newCart;
      }
      return {
        cart: newCart,
        userCarts: updatedUserCarts,
      };
    });
  },

  clearItem: () => {
    set((state) => {
      const updatedUserCarts = { ...state.userCarts };
      if (state.currentUserId) {
        updatedUserCarts[state.currentUserId] = [];
      }
      return {
        cart: [],
        userCarts: updatedUserCarts,
      };
    });
  },
});

const createUserSlice: StateCreator<
  CartStore,
  [["zustand/persist", unknown]],
  [],
  UserSlice
> = (set) => ({
  currentUserId: null,

  initCart: (userId: string) => {
    set((state) => {
      const updatedUserCarts = { ...state.userCarts };
      if (state.currentUserId && state.currentUserId !== userId) {
        updatedUserCarts[state.currentUserId] = state.cart;
      }
      const newUserCart = updatedUserCarts[userId] || [];
      return {
        currentUserId: userId,
        cart: newUserCart,
        userCarts: updatedUserCarts,
      };
    });
  },

  clearCartOnLogout: () => {
    set((state) => {
      const updatedUserCarts = { ...state.userCarts };
      if (state.currentUserId) {
        updatedUserCarts[state.currentUserId] = state.cart;
      }
      return {
        cart: [],
        currentUserId: null,
        userCarts: updatedUserCarts,
      };
    });
  },
});

const useCartStore = create<CartStore>()(
  persist(
    (...args) => ({
      ...createCartSlice(...args),
      ...createUserSlice(...args),
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useCartStore;
