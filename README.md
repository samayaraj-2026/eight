# Next App Store — App Router

A full-stack e-commerce learning project built with **Next.js 16 App Router**, **Zustand**, and **NextAuth**.

---

## 🚀 How to Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Demo credentials**
| Email | Password |
|---|---|
| admin@example.com | admin123 |
| user@example.com | user123 |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── cart/route.ts         # Cart CRUD API
│   │   └── orders/route.ts       # ⭐ NEW — Order API (POST + GET)
│   ├── cart/page.tsx             # Cart page
│   ├── checkout/page.tsx         # ⭐ CHANGED — now calls /api/orders
│   ├── orders/page.tsx           # ⭐ NEW — Order history page
│   ├── dashboard/page.tsx        # User dashboard
│   └── components/
│       └── Navbar.tsx            # ⭐ CHANGED — added Orders link
├── lib/authOptions.ts            # NextAuth config
├── middleware.ts                 # ⭐ CHANGED — added /orders to protected routes
├── store/useCartStore.ts         # Zustand cart store
└── types/index.ts                # ⭐ CHANGED — added Order & OrderItem types
```

---

## 📅 Day 12 — Order System

### Concepts Covered
- Data modeling for orders
- CRUD operations on an in-memory order store
- Transaction flow: Cart → Checkout → Order → History

---

## 🔧 Files Changed & Why

---

### 1. `src/types/index.ts`

**What changed:** Added two new interfaces — `OrderItem` and `Order`.

| Lines Added | Code | Why |
|---|---|---|
| After line 55 | `export interface OrderItem { ... }` | Defines what product data is saved when an order is placed (id, title, price, quantity, thumbnail) |
| After `OrderItem` | `export interface Order { ... }` | Defines the full order structure — id, userId, items, total, status, createdAt |

**Why:** TypeScript needs type definitions before we can use them in the API route and the orders page. `OrderItem` is a lightweight snapshot of a product (not the full `Product` object) so it stays small. `Order` ties everything together with a status field (`"pending" | "processing" | "shipped" | "delivered"`) for future use.

```ts
// OrderItem — only the fields needed for an order receipt
export interface OrderItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  thumbnail: string;
}

// Order — one complete purchase transaction
export interface Order {
  id: string;          // e.g. "ORD-1716199200000"
  userId: string;
  items: OrderItem[];
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  createdAt: string;   // ISO date string
}
```

---

### 2. `src/app/api/orders/route.ts` ⭐ NEW FILE

**What changed:** Created the entire orders API route.

| Handler | Method | Line Range | What it does |
|---|---|---|---|
| `GET` | GET /api/orders | 18–28 | Returns all orders for the logged-in user |
| `POST` | POST /api/orders | 31–68 | Creates a new order from cart items |

**Why each part:**

```ts
// Line 7: In-memory store — same pattern as the cart API
const orderStore: Record<string, Order[]> = {};

// Line 10–13: Helper to lazily create the user's order list
function getUserOrders(userId: string): Order[] { ... }

// GET handler — line 18
// Checks session → returns orders for that user
export async function GET(): Promise<Response> { ... }

// POST handler — line 31
// Validates session and cart → builds OrderItem[] snapshot →
// creates Order with unique id (ORD-<timestamp>) → pushes to store
export async function POST(request: Request): Promise<Response> { ... }

// Line 52–58: Build OrderItem snapshot (only 5 fields, not full Product)
// This is important — we don't want price to change if the product changes later
const orderItems: OrderItem[] = body.items.map((item) => ({
  id: item.id,
  title: item.title,
  price: item.price,
  quantity: item.quantity,
  thumbnail: item.thumbnail,
}));

// Line 61–67: Create the Order object
const newOrder: Order = {
  id: `ORD-${Date.now()}`,   // unique id using timestamp
  userId: session.user.id,
  items: orderItems,
  total: body.total,
  status: "pending",          // every new order starts as pending
  createdAt: new Date().toISOString(),
};
```

---

### 3. `src/app/checkout/page.tsx` ⭐ CHANGED

**What changed:** The `handleOrder` function was rewritten. The old version just called `alert()` and `clearItem()`. The new version:

| Line (new) | Change | Why |
|---|---|---|
| 3 | Added `import { useRouter }` | To navigate to /orders after order is placed |
| 4 | Added `import { useState }` | To track loading state while API call is in progress |
| 15 | `const [loading, setLoading] = useState(false)` | Show "Placing Order…" on the button while waiting |
| 22–47 | `handleOrder` is now `async` | Must await the fetch call to POST /api/orders |
| 30–34 | `await fetch("/api/orders", { method: "POST", ... })` | Actually saves the order to the server |
| 39 | `clearItem()` | Clears the Zustand cart after a successful order |
| 40 | `router.push("/orders")` | Redirects to order history page instead of an alert |
| 144 | `disabled={loading}` on the button | Prevents double-clicking |
| 145 | `{loading ? "Placing Order…" : "Place Order"}` | Visual feedback during API call |

**Old code (removed):**
```ts
// Bad: just showed a browser alert, never saved anything
const handleOrder = (): void => {
  alert(`Order placed successfully! ...`);
  clearItem();
};
```

**New code:**
```ts
// Good: calls the API, clears cart, then navigates to order history
const handleOrder = async (): Promise<void> => {
  setLoading(true);
  const res = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: cart, total }),
  });
  if (res.ok) {
    clearItem();           // clears the Zustand cart store
    router.push("/orders"); // go to order history
  }
  setLoading(false);
};
```

---

### 4. `src/app/orders/page.tsx` ⭐ NEW FILE

**What changed:** Created the order history page from scratch.

| Section | Lines | Why |
|---|---|---|
| `useEffect` fetch | 38–55 | Calls GET /api/orders when user is authenticated, reverses array so newest orders show first |
| Loading spinner | 59–67 | Shown while waiting for session or API response |
| Unauthenticated state | 70–81 | Shown if user is not logged in (middleware also protects this) |
| Empty state | 105–121 | Friendly message + Browse Products button when no orders exist |
| Order cards | 124–177 | Each order rendered as a card with: status badge, items list with thumbnails, grand total, date |
| `STATUS_STYLES` | 11–16 | Maps status → Tailwind color classes for the badge |
| `STATUS_ICON` | 19–24 | Maps status → emoji for visual clarity |

**Why this page:** Users need to see proof of their purchases. The page calls GET /api/orders, which returns the in-memory list of orders for the logged-in user.

---

### 5. `src/middleware.ts` ⭐ CHANGED

**What changed:** Added `/orders` to the route matcher.

| Line | Old | New | Why |
|---|---|---|---|
| 10 | `matcher: ["/cart", "/checkout/:path*"]` | `matcher: ["/cart", "/checkout/:path*", "/orders"]` | Without this, unauthenticated users could visit /orders directly. NextAuth middleware redirects them to /login. |

---

### 6. `src/app/components/Navbar.tsx` ⭐ CHANGED

**What changed:** Added an "Orders" link to both desktop and mobile menus.

| Lines | Change | Why |
|---|---|---|
| 17–18 | Added `const ordersLink: NavLink = { href: "/orders", label: "Orders" }` | Defines the Orders nav link as a typed constant |
| 60–69 | Desktop: Orders link after cart icon, wrapped in `{session && ...}` | Only logged-in users should see it — guests have no orders |
| 136–143 | Mobile: Orders link inside the hamburger dropdown, after Dashboard link | Same visibility rule on mobile |

---

## 🔄 Full Transaction Flow (Day 12)

```
User adds products to cart
       ↓
Visits /cart → clicks "Place Order"
       ↓
Visits /checkout → fills shipping details → clicks "Place Order"
       ↓
POST /api/orders   ← sends cart items + total
       ↓
Order saved in server memory with id "ORD-<timestamp>"
       ↓
Cart is cleared (clearItem in Zustand store)
       ↓
User redirected to /orders
       ↓
GET /api/orders    ← fetches all orders for this user
       ↓
Order history displayed with status badges and item thumbnails
```

---

## 🔐 Authentication Flow

All protected routes use **NextAuth** with JWT strategy:

| Route | Protected? |
|---|---|
| `/cart` | ✅ Yes |
| `/checkout` | ✅ Yes |
| `/orders` | ✅ Yes (added Day 12) |
| `/dashboard` | ✅ Yes |

---

## 📦 Dependencies Used

| Package | Purpose |
|---|---|
| `next` | App framework |
| `next-auth` | Authentication |
| `zustand` | Client-side cart state |
| `react-stars` | Star rating display |
| `lucide-react` | Icons |
| `tailwindcss` | Styling |
