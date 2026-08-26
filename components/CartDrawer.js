"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, subtotal } =
    useCart();

  return (
    <>
      {/* backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-obsidian/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* drawer */}
      <aside
        className={`fixed top-0 right-0 z-[70] h-full w-full sm:w-[420px] bg-obsidian-deep border-l border-bronze/50 flex flex-col transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between px-6 py-6 border-b border-bronze/40">
          <h2 className="font-serif italic text-xl text-cream">Your Cart</h2>
          <button
            type="button"
            onClick={closeCart}
            className="text-taupe hover:text-cream transition-colors duration-300 text-xl leading-none"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-bronze px-6 py-6">
          {items.length === 0 ? (
            <p className="text-sm text-taupe">
              Your cart is empty. Add a title from the library to begin.
            </p>
          ) : (
            <ul className="flex flex-col gap-6">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-4">
                  <div
                    className="shrink-0 w-14 h-20 rounded-[1px] ring-1 ring-bronze/50"
                    style={{ background: item.cover }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-sm text-cream truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] tracking-[0.15em] uppercase text-taupe mt-1">
                      {item.format}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 ring-1 ring-bronze/50 rounded-full px-2 py-1">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.slug, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          className="w-5 h-5 flex items-center justify-center text-bone hover:text-cream disabled:opacity-30 disabled:cursor-not-allowed"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="text-xs text-bone w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.slug, item.quantity + 1)
                          }
                          disabled={item.stock != null && item.quantity >= item.stock}
                          className="w-5 h-5 flex items-center justify-center text-bone hover:text-cream disabled:opacity-30 disabled:cursor-not-allowed"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm text-cream">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.slug)}
                      className="mt-2 text-[10px] tracking-[0.2em] uppercase text-taupe hover:text-crimson transition-colors duration-300"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-bronze/40 px-6 py-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs tracking-[0.2em] uppercase text-taupe">
                Subtotal
              </span>
              <span className="font-serif text-lg text-cream">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full text-center px-6 py-3 text-xs tracking-[0.2em] uppercase bg-crimson text-cream rounded-full hover:bg-crimson/85 transition-colors duration-300"
            >
              Checkout
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}