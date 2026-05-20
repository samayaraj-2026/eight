import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login",
  },
});

export const config = {
  // Added /orders so unauthenticated users are redirected to login
  matcher: ["/cart", "/checkout/:path*", "/orders"],
};
