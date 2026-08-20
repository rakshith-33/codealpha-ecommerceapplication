"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { formatCurrency } from "@/lib/utils";
import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Heart,
  Search,
  ShoppingBag,
  Star,
  User,
  Zap,
} from "lucide-react";



const categories = [
  {
    name: "Tech",
    image:
      "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Fashion",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=700&q=80",
  },
];

type Product = {
  _id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  image: string;
};

export default function Home() {
const handleLogout = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("token");
  setUser(null);
  setShowAccount(false);
};

  const cartItems = useCartStore((state) => state.items);

const cartCount = cartItems.reduce(
  (total, item) => total + item.quantity,
  0
);
  const addToCart = useCartStore((state) => state.addToCart);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  type User = {
  name: string;
  email: string;
};

const [user, setUser] = useState<User | null>(() => {
  if (typeof window === "undefined") {
    return null;
  }

  const storedUser = localStorage.getItem("user");

  return storedUser ? JSON.parse(storedUser) : null;
});

const [showAccount, setShowAccount] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/products"
        );

        setProducts(response.data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


  return (
    <main className="min-h-screen bg-white text-zinc-950">
      {/* Announcement */}
      <div className="bg-zinc-950 px-4 py-2 text-center text-xs font-medium text-white">
        <span className="inline-flex items-center gap-2">
          <Zap size={13} />
              Free shipping on orders over {formatCurrency(75)}
        </span>
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          {/* Logo */}
          <a href="#" className="text-2xl font-black tracking-[-0.08em]">
            NOVA<span className="text-zinc-400">.</span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#" className="transition hover:text-zinc-500">
              Home
            </a>
            <a href="#shop" className="transition hover:text-zinc-500">
              Shop
            </a>
            <a href="#categories" className="transition hover:text-zinc-500">
              Categories
            </a>
            <a href="#about" className="transition hover:text-zinc-500">
              About
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <button className="hidden rounded-full p-3 transition hover:bg-zinc-100 sm:block">
              <Search size={19} strokeWidth={1.8} />
            </button>

           <div className="relative">
  <button
    onClick={() => setShowAccount(!showAccount)}
    className="rounded-full p-3 transition hover:bg-zinc-100"
  >
    <User size={19} strokeWidth={1.8} />
  </button>

  {showAccount && (
    <div className="absolute right-0 top-14 z-50 w-56 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xl">
      {user ? (
        <>
          <p className="text-sm font-semibold">{user.name}</p>

          <p className="mt-1 text-xs text-zinc-500">
            {user.email}
          </p>

          <button
            onClick={handleLogout}
            className="mt-4 w-full rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Logout
          </button>
        </>
      ) : (
        <Link
          href="/auth"
          onClick={() => setShowAccount(false)}
          className="block w-full rounded-xl bg-zinc-950 px-4 py-2.5 text-center text-sm font-semibold text-white"
        >
          Login / Register
        </Link>
      )}
    </div>
  )}
</div>

           <Link
  href="/cart"
  className="relative rounded-full p-3 transition hover:bg-zinc-100"
>
  <ShoppingBag size={19} strokeWidth={1.8} />

  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-zinc-950 px-1 text-[9px] font-bold text-white">
    {cartCount}
  </span>
</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-zinc-100">
        <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              New collection · 2026
            </div>

            <h1 className="max-w-xl text-5xl font-black leading-[0.95] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Designed for
              <br />
              <span className="text-zinc-400">your everyday.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-7 text-zinc-600 sm:text-lg">
              Discover carefully selected products made to fit your lifestyle.
              Simple, functional, and beautifully designed.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <motion.a
                href="#shop"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 rounded-full bg-zinc-950 px-7 py-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
              >
                Shop collection
                <ArrowRight size={17} />
              </motion.a>

              <a
                href="#categories"
                className="rounded-full border border-zinc-300 bg-white px-7 py-4 text-sm font-semibold transition hover:bg-zinc-50"
              >
                Explore categories
              </a>
            </div>

            <div className="mt-12 flex gap-8 border-t border-zinc-300 pt-6">
              <div>
                <p className="text-2xl font-bold">10k+</p>
                <p className="mt-1 text-xs text-zinc-500">Happy customers</p>
              </div>

              <div>
                <p className="text-2xl font-bold">4.9/5</p>
                <p className="mt-1 text-xs text-zinc-500">Average rating</p>
              </div>

              <div>
                <p className="text-2xl font-bold">24h</p>
                <p className="mt-1 text-xs text-zinc-500">Fast dispatch</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/60 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] bg-zinc-200 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=85"
                alt="NOVA collection"
                className="h-[480px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[560px]"
              />

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/30 bg-white/90 p-4 backdrop-blur-xl">
                <div>
                  <p className="text-xs font-medium text-zinc-500">
                    Featured collection
                  </p>
                  <p className="mt-1 font-bold">Essentials / 2026</p>
                </div>

                <ArrowRight size={20} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="flex items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              Browse
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Shop by category
            </h2>
          </div>

          <a
            href="#shop"
            className="hidden items-center gap-2 text-sm font-semibold sm:flex"
          >
            View all
            <ArrowRight size={16} />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((category, index) => (
            <motion.a
              href="#shop"
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-3xl bg-zinc-100"
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />

              <div className="absolute bottom-5 left-5 text-white">
                <p className="text-lg font-bold">{category.name}</p>
                <p className="mt-1 flex items-center gap-1 text-xs opacity-80">
                  Explore <ArrowRight size={13} />
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Products */}
<section id="shop" className="bg-zinc-50">
  <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
    <div className="flex items-end justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
          Curated for you
        </p>

        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Trending now
        </h2>
      </div>

      <button className="hidden items-center gap-2 text-sm font-semibold sm:flex">
        View all <ArrowRight size={16} />
      </button>
    </div>

    {loading ? (
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="animate-pulse">
            <div className="h-[340px] rounded-3xl bg-zinc-200" />
            <div className="mt-4 h-4 w-24 rounded bg-zinc-200" />
            <div className="mt-2 h-5 w-40 rounded bg-zinc-200" />
            <div className="mt-3 h-4 w-20 rounded bg-zinc-200" />
          </div>
        ))}
      </div>
    ) : (
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product, index) => (
          <motion.article
            key={product._id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="group"
          >
            <div className="relative overflow-hidden rounded-3xl bg-white">
              <img
                src={product.image}
                alt={product.name}
                className="h-[340px] w-full object-cover transition duration-700 group-hover:scale-105"
              />

              {product.oldPrice && (
                <div className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold">
                  SALE
                </div>
              )}

              <button className="absolute right-4 top-4 rounded-full bg-white/90 p-2.5 opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100">
                <Heart size={17} />
              </button>

             <button
  onClick={() =>
    addToCart({
      _id: product._id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
    })
  }
  className="absolute bottom-4 left-4 right-4 translate-y-3 rounded-full bg-zinc-950 py-3 text-sm font-semibold text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-zinc-800"
>
  Add to cart
</button>
            </div>

            <div className="px-1 pt-4">
              <p className="text-xs text-zinc-400">
                {product.category}
              </p>

              <h3 className="mt-1 font-semibold">
                {product.name}
              </h3>

              <div className="mt-2 flex items-center gap-2">
                <div className="flex items-center gap-1 text-xs">
                  <Star size={13} fill="currentColor" />
                  {product.rating}
                </div>

                <span className="text-xs text-zinc-400">
                  ({product.reviews})
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <span className="font-bold">
                  {formatCurrency(product.price)}
                </span>

                {product.oldPrice && (
                  <span className="text-sm text-zinc-400 line-through">
                    {formatCurrency(product.oldPrice)}
                  </span>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    )}
  </div>
</section>
      

      {/* Promo */}
      <section id="about" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-zinc-950 px-6 py-16 text-white sm:px-12 lg:px-20">
          <div className="relative z-10 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              Made to last
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Less noise.
              <br />
              More essentials.
            </h2>

            <p className="mt-5 leading-7 text-zinc-400">
              We believe great products don&apos;t need to shout. Every item in our
              collection is selected with quality, simplicity and everyday use
              in mind.
            </p>

            <button className="mt-8 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200">
              Discover NOVA
            </button>
          </div>

          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-zinc-700" />
          <div className="absolute -bottom-40 -right-10 h-96 w-96 rounded-full border border-zinc-800" />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <p className="text-2xl font-black tracking-[-0.08em]">NOVA.</p>
            <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-500">
              Modern essentials for everyday living. Designed simply, made
              beautifully.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold">Shop</h3>
            <div className="mt-4 space-y-3 text-sm text-zinc-500">
              <p>New arrivals</p>
              <p>Best sellers</p>
              <p>Collections</p>
              <p>Sale</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">Company</h3>
            <div className="mt-4 space-y-3 text-sm text-zinc-500">
              <p>About us</p>
              <p>Contact</p>
              <p>Privacy</p>
              <p>Terms</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">Stay in the loop</h3>
            <p className="mt-4 text-sm leading-6 text-zinc-500">
              Get updates about new products and exclusive offers.
            </p>

            <div className="mt-4 flex overflow-hidden rounded-full border border-zinc-200">
              <input
                placeholder="Your email"
                className="min-w-0 flex-1 px-4 py-3 text-sm outline-none"
              />
              <button className="bg-zinc-950 px-5 text-sm font-semibold text-white">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-200 py-6 text-center text-xs text-zinc-400">
          © 2026 NOVA. All rights reserved.
        </div>
        
      </footer>
    </main>
  );
}