import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

let carts = {};

function getUserCart(userId) {
  if (!carts[userId]) {
    carts[userId] = [];
  }
  return carts[userId];
}

export async function GET(request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return Response.json(
      { message: "Please login first" },
      { status: 401 }
    );
  }

  const userId = session.user.id;
  const cart = getUserCart(userId);

  return Response.json(cart);
}

export async function POST(request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return Response.json(
      { message: "Please login first" },
      { status: 401 }
    );
  }

  const userId = session.user.id;
  const body = await request.json();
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

export async function DELETE(request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return Response.json(
      { message: "Please login first" },
      { status: 401 }
    );
  }

  const userId = session.user.id;
  const body = await request.json();

  carts[userId] = getUserCart(userId).filter((item) => item.id !== body.id);

  return Response.json({
    message: "Item Removed",
    cart: carts[userId],
  });
}

export async function PATCH(request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return Response.json(
      { message: "Please login first" },
      { status: 401 }
    );
  }

  const userId = session.user.id;
  const body = await request.json();

  carts[userId] = getUserCart(userId)
    .map((item) =>
      item.id === body.id
        ? { ...item, quantity: Math.max(0, item.quantity - 1) }
        : item
    )
    .filter((item) => item.quantity > 0);

  return Response.json({
    message: "Item Decreased",
    cart: carts[userId],
  });
}