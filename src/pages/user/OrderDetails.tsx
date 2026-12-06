
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  getMyOrderById,
  getMyOrderTimeline,
} from "../../api/orders.api";
import type {
  CustomerOrder,
  OrderTimeline,
} from "../../api/orders.api";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const statusStyles: Record<string, string> = {
  Pending: "bg-yellow-50 text-yellow-700",
  Processing: "bg-blue-50 text-blue-700",
  Printing: "bg-purple-50 text-purple-700",
  Completed: "bg-green-50 text-green-700",
  Cancelled: "bg-red-50 text-red-700",
};

export default function UserOrderDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [order, setOrder] = useState<CustomerOrder | null>(null);
  const [timeline, setTimeline] = useState<OrderTimeline | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrderDetails = useCallback(async () => {
    if (!id) {
      setError("Invalid order ID.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const [orderData, timelineData] = await Promise.all([
        getMyOrderById(id),
        getMyOrderTimeline(id),
      ]);

      setOrder(orderData);
      setTimeline(timelineData);
    } catch (err: any) {
      const message =
        err.response?.data?.message ||
        "Unable to load order details.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchOrderDetails();
  }, [fetchOrderDetails]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-gray-500">Loading order details...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
        <h2 className="text-xl font-bold text-gray-900">
          Order not found
        </h2>

        <p className="mt-2 text-gray-500">
          {error || "This order is unavailable."}
        </p>

        <button
          onClick={() => navigate("/account/orders")}
          className="mt-5 rounded-lg bg-[#37317F] px-5 py-2.5 text-white"
        >
          Back to My Orders
        </button>
      </div>
    );
  }

  const totalAmount =
    order.totalAmount ?? order.price ?? 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={() => navigate("/account/orders")}
          className="mb-3 text-sm font-medium text-[#37317F] hover:underline"
        >
          ← Back to My Orders
        </button>

        <p className="text-sm font-medium uppercase tracking-wide text-[#F36B21]">
          Customer Portal
        </p>

        <h1 className="mt-1 text-2xl font-bold text-gray-900">
          Order Details
        </h1>

        <p className="mt-1 text-gray-500">
          View your order information and track its progress.
        </p>
      </div>

      {/* Order overview */}
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-gray-500">Order ID</p>

            <h2 className="mt-1 text-xl font-bold text-gray-900">
              #{order._id.slice(-8).toUpperCase()}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Placed on {formatDate(order.createdAt)}
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${
              statusStyles[order.status] ||
              "bg-gray-100 text-gray-600"
            }`}
          >
            {order.status}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 border-t border-gray-100 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-sm text-gray-500">Printing Service</p>
            <p className="mt-1 font-semibold text-gray-900">
              {order.printingType}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Quantity</p>
            <p className="mt-1 font-semibold text-gray-900">
              {order.quantity}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Order Amount</p>
            <p className="mt-1 text-lg font-bold text-[#37317F]">
              {formatCurrency(totalAmount)}
            </p>
          </div>
        </div>

        {order.quotationId?.quotationNumber && (
          <div className="mt-5 rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-500">
              Original Quotation
            </p>

            <p className="mt-1 font-semibold text-gray-900">
              {order.quotationId.quotationNumber}
            </p>
          </div>
        )}
      </div>

      {/* Order items */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Order Items
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Items included in your printing order.
          </p>
        </div>

        {order.items && order.items.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-6 py-4 font-semibold">
                    Description
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Quantity
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Unit Price
                  </th>
                  <th className="px-6 py-4 text-right font-semibold">
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {order.items.map((item, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {item.description}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {item.quantity} {item.unit}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {formatCurrency(item.unitPrice)}
                    </td>

                    <td className="px-6 py-4 text-right font-medium text-gray-900">
                      {formatCurrency(item.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-6 text-sm text-gray-500">
            No individual item details are available for this order.
          </div>
        )}

        <div className="flex justify-end border-t border-gray-100 p-6">
          <div className="flex w-full justify-between text-lg font-bold sm:max-w-sm">
            <span className="text-gray-900">Total Amount</span>
            <span className="text-[#37317F]">
              {formatCurrency(totalAmount)}
            </span>
          </div>
        </div>
      </div>

      {/* Order tracking timeline */}
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Order Tracking
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Follow the progress of your printing order.
            </p>
          </div>

          <button
            onClick={fetchOrderDetails}
            className="w-fit text-sm font-medium text-[#37317F] hover:underline"
          >
            ↻ Refresh Status
          </button>
        </div>

        {timeline?.isCancelled ? (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-5">
            <h3 className="font-bold text-red-700">
              Order Cancelled
            </h3>

            <p className="mt-1 text-sm text-red-600">
              This order has been cancelled.
            </p>
          </div>
        ) : (
          <div className="mt-8">
            <div className="space-y-7">
              {timeline?.timeline.map((step, index) => (
                <div key={step.step} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        step.completed
                          ? "bg-[#37317F] text-white"
                          : "border-2 border-gray-200 bg-white text-gray-400"
                      }`}
                    >
                      {step.completed ? "✓" : index + 1}
                    </div>

                    {index !== timeline.timeline.length - 1 && (
                      <div
                        className={`mt-2 h-8 w-0.5 ${
                          step.completed
                            ? "bg-[#37317F]"
                            : "bg-gray-200"
                        }`}
                      />
                    )}
                  </div>

                  <div className="pt-1">
                    <h3
                      className={`font-semibold ${
                        step.completed
                          ? "text-gray-900"
                          : "text-gray-400"
                      }`}
                    >
                      {step.step}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {step.step === order.status
                        ? "Current order status"
                        : step.completed
                          ? "Completed"
                          : "Awaiting progress"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Last updated */}
      <p className="text-right text-xs text-gray-500">
        Last updated: {formatDate(order.updatedAt)}
      </p>
    </div>
  );
}
