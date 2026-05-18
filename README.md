# Day 10 — Zustand Advanced + TypeScript

## 📁 Folder Structure (important!)

```
project-root/
├── src/
│   ├── types/
│   │   └── index.ts              ← ALL shared types & interfaces
│   ├── lib/
│   │   └── authOptions.ts        ← next-auth config (typed)
│   ├── store/
│   │   └── useCartStore.ts       ← Zustand store split into slices + persist
│   ├── middleware.ts              ← next-auth route protection
│   └── app/
│       ├── layout.tsx
│       ├── page.tsx
│       ├── globals.css
│       ├── about/
│       │   └── page.tsx
│       ├── login/
│       │   └── page.tsx
│       ├── cart/
│       │   └── page.tsx
│       ├── checkout/
│       │   └── page.tsx
│       ├── dashboard/
│       │   └── page.tsx
│       ├── product/
│       │   ├── page.tsx
│       │   ├── error.tsx
│       │   ├── loading.tsx
│       │   └── [id]/
│       │       └── page.tsx
│       ├── api/
│       │   ├── auth/[...nextauth]/route.ts
│       │   ├── cart/route.ts
│       │   └── product/route.ts
│       └── components/
│           ├── Button.tsx
│           ├── Footer.tsx
│           ├── Navbar.tsx
│           ├── ProductCard.tsx
│           └── SessionProvider.tsx
└── tsconfig.json
```

---

## 🔴 Folder Image Errors Found

| Issue | Fix |
|-------|-----|
| `components/button.jsx` should be `Button.tsx` | Rename & convert |
| `components/footer.jsx` should be `Footer.tsx` | Rename & convert |
| `components/navbar.jsx` should be `Navbar.tsx` | Rename & convert |
| `components/productcard.jsx` → `ProductCard.tsx` | Rename & convert |
| `components/sessionProvider.jsx` → `SessionProvider.tsx` | Rename & convert |
| `store/useCartStore.js` → `useCartStore.ts` | Convert |
| `lib/authOptions.js` → `authOptions.ts` | Convert |
| All `.js` pages → `.tsx` | Convert |
| `middleware.js` → `middleware.ts` | Rename |
| **No `src/types/` folder** | Create it — required for TypeScript |

---

## 📘 Day 10 Concepts Answered

### ✅ Slice Pattern (Zustand)

The store is split into two slices combined with the spread operator:

```ts
// createCartSlice  — cart[], addItem, removeItem, decreaseItem, clearItem
// createUserSlice  — currentUserId, initCart, clearCartOnLogout

const useCartStore = create<CartStore>()(
  persist(
    (...args) => ({
      ...createCartSlice(...args),
      ...createUserSlice(...args),
    }),
    { name: "cart-storage" }
  )
);
```

Each slice has its own `StateCreator` type so TypeScript knows about the full combined store.

### ✅ Middleware — persist

```ts
import { persist, createJSONStorage } from "zustand/middleware";

persist(
  (set) => ({ ... }),
  { name: "cart-storage", storage: createJSONStorage(() => localStorage) }
)
```

### ✅ Types and Interfaces

All types live in `src/types/index.ts`:

- `Product` — full product shape
- `CartItem extends Product { quantity: number }`
- `ShoeCard` — about page shoe cards
- `NavLink` — navbar links
- Module augmentation for `next-auth` to add `user.id` to Session

### ✅ Typing Props

```ts
// ProductCard.tsx
interface ProductCardProps {
  product: Product;
}
export default function ProductCard({ product }: ProductCardProps) { ... }

// SessionProvider.tsx
interface Props { children: ReactNode; }
```

### ✅ Typing API Responses

```ts
// product/page.tsx
const data = await response.json() as { products: Product[] };

// cart/route.ts  — request bodies typed:
const body = await request.json() as CartItem;
const body = await request.json() as { id: number };
```

### ✅ Typing Zustand Store

```ts
interface CartSlice {
  cart: CartItem[];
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
```

---

## 🛠️ How to Convert JS → TypeScript (Step-by-Step)

### Step 1 — Install dependencies

```bash
npm install --save-dev typescript @types/react @types/node @types/react-dom
# next-auth types are bundled; no separate @types/next-auth needed
```

### Step 2 — Add tsconfig.json

Use the `tsconfig.json` provided in this project (already configured for Next.js 16 + path aliases).

### Step 3 — Rename files

| Old | New |
|-----|-----|
| `page.js` | `page.tsx` |
| `route.js` | `route.ts` |
| `*.jsx` | `*.tsx` |
| `*.js` (non-JSX) | `*.ts` |

### Step 4 — Create `src/types/index.ts`

Move all shared types here. Import them wherever needed:
```ts
import { Product, CartItem } from "@/types";
```

### Step 5 — Augment next-auth Session

Add this to `src/types/index.ts`:
```ts
import { DefaultSession } from "next-auth";
declare module "next-auth" {
  interface Session {
    user: { id: string } & DefaultSession["user"];
  }
}
```

### Step 6 — Type all useState hooks

```ts
// Before (JS)
const [products, setProducts] = useState([]);

// After (TS)
const [products, setProducts] = useState<Product[]>([]);
const [loading, setLoading]   = useState<boolean>(true);
```

### Step 7 — Type event handlers

```ts
// Before
const handleChange = (e) => setForm(...)

// After
const handleChange = (e: ChangeEvent<HTMLInputElement>): void => setForm(...)
```

### Step 8 — Type async functions

```ts
// Route handlers
export async function GET(): Promise<Response> { ... }
export async function POST(request: Request): Promise<Response> { ... }
```

### Step 9 — Fix implicit `any` errors

Run `npx tsc --noEmit` and fix each error. Common fixes:
- Add `: string`, `: number`, `: boolean` to variables
- Use `as Type` for JSON responses
- Use `?? ""` instead of `|| ""` for nullable strings

### Step 10 — Update Zustand store to v5 slice pattern

See `src/store/useCartStore.ts` — Zustand v5 drops the `immer` import style changes; `StateCreator` typing is required for slices with middleware.

---

## ⚠️ Common TypeScript Pitfalls in This Project

| Pitfall | Fix |
|---------|-----|
| `session.user.id` doesn't exist | Augment `next-auth` module in `types/index.ts` |
| `useState([])` is `never[]` | Type as `useState<Product[]>([])` |
| `async` arrow returning `void` promise warning | Use `void addItem(product)` at call sites |
| `params` in Next.js 16 is a `Promise<{id:string}>` | Use `use(params)` from React |
| `JSON.parse` returns `any` | Cast with `as YourType` |

---

## 📦 Required Packages

```bash
npm install zustand next-auth react-stars
npm install --save-dev typescript @types/react @types/node @types/react-dom
```

`.env.local` stays the same — no changes needed.
