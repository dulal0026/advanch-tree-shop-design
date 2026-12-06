"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CategoryFilter from "@/components/CategoryFilter";
import FloatingCartButton from "@/components/FloatingCartButton";
import CartDrawer from "@/components/CartDrawer";

import type { CartItem } from "@/components/CartDrawer";
import { products } from "@/data/products";

export default function Home() {
  const [selectedCategory, setSelectedCategory] =
    useState("All Products");

  const [favoriteIds, setFavoriteIds] =
    useState<number[]>([]);

  const [cartItems, setCartItems] =
    useState<CartItem[]>([]);

  const [isCartOpen, setIsCartOpen] =
    useState(false);

  const [inStockOnly, setInStockOnly] =
    useState(false);

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All Products" ||
      product.category === selectedCategory;

    const matchesStock =
      !inStockOnly || product.inStock;

    return matchesCategory && matchesStock;
  });

  // Calculate cart quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Toggle favorite
  function handleToggleFavorite(productId: number) {
    setFavoriteIds((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId]
    );
  }

  // Add product or increase quantity
  function handleAddToCart(productId: number) {
    const product = products.find(
      (item) => item.id === productId
    );

    if (!product?.inStock) return;

    setCartItems((previous) => {
      const existingItem = previous.find(
        (item) => item.product.id === productId
      );

      if (existingItem) {
        return previous.map((item) =>
          item.product.id === productId
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...previous,
        {
          product,
          quantity: 1,
        },
      ];
    });
  }

  // Decrease quantity or remove item
  function handleDecreaseQuantity(productId: number) {
    setCartItems((previous) =>
      previous
        .map((item) =>
          item.product.id === productId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">

      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <Hero />

      <main
        id="products"
        className="mx-auto w-full max-w-7xl flex-1 scroll-mt-20 px-4 py-8 sm:px-6 lg:px-8"
      >

        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Our Products
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Discover our collection of trees and plants.
            </p>
          </div>

          <span className="rounded-full bg-red-50 px-4 py-2 text-sm font-medium text-red-600">
            ♥ Favorites ({favoriteIds.length})
          </span>

        </div>

        {/* Category Filter */}
        <div className="mt-6">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Stock Filter */}
        <div className="mt-4 flex items-center justify-between gap-3">

          <label className="flex cursor-pointer items-center gap-2">

            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(event) =>
                setInStockOnly(event.target.checked)
              }
              className="peer size-5 accent-green-600"
            />

            <span className="text-sm text-gray-600 peer-checked:text-green-700">
              In stock only
            </span>

          </label>

          <p className="text-sm text-gray-500">
            {filteredProducts.length} products
          </p>

        </div>

        {/* Product Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:gap-6 xl:grid-cols-4">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favoriteIds.includes(product.id)}
              onToggleFavorite={() =>
                handleToggleFavorite(product.id)
              }
              onAddToCart={() =>
                handleAddToCart(product.id)
              }
            />
          ))}

        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="mt-8 rounded-xl border border-dashed p-10 text-center">

            <p>No products found.</p>

            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All Products");
                setInStockOnly(false);
              }}
              className="mt-4 rounded-lg bg-green-700 px-5 py-3 text-white"
            >
              Clear Filters
            </button>

          </div>
        )}

      </main>

      <Footer />

      <FloatingCartButton
        cartCount={cartCount}
        onClick={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onIncrease={handleAddToCart}
        onDecrease={handleDecreaseQuantity}
      />

    </div>
  );
}