"use client";
import {
  Search,
  ShoppingCart,
  User,
  LogOut,
  Settings,
  Box,
  Plus,
  Shield,
  CreditCard,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useSession, signOut } from "next-auth/react";

import AccountModal from "./AccountModal";

function AvatarDropdown({ user }) {
  const [open, setOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);

  return (
    <div className="relative">
      <button
        className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 text-white"
        onClick={() => setOpen((v) => !v)}
        aria-label="Account menu"
      >
        <User size={24} />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl z-50 border border-slate-100">
          <div className="flex items-center gap-3 px-6 py-5 border-b">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center text-white">
              <User size={32} />
            </div>
            <div>
              <div className="font-semibold text-slate-800">{user.name}</div>
              <div className="text-slate-500 text-sm">{user.email}</div>
            </div>
          </div>
          <div className="flex flex-col py-2">
            <button
              className="flex items-center gap-3 px-6 py-3 hover:bg-slate-50 transition text-slate-700 w-full text-left"
              onClick={() => {
                setOpen(false);
                setAccountModalOpen(true);
              }}
            >
              <Settings size={18} />
              Manage account
            </button>
            <Link
              href="/orders"
              className="flex items-center gap-3 px-6 py-3 hover:bg-slate-50 transition text-slate-700"
              onClick={() => setOpen(false)}
            >
              <Box size={18} />
              My Orders
            </Link>
            <button
              onClick={() => {
                setOpen(false);
                signOut({ callbackUrl: "/" });
              }}
              className="flex items-center gap-3 px-6 py-3 hover:bg-slate-50 transition text-slate-700 w-full text-left"
            >
              <LogOut size={18} />
              Sign out
            </button>
          </div>
          <div className="border-t px-6 py-3 flex items-center gap-3">
            <Plus size={18} />
            <span className="text-slate-600 text-sm">Add account</span>
          </div>
          <div className="px-6 py-2 text-xs text-orange-500 bg-orange-50 rounded-b-2xl text-center">
            Development mode
          </div>
        </div>
      )}
      {accountModalOpen && (
        <AccountModal
          open={accountModalOpen}
          onClose={() => setAccountModalOpen(false)}
        />
      )}
    </div>
  );
}

const Navbar = () => {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [search, setSearch] = useState("");
  const cartCount = useSelector((state) => state.cart.total);

  const handleSearch = (e) => {
    e.preventDefault();
    router.push(`/shop?search=${search}`);
  };

  return (
    <nav className="relative bg-white">
      <div className="mx-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto py-4 transition-all">
          <Link
            href="/"
            className="relative text-4xl font-semibold text-slate-700"
          >
            <span className="text-green-600">fuo</span>market
            <span className="text-green-600 text-5xl leading-0">.</span>
            <p className="absolute text-xs font-semibold -top-1 -right-8 px-3 p-0.5 rounded-full flex items-center gap-2 text-white bg-green-500">
              plus
            </p>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden sm:flex items-center gap-4 lg:gap-8 text-slate-600">
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/store">Seller</Link>
            <Link href="/admin">Admin</Link>
            <form
              onSubmit={handleSearch}
              className="hidden xl:flex items-center w-xs text-sm gap-2 bg-slate-100 px-4 py-3 rounded-full"
            >
              <Search size={18} className="text-slate-600" />
              <input
                className="w-full bg-transparent outline-none placeholder-slate-600"
                type="text"
                placeholder="Search products"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                required
              />
            </form>
            <Link
              href="/cart"
              className="relative flex items-center gap-2 text-slate-600"
            >
              <ShoppingCart size={18} />
              Cart
              <button className="absolute -top-1 left-3 text-[8px] text-white bg-slate-600 size-3.5 rounded-full">
                {cartCount}
              </button>
            </Link>
            {status === "loading" ? (
              <span className="text-slate-500">Loading...</span>
            ) : session?.user ? (
              <AvatarDropdown user={session.user} />
            ) : (
              <Link href="/auth/login">
                <button className="flex items-center gap-2 px-5 py-2 bg-indigo-500 hover:bg-indigo-600 text-sm transition text-white rounded-full">
                  <User size={18} />
                  Login
                </button>
              </Link>
            )}
          </div>

          {/* Mobile User Button */}
          <div className="sm:hidden">
            {status === "loading" ? (
              <span className="text-slate-500">Loading...</span>
            ) : session?.user ? (
              <AvatarDropdown user={session.user} />
            ) : (
              <Link href="/auth/login">
                <button className="px-7 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-sm transition text-white rounded-full">
                  Login
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
      <hr className="border-gray-300" />
    </nav>
  );
};

export default Navbar;
