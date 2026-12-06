"use client";

import { useState } from "react";
import NotificationDropdown from "./NotificationDropdown";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white shadow-sm">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

        <a
          href="#"
          className="shrink-0 text-xl font-bold text-green-700"
        >
          🌱 Tree Shop
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          <a href="#" className="hover:text-green-700">
            Home
          </a>

          <a href="#products" className="hover:text-green-700">
            Products
          </a>
        </nav>

        <div className="flex items-center gap-3">

          <NotificationDropdown />

          <button
            type="button"
            onClick={onOpenCart}
            className="relative grid size-10 place-items-center rounded-full bg-green-700 text-white hover:bg-green-800"
            aria-label={`Open cart, ${cartCount} items`}
          >
            🛒

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-red-600 px-1 text-center text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((previous) => !previous)}
            className="text-xl md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

      </div>

      {menuOpen && (
        <nav className="absolute inset-x-0 top-full border-b bg-white p-4 shadow-lg md:hidden">

          <a
            href="#"
            onClick={() => setMenuOpen(false)}
            className="block rounded-lg p-3 hover:bg-green-50"
          >
            Home
          </a>

          <a
            href="#products"
            onClick={() => setMenuOpen(false)}
            className="block rounded-lg p-3 hover:bg-green-50"
          >
            Products
          </a>

        </nav>
      )}

    </header>
  );
}