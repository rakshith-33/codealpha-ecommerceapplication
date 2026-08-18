"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

export default function CheckoutPage() {
  const router = useRouter();

  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = async (
    e: FormEvent
  ) => {
    e.preventDefault();

    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/auth");
      return;
    }

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    try {
      setLoading(true);

      const orderItems = items.map((item) => ({
        product: item._id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      }));

      await axios.post(
        "http://localhost:5000/api/orders",
        {
          items: orderItems,
          totalAmount: subtotal,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      clearCart();
      setSuccess(true);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
            "Unable to place your order."
        );
      } else {
        setError("Unable to place your order.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-5">
        <div className="w-full max-w-lg rounded-[2rem] bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
            <CheckCircle2
              size={32}
              className="text-green-600"
            />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            Order confirmed
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight">
            Thank you!
          </h1>

          <p className="mt-4 leading-7 text-zinc-500">
            Your order has been placed successfully.
            We&apos;ll get it ready for dispatch soon.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="flex-1 rounded-full bg-zinc-950 py-3.5 text-sm font-semibold text-white transition hover:bg-zinc-800"
            >
              Continue shopping
            </Link>

            <Link
              href="/orders"
              className="flex-1 rounded-full border border-zinc-200 py-3.5 text-sm font-semibold transition hover:bg-zinc-50"
            >
              View orders
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-5">
        <div className="text-center">
          <h1 className="text-4xl font-black">
            Your cart is empty.
          </h1>

          <p className="mt-3 text-zinc-500">
            Add something before checking out.
          </p>

          <Link
            href="/#shop"
            className="mt-7 inline-flex rounded-full bg-zinc-950 px-7 py-3.5 text-sm font-semibold text-white"
          >
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-5 py-12 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-black"
        >
          <ArrowLeft size={16} />
          Back to cart
        </Link>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <section>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              Secure checkout
            </p>

            <h1 className="mt-3 text-4xl font-black tracking-tight">
              Checkout
            </h1>

            <form
              onSubmit={handlePlaceOrder}
              className="mt-8 space-y-5"
            >
              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold">
                  Contact information
                </h2>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    required
                    className="rounded-2xl border border-zinc-200 px-4 py-3.5 outline-none focus:border-zinc-950"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    required
                    className="rounded-2xl border border-zinc-200 px-4 py-3.5 outline-none focus:border-zinc-950"
                  />
                </div>
              </div>

              <div className="rounded-3xl bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold">
                  Delivery address
                </h2>

                <div className="mt-5 space-y-4">
                  <input
                    value={address}
                    onChange={(e) =>
                      setAddress(e.target.value)
                    }
                    placeholder="Street address"
                    required
                    className="w-full rounded-2xl border border-zinc-200 px-4 py-3.5 outline-none focus:border-zinc-950"
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      value={city}
                      onChange={(e) =>
                        setCity(e.target.value)
                      }
                      placeholder="City"
                      required
                      className="rounded-2xl border border-zinc-200 px-4 py-3.5 outline-none focus:border-zinc-950"
                    />

                    <input
                      value={postalCode}
                      onChange={(e) =>
                        setPostalCode(e.target.value)
                      }
                      placeholder="Postal code"
                      required
                      className="rounded-2xl border border-zinc-200 px-4 py-3.5 outline-none focus:border-zinc-950"
                    />
                  </div>
                </div>
              </div>

              {error && (
                <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-zinc-950 py-4 text-sm font-bold text-white transition hover:bg-zinc-800 disabled:opacity-60"
              >
                {loading
                  ? "Placing order..."
                  : `Place order · $${subtotal.toFixed(2)}`}
              </button>
            </form>
          </section>

          <aside className="h-fit rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              Your order
            </p>

            <div className="mt-6 space-y-5">
              {items.map((item) => (
                <div
                  key={item._id}
                  className="flex gap-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <p className="text-sm font-semibold">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-zinc-400">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="text-sm font-bold">
                    $
                    {(item.price * item.quantity).toFixed(
                      2
                    )}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-zinc-100 pt-5">
              <div className="flex justify-between">
                <span className="text-sm text-zinc-500">
                  Subtotal
                </span>

                <span className="font-bold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="mt-3 flex justify-between">
                <span className="text-sm text-zinc-500">
                  Shipping
                </span>

                <span className="text-sm font-semibold">
                  Free
                </span>
              </div>

              <div className="mt-5 flex justify-between border-t border-zinc-100 pt-5">
                <span className="font-bold">Total</span>

                <span className="text-xl font-black">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}