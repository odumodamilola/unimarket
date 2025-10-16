"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function OrdersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    } else if (status === "authenticated" && session?.user?.id) {
      fetch(`/api/orders?userId=${session.user.id}`)
        .then((res) => res.json())
        .then((data) => {
          setOrders(data.orders || []);
          setLoadingOrders(false);
        })
        .catch(() => setLoadingOrders(false));
    }
  }, [status, session, router]);

  if (status === "loading" || loadingOrders) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-slate-500 text-lg">Loading orders...</span>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      {orders.length === 0 ? (
        <div className="text-slate-600">You have no orders yet.</div>
      ) : (
        <ul className="space-y-6">
          {orders.map((order) => (
            <li
              key={order.id}
              className="border rounded-lg p-4 bg-white shadow-sm"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-slate-700">
                  Order #{order.id}
                </span>
                <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-700 font-medium">
                  {order.status}
                </span>
              </div>
              <div className="text-sm text-slate-600 mb-2">
                Total: <span className="font-bold">${order.total}</span>
              </div>
              <div className="text-xs text-slate-500">
                Placed on: {new Date(order.createdAt).toLocaleDateString()}
              </div>
              {order.orderItems && order.orderItems.length > 0 && (
                <div className="mt-3">
                  <div className="font-medium text-slate-700 mb-1">Items:</div>
                  <ul className="list-disc ml-6 text-sm">
                    {order.orderItems.map((item, idx) => (
                      <li key={idx}>
                        {item.quantity}x {item.product?.name || "Product"}
                        {" - "}
                        <span className="text-slate-500">${item.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
