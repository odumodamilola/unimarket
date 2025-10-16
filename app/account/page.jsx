"use client";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AccountPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg text-slate-600">Loading...</div>
      </div>
    );
  }

  if (!session?.user) {
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">My Account</h1>
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <div className="mb-4">
          <span className="block text-slate-600 font-medium mb-1">Name</span>
          <span className="block text-lg text-slate-800">
            {session.user.name}
          </span>
        </div>
        <div className="mb-4">
          <span className="block text-slate-600 font-medium mb-1">Email</span>
          <span className="block text-lg text-slate-800">
            {session.user.email}
          </span>
        </div>
        <div className="mb-4">
          <span className="block text-slate-600 font-medium mb-1">Role</span>
          <span className="block text-lg text-slate-800 capitalize">
            {session.user.role || "Customer"}
          </span>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="mt-6 w-full bg-slate-800 text-white py-2 rounded hover:bg-slate-900 transition font-semibold"
        >
          Sign Out
        </button>
      </div>
      {/* Future: Add password change, address management, etc. */}
    </div>
  );
}
