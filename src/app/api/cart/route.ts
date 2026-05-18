// ============================================================
// src/app/api/cart/route.ts
// ============================================================

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { CartItem } from "@/types";

// In-memory store keyed by userId (server-side only)
const carts: Record<string, CartItem[]> = {};

function getUserCart(userId: string): CartItem[] {
  if (!carts[userId]) carts[userId] = [];
  return carts[userId];
}

export async function GET(): Promise<Response> {
  const session = await getServerSession(authOptions);
  if (!session) {
    return Response.json({ message: "Please login first" }, { status: 401 });
  }
  const cart = getUserCart(session.user.id);
  return Response.json(cart);
}

export async function POST(request: Request): Promise<Response> {
  const session = await getServerSession(authOptions);
  if (!session) {
    return Response.json({ message: "Please login first" }, { status: 401 });
  }

  const userId = session.user.id;
  const body = await request.json() as CartItem;
  const cart = getUserCart(userId);

  const exists = cart.find((item) => item.id === body.id);
  if (!exists) {
    carts[userId].push({ ...body, quantity: 1 });
  }

  return Response.json({
    message: exists ? "Already in cart" : "Item Added",
    cart: carts[userId],
  });
}

export async function DELETE(request: Request): Promise<Response> {
  const session = await getServerSession(authOptions);
  if (!session) {
    return Response.json({ message: "Please login first" }, { status: 401 });
  }

  const userId = session.user.id;
  const body = await request.json() as { id: number };

  carts[userId] = getUserCart(userId).filter((item) => item.id !== body.id);
  return Response.json({ message: "Item Removed", cart: carts[userId] });
}

export async function PATCH(request: Request): Promise<Response> {
  const session = await getServerSession(authOptions);
  if (!session) {
    return Response.json({ message: "Please login first" }, { status: 401 });
  }

  const userId = session.user.id;
  const body = await request.json() as { id: number };

  carts[userId] = getUserCart(userId)
    .map((item) =>
      item.id === body.id
        ? { ...item, quantity: Math.max(0, item.quantity - 1) }
        : item
    )
    .filter((item) => item.quantity > 0);

  return Response.json({ message: "Item Decreased", cart: carts[userId] });
}
