"use client";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { User, Shield, CreditCard, X } from "lucide-react";

const SECTIONS = [
  { key: "profile", label: "Profile", icon: User },
  { key: "security", label: "Security", icon: Shield },
  { key: "billing", label: "Billing", icon: CreditCard },
];

export default function AccountModal({ open, onClose }) {
  const { data: session } = useSession();
  const [section, setSection] = useState("profile");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="relative bg-white rounded-3xl shadow-2xl flex w-full max-w-4xl min-h-[600px]">
        {/* Sidebar */}
        <aside className="w-64 bg-white rounded-l-3xl shadow flex flex-col py-10 px-6 border-r">
          <h2 className="text-2xl font-bold mb-2 text-slate-800">Account</h2>
          <p className="text-slate-500 mb-8">Manage your account info.</p>
          <nav className="flex flex-col gap-2">
            {SECTIONS.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setSection(key)}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-left transition ${
                  section === key
                    ? "bg-slate-100 text-slate-900 font-semibold"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Icon size={20} />
                {label}
              </button>
            ))}
          </nav>
          <div className="mt-auto pt-8">
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="w-full bg-slate-800 text-white py-2 rounded hover:bg-slate-900 transition font-semibold"
            >
              Sign Out
            </button>
          </div>
        </aside>
        {/* Main Content */}
        <main className="flex-1 bg-white rounded-r-3xl shadow p-10 min-h-[500px]">
          <button
            className="absolute top-6 right-6 text-slate-400 hover:text-slate-700"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={28} />
          </button>
          {section === "profile" && (
            <section>
              <h3 className="text-xl font-bold mb-6">Profile details</h3>
              <div className="flex items-center gap-6 mb-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center text-white text-3xl font-bold">
                  <User size={40} />
                </div>
                <div>
                  <div className="text-lg font-semibold">
                    {session.user.name}
                  </div>
                  <div className="text-slate-500">{session.user.email}</div>
                </div>
                <button className="ml-auto text-green-600 font-medium hover:underline">
                  Update profile
                </button>
              </div>
              <div className="mb-6">
                <div className="font-medium mb-2">Email addresses</div>
                <div className="flex items-center gap-2">
                  <span>{session.user.email}</span>
                  <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs">
                    Primary
                  </span>
                </div>
                <button className="mt-2 text-green-600 hover:underline text-sm font-medium">
                  + Add email address
                </button>
              </div>
              <div>
                <div className="font-medium mb-2">Connected accounts</div>
                <button className="text-green-600 hover:underline text-sm font-medium">
                  + Connect account
                </button>
              </div>
            </section>
          )}
          {section === "security" && (
            <section>
              <h3 className="text-xl font-bold mb-6">Security</h3>
              <div className="mb-6 flex items-center justify-between">
                <span>Password</span>
                <span className="font-mono text-lg">••••••••</span>
                <button className="text-green-600 font-medium hover:underline">
                  Update password
                </button>
              </div>
              <div className="mb-6">
                <div className="font-medium mb-2">Active devices</div>
                <div className="flex items-center gap-2">
                  <span className="bg-slate-200 px-2 py-1 rounded text-xs">
                    Windows
                  </span>
                  <span className="bg-slate-100 px-2 py-1 rounded text-xs">
                    This device
                  </span>
                  <span className="text-slate-500 text-xs">
                    Chrome 141.0.0.0
                  </span>
                  <span className="text-slate-500 text-xs">Ibadan, NG</span>
                  <span className="text-slate-500 text-xs">
                    Yesterday at 11:38 PM
                  </span>
                </div>
              </div>
              <div>
                <div className="font-medium mb-2">Delete account</div>
                <button className="text-red-600 font-medium hover:underline">
                  Delete account
                </button>
              </div>
            </section>
          )}
          {section === "billing" && (
            <section>
              <h3 className="text-xl font-bold mb-6">Billing</h3>
              <div className="mb-6">
                <div className="font-medium mb-2">Subscription</div>
                <div className="flex items-center gap-2">
                  <span className="bg-slate-100 px-2 py-1 rounded text-xs">
                    Free
                  </span>
                  <span className="font-semibold">$0</span>
                </div>
                <button className="mt-2 text-green-600 hover:underline text-sm font-medium">
                  Switch plans
                </button>
              </div>
              <div>
                <div className="font-medium mb-2">Payment methods</div>
                <button className="text-green-600 hover:underline text-sm font-medium">
                  + Add new payment method
                </button>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
