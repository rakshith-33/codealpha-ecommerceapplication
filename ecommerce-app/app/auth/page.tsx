"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";

export default function AuthPage() {
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const endpoint = isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/register";

      const body = isLogin
        ? { email, password }
        : { name, email, password };

      const response = await axios.post(endpoint, body);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      router.push("/");
    } catch (err) {
      const errorMessage =
        (err instanceof axios.AxiosError
          ? err.response?.data?.message
          : null) || "Something went wrong. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-50">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Left visual */}
        <div className="relative hidden overflow-hidden bg-zinc-950 lg:block">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85"
            alt="NOVA store"
            className="absolute inset-0 h-full w-full object-cover opacity-70"
          />

          <div className="absolute inset-0 bg-black/45" />

          <div className="absolute left-12 top-12 text-2xl font-black tracking-[-0.08em] text-white">
            NOVA<span className="text-zinc-400">.</span>
          </div>

          <div className="absolute bottom-12 left-12 max-w-lg text-white">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-300">
              Welcome to NOVA
            </p>

            <h1 className="mt-4 text-5xl font-black leading-tight">
              Everyday essentials.
              <br />
              Beautifully simple.
            </h1>

            <p className="mt-5 max-w-md leading-7 text-zinc-300">
              Discover carefully selected products designed
              for modern everyday living.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">

            <Link
              href="/"
              className="text-2xl font-black tracking-[-0.08em]"
            >
              NOVA<span className="text-zinc-400">.</span>
            </Link>

            <div className="mt-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                {isLogin ? "Welcome back" : "Join NOVA"}
              </p>

              <h2 className="mt-3 text-4xl font-black tracking-tight">
                {isLogin ? "Sign in" : "Create account"}
              </h2>

              <p className="mt-3 text-sm text-zinc-500">
                {isLogin
                  ? "Sign in to continue shopping."
                  : "Create your account and start exploring."}
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5"
            >
              {!isLogin && (
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Name
                  </label>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 outline-none transition focus:border-zinc-950"
                  />
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 outline-none transition focus:border-zinc-950"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Password
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 outline-none transition focus:border-zinc-950"
                />
              </div>

              {error && (
                <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-zinc-950 py-4 text-sm font-bold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? "Please wait..."
                  : isLogin
                    ? "Sign in"
                    : "Create account"}
              </button>
            </form>

            <div className="mt-7 text-center text-sm text-zinc-500">
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}{" "}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                }}
                className="font-semibold text-zinc-950 underline underline-offset-4"
              >
                {isLogin ? "Create one" : "Sign in"}
              </button>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}