"use client";

import { useEffect, useRef } from "react";
import type { Product } from "@/types/Product";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onIncrease: (productId: number) => void;
  onDecrease: (productId: number) => void;
}

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onIncrease,
  onDecrease,
}: CartDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const subtotal = items.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md overflow-hidden border-0 bg-white p-0 shadow-2xl backdrop:bg-black/50"
    >

      <div className="flex h-full flex-col">

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b p-5">

          <h2
            id="cart-title"
            className="text-xl font-bold text-gray-900"
          >
            Shopping Cart
          </h2>

          <button
            type="button"
            aria-label="Close shopping cart"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-full bg-gray-100 hover:bg-gray-200"
          >
            ✕
          </button>

        </div>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">

          {items.length === 0 ? (
            <div className="grid h-full place-items-center text-center">

              <div>
                <p className="text-5xl">🛒</p>

                <p className="mt-4 font-medium text-gray-600">
                  Your cart is empty
                </p>
              </div>

            </div>
          ) : (
            <div className="space-y-4">

              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 border-b pb-4 last:border-b-0"
                >

                  <div className="grid size-16 shrink-0 place-items-center rounded-lg bg-green-100 text-3xl">
                    {product.icon}
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="truncate font-semibold text-gray-900">
                      {product.name}
                    </h3>

                    <p className="text-sm font-medium text-green-700">
                      ৳{product.price}
                    </p>

                    <div className="mt-2 flex items-center gap-3">

                      <button
                        type="button"
                        aria-label={`Decrease ${product.name} quantity`}
                        onClick={() => onDecrease(product.id)}
                        className="grid size-7 place-items-center rounded border hover:bg-gray-100"
                      >
                        −
                      </button>

                      <span>{quantity}</span>

                      <button
                        type="button"
                        aria-label={`Increase ${product.name} quantity`}
                        onClick={() => onIncrease(product.id)}
                        className="grid size-7 place-items-center rounded border hover:bg-gray-100"
                      >
                        +
                      </button>

                    </div>

                  </div>

                  <p className="shrink-0 font-bold text-gray-900">
                    ৳{(product.price * quantity).toLocaleString()}
                  </p>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* Footer */}
        <div className="shrink-0 border-t bg-white p-5">

          <div className="flex items-center justify-between">

            <span className="font-medium text-gray-600">
              Subtotal
            </span>

            <span className="text-xl font-bold text-green-700">
              ৳{subtotal.toLocaleString("en-BD")}
            </span>

          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-4 w-full rounded-lg bg-green-700 py-3 font-semibold text-white hover:bg-green-800"
          >
            Continue Shopping
          </button>

        </div>

      </div>

    </dialog>
  );
}