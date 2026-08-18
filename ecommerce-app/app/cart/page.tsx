"use client";

import Link from "next/link";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity
  );
  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );
  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-zinc-50 px-5 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            Your bag
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-tight">
            Your cart is empty.
          </h1>

          <p className="mt-4 text-zinc-500">
            Looks like you haven&apos;t added anything yet.
          </p>

          <Link
            href="/#shop"
            className="mt-8 inline-flex rounded-full bg-zinc-950 px-7 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
          >
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-5 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/#shop"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-black"
        >
          <ArrowLeft size={16} />
          Continue shopping
        </Link>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
          <section>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                  Your bag
                </p>

                <h1 className="mt-2 text-4xl font-black tracking-tight">
                  Shopping Cart
                </h1>
              </div>

              <span className="text-sm text-zinc-500">
                {items.length} {items.length === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="mt-8 space-y-4">
              {items.map((item) => (
                <div
                  key={item._id}
                  className="flex gap-5 rounded-3xl bg-white p-4 shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-28 rounded-2xl object-cover"
                  />

                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div className="flex justify-between gap-4">
                      <div>
                        <p className="text-xs text-zinc-400">
                          {item.category}
                        </p>

                        <h2 className="mt-1 font-semibold">
                          {item.name}
                        </h2>
                      </div>

                      <button
                        onClick={() =>
                          removeFromCart(item._id)
                        }
                        className="text-zinc-400 transition hover:text-red-500"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 rounded-full border border-zinc-200 px-3 py-1.5">
                        <button
                          onClick={() =>
                            decreaseQuantity(item._id)
                          }
                        >
                          <Minus size={14} />
                        </button>

                        <span className="min-w-5 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            increaseQuantity(item._id)
                          }
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <p className="font-bold">
                        $
                        {(item.price * item.quantity).toFixed(
                          2
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="h-fit rounded-3xl bg-zinc-950 p-7 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
              Summary
            </p>

            <h2 className="mt-3 text-2xl font-bold">
              Order summary
            </h2>

            <div className="mt-8 space-y-4 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-zinc-400">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="border-t border-zinc-800 pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <Link
  href="/checkout"
  className="mt-8 block w-full rounded-full bg-white py-4 text-center text-sm font-bold text-black transition hover:bg-zinc-200"
>
  Checkout
</Link>
          </aside>
        </div>
      </div>
    </main>
  );
}