"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Image from "next/image";
import { assets } from "@/assets/assets";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });
    setLoading(false);
    if (res?.error) {
      toast.error(res.error);
    } else {
      toast.success("Login successful!");
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-blue-100">
      <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row items-center justify-center gap-10 py-16 px-4">
        <div className="hidden md:flex flex-1 flex-col items-center justify-center">
          <div className="bg-blue-200 rounded-3xl p-8 flex flex-col items-center">
            <Image
              src={assets.hero_product_img1}
              alt="Login Illustration"
              width={220}
              height={220}
              className="rounded-2xl mb-6"
            />
            <h2 className="text-3xl font-bold text-slate-700 mb-2 text-center">
              Welcome Back!
            </h2>
            <p className="text-slate-600 text-center max-w-xs">
              Sign in to your Fuo Market account and continue shopping or
              managing your store.
            </p>
          </div>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex-1 bg-white p-8 rounded-3xl shadow-xl w-full max-w-md flex flex-col justify-center"
        >
          <h2 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-slate-600 to-blue-400 bg-clip-text text-transparent">
            Login to Fuo Market
          </h2>
          <div className="mb-4">
            <label className="block text-slate-700 mb-2 font-medium">
              Email
            </label>
            <input
              type="email"
              placeholder="you@email.com"
              className="w-full p-3 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-slate-700 mb-2 font-medium">
              Password
            </label>
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-slate-800 text-white py-3 rounded-md font-semibold hover:bg-slate-900 transition"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
          <p className="mt-6 text-center text-sm text-slate-600">
            Don't have an account?{" "}
            <a
              href="/auth/register"
              className="text-blue-600 hover:underline font-medium"
            >
              Register
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
