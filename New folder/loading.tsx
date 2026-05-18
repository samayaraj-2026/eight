// ============================================================
// src/app/product/loading.tsx
// ============================================================

export default function Loading(): React.ReactElement {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
      <p className="ml-4 text-lg font-medium">Loading Products…</p>
    </div>
  );
}


// ============================================================
// src/middleware.ts  (copy to project root: src/middleware.ts)
// ============================================================
//
// import { withAuth } from "next-auth/middleware";
//
// export default withAuth({
//   pages: {
//     signIn: "/login",
//   },
// });
//
// export const config = {
//   matcher: ["/cart", "/checkout/:path*"],
// };
