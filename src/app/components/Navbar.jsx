"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import useCartStore from "@/store/useCartStore";

export default function Navbar() {
  const cart = useCartStore((state) => state.cart);
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/product", label: "Product" },
  ];

  return (
    <nav className="bg-sky-500 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">

          <Link href="/" className="flex items-center gap-2 text-white font-bold text-lg shrink-0">
            <img src="/vercel.svg" width={28} height={28} alt="logo" />
            <span>Next-App</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white font-semibold text-sm border-b-2 border-transparent hover:border-white transition-all duration-200 pb-0.5"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/cart"
              className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-xl hover:bg-gray-100 transition"
            >
              <img src="/cart-icon.svg" width={26} alt="Cart" />
              <span className="text-sky-700 font-bold text-sm">
                {count > 0 ? `(${count})` : "(0)"}
              </span>
            </Link>

            {session ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-xl">
                  <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-sky-700 font-bold text-xs">
                    {session.user?.name?.charAt(0)}
                  </div>
                  <span className="text-white text-sm font-medium hidden lg:block">
                    {session.user?.name}
                  </span>
                </div>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition"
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
              <div className="flex items-center gap-2 py-2 border-b border-sky-400">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-sky-700 font-bold">
                  {session.user?.name?.charAt(0)}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{session.user?.name}</p>
                  <p className="text-sky-200 text-xs">{session.user?.email}</p>
                </div>
              </div>
              <button
                onClick={() => { signOut({ callbackUrl: "/" }); setMenuOpen(false); }}
                className="w-full bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-2 rounded-lg transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center bg-white text-sky-700 font-semibold text-sm py-2 rounded-lg hover:bg-gray-100 transition"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}