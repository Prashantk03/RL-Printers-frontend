
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  getMyOrders,
} from "../../api/orders.api";
import type { CustomerOrder } from "../../api/orders.api";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const statusStyles: Record<string, string> = {
  Pending: "bg-yellow-50 text-yellow-700",
  Processing: "bg-blue-50 text-blue-700",
  Printing: "bg-purple-50 text-purple-700",
  Completed: "bg-green-50 text-green-700",
  Cancelled: "bg-red-50 text-red-700",
};

export default function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyOrders();
      setOrders(data);
    } catch (err: any) {
      const message =
        err.response?.data?.message || "Unable to load your orders.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-gray-500">Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-[#F36B21]">
            Customer Portal
          </p>

          <h1 className="mt-1 text-2xl font-bold text-gray-900">
            My Orders
          </h1>

          <p className="mt-1 text-gray-500">
            Track and manage your printing orders.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          disabled={loading}
          className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
        >
          ↻ Refresh Orders
        </button>
      </div>

      {/* Error state */}
      {error && orders.length === 0 && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-700">{error}</p>

          <button
            onClick={fetchOrders}
            className="mt-4 rounded-lg bg-[#37317F] px-5 py-2.5 text-white"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty state */}
      {!error && orders.length === 0 && (
        <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-50 text-3xl">
            📦
          </div>

          <h2 className="mt-5 text-xl font-bold text-gray-900">
            No Orders Yet
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
            Once you accept a quotation, your printing order will
            appear here. You can track its progress from this page.
          </p>

          <button
            onClick={() => navigate("/account/quotations")}
            className="mt-6 rounded-lg bg-[#37317F] px-6 py-3 font-medium text-white transition hover:bg-[#29245F]"
          >
            View My Quotations
          </button>
        </div>
      )}

      {/* Order list */}
      {orders.length > 0 && (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">
              Your Orders
            </h2>

            <span className="rounded-full bg-purple-50 px-3 py-1 text-sm font-semibold text-[#37317F]">
              {orders.length} {orders.length === 1 ? "Order" : "Orders"}
            </span>
          </div>

          <div className="space-y-5">
            {orders.map((order) => {
              const total =
                order.totalAmount ?? order.price ?? 0;

              return (
                <div
                  key={order._id}
                  className="rounded-xl border border-gray-200 bg-white p-5 transition hover:border-[#37317F]/30 sm:p-6"
                >
                  {/* Order header */}
                  <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                        Order ID
                      </p>

                      <h3 className="mt-1 font-bold text-gray-900">
                        #{order._id.slice(-8).toUpperCase()}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Ordered on {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full px-4 py-2 text-xs font-semibold ${
                        statusStyles[order.status] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  {/* Order information */}
                  <div className="grid grid-cols-1 gap-5 py-5 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <p className="text-sm text-gray-500">
                        Printing Service
                      </p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {order.printingType}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        Quantity
                      </p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {order.quantity}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">
                        Order Amount
                      </p>

                      <p className="mt-1 font-bold text-[#37317F]">
                        {formatCurrency(total)}
                      </p>
                    </div>
                  </div>

                  {/* Quotation reference */}
                  {order.quotationId?.quotationNumber && (
                    <div className="rounded-lg bg-gray-50 p-4">
                      <p className="text-xs text-gray-500">
                        Original Quotation
                      </p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {order.quotationId.quotationNumber}
                      </p>
                    </div>
                  )}

                  {/* Order items */}
                  {order.items && order.items.length > 0 && (
                    <div className="mt-5 border-t border-gray-100 pt-5">
                      <h4 className="mb-3 text-sm font-semibold text-gray-900">
                        Order Items
                      </h4>

                      <div className="space-y-3">
                        {order.items.map((item, index) => (
                          <div
                            key={index}
                            className="flex flex-col justify-between gap-1 text-sm sm:flex-row"
                          >
                            <span className="text-gray-600">
                              {item.description} — {item.quantity}{" "}
                              {item.unit}
                            </span>

                            <span className="font-medium text-gray-900">
                              {formatCurrency(item.amount)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Footer */}
                  <div className="mt-5 flex flex-col justify-between gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center">
                    <p className="text-xs text-gray-500">
                      Last updated: {formatDate(order.updatedAt)}
                    </p>

                    <button
                      onClick={() =>
                        navigate(`/account/orders/${order._id}`)
                      }
                      className="rounded-lg bg-[#37317F] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#29245F]"
                    >
                      View Order Details →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
