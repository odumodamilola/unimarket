"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Image from "next/image";
import { assets } from "@/assets/assets";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    if (data.success) {
      toast.success("Registration successful! Please login.");
      router.push("/auth/login");
    } else {
      // Ensure toast.error only receives a string
      const errorMessage =
        typeof data.error === "string"
          ? data.error
          : data.error && data.error.message
            ? data.error.message
            : "Registration failed";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-blue-100">
      <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row items-center justify-center gap-10 py-16 px-4">
        <div className="hidden md:flex flex-1 flex-col items-center justify-center">
          <div className="bg-green-200 rounded-3xl p-8 flex flex-col items-center">
            <Image
              src={assets.hero_model_img}
              alt="Register Illustration"
              width={220}
              height={220}
              className="rounded-2xl mb-6"
            />
            <h2 className="text-3xl font-bold text-slate-700 mb-2 text-center">
              Join Fuo Market
            </h2>
            <p className="text-slate-600 text-center max-w-xs">
              Create your account and start shopping or selling the best gadgets
              at trusted prices.
            </p>
          </div>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex-1 bg-white p-8 rounded-3xl shadow-xl w-full max-w-md flex flex-col justify-center"
        >
          <h2 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-slate-600 to-green-400 bg-clip-text text-transparent">
            Create your account
          </h2>
          <div className="mb-4">
            <label className="block text-slate-700 mb-2 font-medium">
              Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              className="w-full p-3 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-slate-700 mb-2 font-medium">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="you@email.com"
              className="w-full p-3 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-slate-700 mb-2 font-medium">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full p-3 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-slate-800 text-white py-3 rounded-md font-semibold hover:bg-slate-900 transition"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <a
              href="/auth/login"
              className="text-green-600 hover:underline font-medium"
            >
              Login
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
