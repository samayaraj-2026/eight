import { StateCreator } from "zustand";
import { CartSlice } from "./cartSlice";

export interface UserSlice {
  currentUserId: string | null;
  initCart: (userId: string) => void;
  clearCartOnLogout: () => void;
}

export const createUserSlice: StateCreator<
  CartSlice & UserSlice,
  [],
  [],
  UserSlice
> = (set) => ({
  currentUserId: null,

  initCart: (userId: string) => {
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
});