"use client";

import Link from "next/link";
import { ArrowLeft, TrendingUp, Sparkles } from "lucide-react";

const trendingItems = [
  {
    title: "Everyday Essentials",
    description: "Clean, useful products made for modern living.",
  },
  {
    title: "Tech Favorites",
    description: "Smart gadgets and accessories people are loving.",
  },
  {
    title: "New Arrivals",
    description: "Fresh picks recently added to the NOVA collection.",
  },
  {
    title: "Best Sellers",
    description: "The products getting the most attention right now.",
  },
];

export default function TrendingPage() {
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

        <div className="mt-12">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-950 text-white">
              <TrendingUp size={20} />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                Discover
              </p>

              <h1 className="text-4xl font-black tracking-tight">
                Trending
              </h1>
            </div>
          </div>

          <p className="mt-5 max-w-xl text-zinc-500">
            Explore what&apos;s getting attention across the NOVA
            collection.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {trendingItems.map((item, index) => (
            <div
              key={item.title}
              className="group rounded-3xl border border-zinc-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-black text-zinc-300">
                  0{index + 1}
                </span>

                <Sparkles
                  size={18}
                  className="text-zinc-400 transition group-hover:rotate-12 group-hover:text-zinc-950"
                />
              </div>

              <h2 className="mt-10 text-2xl font-black">
                {item.title}
              </h2>

              <p className="mt-3 leading-7 text-zinc-500">
                {item.description}
              </p>

              <Link
                href="/#shop"
                className="mt-7 inline-flex rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
              >
                Explore
              </Link>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}