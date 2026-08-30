"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

const EMPTY_FORM = {
  fullName: "",
  email: "",
  address: "",
  city: "",
  postalCode: "",
  country: "",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
};

const SHIPPING_FLAT_RATE = 4.99;

function generateOrderNumber() {
  return `SAS-${Date.now().toString(36).toUpperCase()}`;
}

function validateForm(form) {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = "Required";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Enter a valid email";
  if (!form.address.trim()) errors.address = "Required";
  if (!form.city.trim()) errors.city = "Required";
  if (!form.postalCode.trim()) errors.postalCode = "Required";
  if (!form.country.trim()) errors.country = "Required";
  if (!/^\d{13,19}$/.test(form.cardNumber.replace(/\s/g, "")))
    errors.cardNumber = "Enter a valid card number";
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.cardExpiry.trim()))
    errors.cardExpiry = "Use MM/YY";
  if (!/^\d{3,4}$/.test(form.cardCvc.trim())) errors.cardCvc = "Invalid CVC";
  return errors;
}

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { user, openMenu } = useAuth();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [orderNumber, setOrderNumber] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const shipping = items.length > 0 ? SHIPPING_FLAT_RATE : 0;
  const total = subtotal + shipping;

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    // Simulated order placement — this is a front-end-only demo checkout.
    // Swap this block for a real call to your payment provider (e.g.
    // Stripe) and order API once you're ready to accept live payments.
    window.setTimeout(() => {
      setOrderNumber(generateOrderNumber());
      clearCart();
      setSubmitting(false);
    }, 900);
  };

  if (orderNumber) {
    return (
      <>
        <Navbar />
        <main className="pt-32 pb-24 px-6 min-h-[70vh] flex items-center">
          <div className="max-w-[560px] mx-auto text-center">
            <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-4">
              ⚜ Order Confirmed ⚜
            </span>
            <h1 className="font-serif italic text-3xl md:text-4xl text-cream mb-4">
              Thank you for your order
            </h1>
            <p className="text-sm text-bone/80 leading-relaxed mb-8">
              Your order has been placed under reference{" "}
              <span className="text-cream">{orderNumber}</span>. A
              confirmation email is on its way, and you&rsquo;ll be notified
              once it ships.
            </p>
            <Link
              href="/books"
              className="inline-flex px-6 py-3 text-xs tracking-[0.2em] uppercase bg-crimson text-cream rounded-full hover:bg-crimson/85 transition-colors duration-300"
            >
              Back to the Library
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!user) {
    return (
      <>
        <Navbar />
        <main className="pt-32 pb-24 px-6 min-h-[70vh] flex items-center">
          <div className="max-w-[560px] mx-auto text-center">
            <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-4">
              ⚜ Account Required ⚜
            </span>
            <h1 className="font-serif italic text-3xl md:text-4xl text-cream mb-4">
              Sign In to Check Out
            </h1>
            <p className="text-sm text-bone/70 mb-8">
              Create an account or log in to complete your order and keep
              track of it afterwards.
            </p>
            <button
              type="button"
              onClick={openMenu}
              className="inline-flex px-6 py-3 text-xs tracking-[0.2em] uppercase bg-crimson text-cream rounded-full hover:bg-crimson/85 transition-colors duration-300"
            >
              Log In / Sign Up
            </button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main className="pt-32 pb-24 px-6 min-h-[70vh] flex items-center">
          <div className="max-w-[560px] mx-auto text-center">
            <h1 className="font-serif italic text-3xl text-cream mb-4">
              Your cart is empty
            </h1>
            <p className="text-sm text-bone/70 mb-8">
              Add a few titles from the library before checking out.
            </p>
            <Link
              href="/books"
              className="inline-flex px-6 py-3 text-xs tracking-[0.2em] uppercase bg-crimson text-cream rounded-full hover:bg-crimson/85 transition-colors duration-300"
            >
              Browse Books
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-[960px] mx-auto">
          <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-4">
            ⚜ Checkout ⚜
          </span>
          <h1 className="font-serif italic text-3xl md:text-4xl text-cream mb-12">
            Complete Your Order
          </h1>

          <div className="grid lg:grid-cols-[1fr_360px] gap-12">
            {/* ------- form ------- */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <fieldset className="flex flex-col gap-4">
                <legend className="text-[11px] tracking-[0.3em] uppercase text-taupe mb-2">
                  Shipping Details
                </legend>
                <Field label="Full Name" error={errors.fullName}>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={handleChange("fullName")}
                    className={inputClass(errors.fullName)}
                  />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={handleChange("email")}
                    className={inputClass(errors.email)}
                  />
                </Field>
                <Field label="Address" error={errors.address}>
                  <input
                    type="text"
                    value={form.address}
                    onChange={handleChange("address")}
                    className={inputClass(errors.address)}
                  />
                </Field>
                <div className="grid sm:grid-cols-3 gap-4">
                  <Field label="City" error={errors.city}>
                    <input
                      type="text"
                      value={form.city}
                      onChange={handleChange("city")}
                      className={inputClass(errors.city)}
                    />
                  </Field>
                  <Field label="Postal Code" error={errors.postalCode}>
                    <input
                      type="text"
                      value={form.postalCode}
                      onChange={handleChange("postalCode")}
                      className={inputClass(errors.postalCode)}
                    />
                  </Field>
                  <Field label="Country" error={errors.country}>
                    <input
                      type="text"
                      value={form.country}
                      onChange={handleChange("country")}
                      className={inputClass(errors.country)}
                    />
                  </Field>
                </div>
              </fieldset>

              <fieldset className="flex flex-col gap-4">
                <legend className="text-[11px] tracking-[0.3em] uppercase text-taupe mb-2">
                  Payment Details
                </legend>
                <Field label="Card Number" error={errors.cardNumber}>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="1234 5678 9012 3456"
                    value={form.cardNumber}
                    onChange={handleChange("cardNumber")}
                    className={inputClass(errors.cardNumber)}
                  />
                </Field>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Expiry" error={errors.cardExpiry}>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={form.cardExpiry}
                      onChange={handleChange("cardExpiry")}
                      className={inputClass(errors.cardExpiry)}
                    />
                  </Field>
                  <Field label="CVC" error={errors.cardCvc}>
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="123"
                      value={form.cardCvc}
                      onChange={handleChange("cardCvc")}
                      className={inputClass(errors.cardCvc)}
                    />
                  </Field>
                </div>
              </fieldset>

              <button
                type="submit"
                disabled={submitting}
                className="self-start inline-flex px-6 py-3 text-xs tracking-[0.2em] uppercase bg-crimson text-cream rounded-full hover:bg-crimson/85 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300"
              >
                {submitting ? "Placing Order..." : "Place Order"}
              </button>
            </form>

            {/* ------- summary ------- */}
            <div className="rounded-2xl border border-bronze/50 bg-obsidian-deep/40 p-6 h-fit">
              <h2 className="text-[11px] tracking-[0.3em] uppercase text-taupe mb-5">
                Order Summary
              </h2>
              <ul className="flex flex-col gap-3 mb-5">
                {items.map((item) => (
                  <li
                    key={item.slug}
                    className="flex justify-between text-sm text-bone/85"
                  >
                    <span>
                      {item.title}{" "}
                      <span className="text-taupe">×{item.quantity}</span>
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-2 pt-4 border-t border-bronze/40 text-sm">
                <div className="flex justify-between text-bone/70">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-bone/70">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-cream font-medium pt-2 border-t border-bronze/40">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[10px] tracking-[0.2em] uppercase text-taupe">
        {label}
      </span>
      {children}
      {error && <span className="text-[11px] text-crimson">{error}</span>}
    </label>
  );
}

function inputClass(error) {
  return `bg-transparent border-b ${
    error ? "border-crimson" : "border-bronze/50"
  } px-1 py-2 text-sm text-bone focus:outline-none focus:border-cream transition-colors duration-300`;
}