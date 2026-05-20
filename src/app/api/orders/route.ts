
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { Order, OrderItem, CartItem } from "@/types";

// ── In-memory order store (per user) ─────────────────────────────────────────
// Key = userId, Value = array of orders for that user
const orderStore: Record<string, Order[]> = {};

// Return all orders for a user (creates empty list if first visit)
function getUserOrders(userId: string): Order[] {
  if (!orderStore[userId]) orderStore[userId] = [];
  return orderStore[userId];
}

// ── GET /api/orders ───────────────────────────────────────────────────────────
// Returns the order history for the logged-in user
export async function GET(): Promise<Response> {
  const session = await getServerSession(authOptions);

  // Guard: must be logged in
  if (!session) {
    return Response.json({ message: "Please login first" }, { status: 401 });
  }

  const orders = getUserOrders(session.user.id);
  return Response.json(orders);
}

// ── POST /api/orders ──────────────────────────────────────────────────────────
// Creates a new order from the cart items sent in the request body
// Expected body: { items: CartItem[], total: number }
export async function POST(request: Request): Promise<Response> {
  const session = await getServerSession(authOptions);

  // Guard: must be logged in
  if (!session) {
    return Response.json({ message: "Please login first" }, { status: 401 });
  }

  const body = await request.json() as { items: CartItem[]; total: number };

  // Validate: cart must not be empty
  if (!body.items || body.items.length === 0) {
    return Response.json({ message: "Cart is empty" }, { status: 400 });
  }

  // Build a clean snapshot of each cart item (only what we need to store)
  const orderItems: OrderItem[] = body.items.map((item) => ({
    id: item.id,
    title: item.title,
    price: item.price,
    quantity: item.quantity,
    thumbnail: item.thumbnail,
  }));

  // Create the new order object
  const newOrder: Order = {
    id: `ORD-${Date.now()}`,          // unique id based on timestamp
    userId: session.user.id,
    items: orderItems,
    total: body.total,
    status: "pending",                 // every new order starts as "pending"
    createdAt: new Date().toISOString(),
  };

  // Save the order to the in-memory store
  getUserOrders(session.user.id).push(newOrder);

  return Response.json(
    { message: "Order placed successfully", order: newOrder },
    { status: 201 }
  );
}
