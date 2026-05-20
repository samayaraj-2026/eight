
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import useCartStore from "@/store/useCartStore";
import { NavLink } from "@/types";

const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/product", label: "Product" },
];

// Orders link is shown only when the user is logged in
const ordersLink: NavLink = { href: "/orders", label: "Orders" };

export default function Navbar(): React.ReactElement {
  const cart = useCartStore((state) => state.cart);
  const initCart = useCartStore((state) => state.initCart);
  const clearCartOnLogout = useCartStore((state) => state.clearCartOnLogout);
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    if (session?.user?.id) {
      initCart(session.user.id);
    }
  }, [session, initCart]);

  const handleLogout = (): void => {
    clearCartOnLogout();
    void signOut({ callbackUrl: "/" });
  };

  return (
    <nav className="bg-sky-500 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">

          <Link href="/" className="flex items-center gap-2 text-white font-bold text-lg shrink-0">
            <img src="/vercel.svg" width={28} height={28} alt="logo" />
            <span className="hidden sm:block">Next-App</span>
          </Link>

          <div className="hidden md:flex items-center gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white font-semibold text-sm border-b-2 border-transparent hover:border-white transition-all duration-200 pb-0.5"
              >
                {link.label}
              </Link>
            ))}

            <Link href="/cart" className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-xl hover:bg-gray-100 transition">
              <img src="/cart-icon.svg" width={24} alt="Cart" />
              <span className="text-sky-700 font-bold text-sm">({count})</span>
            </Link>

            {/* Show Orders link only when logged in */}
            {session && (
              <Link
                href={ordersLink.href}
                className="text-white font-semibold text-sm border-b-2 border-transparent hover:border-white transition-all duration-200 pb-0.5"
              >
                {ordersLink.label}
              </Link>
            )}

            {session ? (
              <div className="flex items-center gap-2">
                <Link href="/dashboard" className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-3 py-1 rounded-xl transition">
                  <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-sky-700 font-bold text-xs">
                    {session.user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-white text-sm font-medium hidden lg:block">
                    {session.user?.name}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 active:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="bg-white text-sky-700 font-semibold text-sm px-4 py-1.5 rounded-lg hover:bg-gray-100 transition"
              >
                Login
              </Link>
            )}
          </div>

          <div className="flex md:hidden items-center gap-3">
            <Link href="/cart" className="flex items-center gap-1 bg-white px-2 py-1 rounded-xl">
              <img src="/cart-icon.svg" width={22} alt="Cart" />
              <span className="text-sky-700 font-bold text-xs">({count})</span>
            </Link>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-sky-600 border-t border-sky-400 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-white font-semibold text-sm py-2 border-b border-sky-400"
            >
              {link.label}
            </Link>
          ))}

          {session ? (
            <>
              <Link
                href="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 py-2 border-b border-sky-400"
              >
                <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-sky-700 font-bold text-sm shrink-0">
                  {session.user?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{session.user?.name}</p>
                  <p className="text-sky-200 text-xs">{session.user?.email}</p>
                  <p className="text-sky-300 text-xs underline">View Dashboard</p>
                </div>
              </Link>
              {/* Orders link inside mobile menu — only when logged in */}
              <Link
                href={ordersLink.href}
                onClick={() => setMenuOpen(false)}
                className="block text-white font-semibold text-sm py-2 border-b border-sky-400"
              >
                {ordersLink.label}
              </Link>
              <button
                onClick={() => { handleLogout(); setMenuOpen(false); }}
                className="w-full bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-2.5 rounded-lg transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center bg-white text-sky-700 font-semibold text-sm py-2.5 rounded-lg hover:bg-gray-100 transition"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
