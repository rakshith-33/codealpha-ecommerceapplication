"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { ArrowLeft, Package, ShoppingBag } from "lucide-react";

type OrderItem = {
  product: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
};

type Order = {
  _id: string;
  items: OrderItem[];
  totalAmount: number;
  status: string;
  createdAt: string;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please sign in to view your orders.");
          return;
        }

        const response = await axios.get(
          "http://localhost:5000/api/orders/my-orders",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setOrders(response.data);
      } catch (err: unknown) {
        if (axios.isAxiosError(err)) {
          setError(
            err.response?.data?.message ||
              "Failed to load orders."
          );
        } else {
          setError("Failed to load orders.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <main className="min-h-screen bg-zinc-50 px-5 py-12 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-black"
        >
          <ArrowLeft size={16} />
          Back to shopping
        </Link>

        <div className="mt-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            Your account
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight">
            My Orders
          </h1>

          <p className="mt-3 text-zinc-500">
            Track your recent purchases and order history.
          </p>
        </div>

        {loading && (
          <div className="mt-10 space-y-4">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="h-40 animate-pulse rounded-3xl bg-white"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mt-10 rounded-3xl bg-white p-10 text-center shadow-sm">
            <Package
              size={40}
              className="mx-auto text-zinc-300"
            />

            <h2 className="mt-5 text-xl font-bold">
              {error}
            </h2>

            <Link
              href="/auth"
              className="mt-6 inline-flex rounded-full bg-zinc-950 px-7 py-3 text-sm font-semibold text-white"
            >
              Sign in
            </Link>
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="mt-10 rounded-3xl bg-white p-12 text-center shadow-sm">
            <ShoppingBag
              size={42}
              className="mx-auto text-zinc-300"
            />

            <h2 className="mt-5 text-2xl font-bold">
              No orders yet
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Your completed purchases will appear here.
            </p>

            <Link
              href="/#shop"
              className="mt-7 inline-flex rounded-full bg-zinc-950 px-7 py-3.5 text-sm font-semibold text-white"
            >
              Start shopping
            </Link>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="mt-10 space-y-5">
            {orders.map((order) => (
              <div
                key={order._id}
                className="overflow-hidden rounded-3xl bg-white shadow-sm"
              >
                <div className="flex flex-col gap-4 border-b border-zinc-100 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-zinc-400">
                      Order
                    </p>

                    <p className="mt-1 font-mono text-sm font-semibold">
                      #{order._id.slice(-8).toUpperCase()}
                    </p>

                    <p className="mt-1 text-xs text-zinc-400">
                      {new Date(
                        order.createdAt
                      ).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="rounded-full bg-green-50 px-4 py-2 text-xs font-bold capitalize text-green-700">
                      {order.status}
                    </span>

                    <p className="text-lg font-black">
                      ${order.totalAmount.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-zinc-100">
                  {order.items.map((item, index) => (
                    <div
                      key={`${order._id}-${index}`}
                      className="flex items-center gap-4 p-5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 rounded-2xl object-cover"
                      />

                      <div className="flex-1">
                        <h3 className="font-semibold">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-sm text-zinc-400">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="font-bold">
                        $
                        {(
                          item.price * item.quantity
                        ).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}