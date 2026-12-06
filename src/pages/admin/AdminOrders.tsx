
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  FiSearch,
  FiRefreshCw,
  FiShoppingBag,
} from "react-icons/fi";

import api from "../../api/axios";

type OrderStatus =
  | "Pending"
  | "Processing"
  | "Printing"
  | "Completed"
  | "Cancelled";

interface Order {
  _id: string;
  user?: {
    name: string;
    email: string;
  };
  printingType: string;
  width: number;
  height: number;
  unit: string;
  quantity: number;
  designFile?: string;
  message?: string;
  status: OrderStatus;
  price?: number;
  createdAt: string;
}

const statuses: OrderStatus[] = [
  "Pending",
  "Processing",
  "Printing",
  "Completed",
  "Cancelled",
];

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const navigate = useNavigate();

  // Fetch all orders
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);

      const response = await api.get<Order[]>("/orders");

      setOrders(response.data);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Failed to fetch orders"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Search and filter orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const customerName = order.user?.name || "";
      const customerEmail = order.user?.email || "";

      const matchesSearch =
        order._id.toLowerCase().includes(search.toLowerCase()) ||
        customerName.toLowerCase().includes(search.toLowerCase()) ||
        customerEmail.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  // Update order status
  const handleStatusChange = async (
    orderId: string,
    newStatus: OrderStatus
  ) => {
    try {
      setUpdatingId(orderId);

      await api.patch(`/orders/${orderId}`, {
        status: newStatus,
      });

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === orderId
            ? { ...order, status: newStatus }
            : order
        )
      );

      toast.success("Order status updated successfully");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Failed to update order status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusStyle = (status: OrderStatus) => {
    const styles: Record<OrderStatus, string> = {
      Pending: "bg-yellow-100 text-yellow-700",
      Processing: "bg-blue-100 text-blue-700",
      Printing: "bg-purple-100 text-purple-700",
      Completed: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700",
    };

    return styles[status];
  };

  return (
    <div className="min-h-screen bg-gray-100 p-5 md:p-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            Orders Management
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            Manage and track all customer orders.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-white border rounded-lg px-4 py-3 hover:bg-gray-50 transition disabled:opacity-50"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Order Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {[
          { label: "Total Orders", value: orders.length },
          {
            label: "Pending",
            value: orders.filter((o) => o.status === "Pending").length,
          },
          {
            label: "Processing",
            value: orders.filter((o) => o.status === "Processing").length,
          },
          {
            label: "Printing",
            value: orders.filter((o) => o.status === "Printing").length,
          },
          {
            label: "Completed",
            value: orders.filter((o) => o.status === "Completed").length,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-white border rounded-xl p-4"
          >
            <p className="text-sm text-gray-500">{item.label}</p>
            <h2 className="text-2xl font-bold mt-2">
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="bg-white border rounded-xl p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">

          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Order ID, customer or email..."
              className="w-full border rounded-lg pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border rounded-lg px-4 py-3 outline-none bg-white"
          >
            <option value="All">All Statuses</option>

            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border rounded-xl overflow-hidden">

        <div className="p-5 border-b flex items-center justify-between">
          <div>
            <h2 className="font-bold text-lg">All Orders</h2>
            <p className="text-sm text-gray-500 mt-1">
              {filteredOrders.length} orders found
            </p>
          </div>

          <FiShoppingBag size={22} className="text-gray-500" />
        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-sm text-left">

            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">Order ID</th>
                <th className="px-5 py-4 font-medium">Customer</th>
                <th className="px-5 py-4 font-medium">Printing Type</th>
                <th className="px-5 py-4 font-medium">Dimensions</th>
                <th className="px-5 py-4 font-medium">Quantity</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y">

              {loading ? (
                <tr>
                  <td colSpan={7} className="text-center py-16">
                    <FiRefreshCw className="animate-spin mx-auto mb-3" size={24} />
                    Loading orders...
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-16">
                    <FiShoppingBag
                      size={32}
                      className="mx-auto text-gray-300 mb-3"
                    />
                    <p className="font-medium text-gray-600">
                      No orders found
                    </p>
                    <p className="text-gray-400 text-xs mt-1">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr
                    key={order._id}
                    onClick={() => navigate(`/admin/orders/${order._id}`)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        navigate(`/admin/orders/${order._id}`);
                      }
                    }}
                    tabIndex={0}
                    role="link"
                    aria-label={`View order ${order._id}`}
                    className="hover:bg-gray-50 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-inset focus:ring-black"
                  >
                    <td className="px-5 py-4 font-semibold whitespace-nowrap">
                      #{order._id.slice(-6).toUpperCase()}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium">
                        {order.user?.name || "Unknown"}
                      </p>
                      <p className="text-xs text-gray-400">
                        {order.user?.email || "No email"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      {order.printingType}
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      {order.width} × {order.height} {order.unit}
                    </td>

                    <td className="px-5 py-4">
                      {order.quantity}
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </td>

                    <td className="px-5 py-4">
                      <select
                        onClick={(e) => e.stopPropagation()}
                        value={order.status}
                        disabled={updatingId === order._id}
                        onChange={(e) =>
                          handleStatusChange(
                            order._id,
                            e.target.value as OrderStatus
                          )
                        }
                        className={`rounded-full px-3 py-2 text-xs font-semibold border-0 outline-none cursor-pointer disabled:opacity-50 ${getStatusStyle(order.status)}`}
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}

            </tbody>
          </table>

        </div>
      </div>

    </div>
  );
}
