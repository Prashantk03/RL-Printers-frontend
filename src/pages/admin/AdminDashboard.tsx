
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
  FiShoppingBag,
  FiClock,
  FiPrinter,
  FiCheckCircle,
  FiRefreshCw,
} from "react-icons/fi";

import api from "../../api/axios";

// Types
interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  processingOrders: number;
  printingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
}

interface OrderUser {
  _id: string;
  name: string;
  email: string;
}

interface RecentOrder {
  _id: string;
  user: OrderUser | null;
  printingType: string;
  status: string;
  createdAt: string;
}

interface DashboardResponse {
  message: string;
  dashboard: {
    stats: DashboardStats;
    recentOrders: RecentOrder[];
  };
}

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    pendingOrders: 0,
    processingOrders: 0,
    printingOrders: 0,
    completedOrders: 0,
    cancelledOrders: 0,
  });

  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get<DashboardResponse>(
        "/orders/admin/dashboard"
      );

      setStats(response.data.dashboard.stats);
      setRecentOrders(response.data.dashboard.recentOrders);

    } catch (error: any) {
      console.error("Dashboard error:", error);

      setError(
        error.response?.data?.message ||
        "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Statistics cards
  const statCards = [
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: FiShoppingBag,
      description: "All time orders",
    },
    {
      title: "Pending Orders",
      value: stats.pendingOrders,
      icon: FiClock,
      description: "Awaiting processing",
    },
    {
      title: "Printing",
      value: stats.printingOrders,
      icon: FiPrinter,
      description: "Currently in production",
    },
    {
      title: "Completed",
      value: stats.completedOrders,
      icon: FiCheckCircle,
      description: "Successfully completed",
    },
  ];

  // Status styling
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Processing":
        return "bg-blue-100 text-blue-700";

      case "Printing":
        return "bg-purple-100 text-purple-700";

      case "Completed":
        return "bg-green-100 text-green-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-w-0">

      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

        <div>
          <h2 className="text-2xl md:text-3xl font-bold">
            Dashboard
          </h2>

          <p className="text-gray-500 mt-1 text-sm">
            Welcome back! Here's what's happening with your orders.
          </p>
        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={fetchDashboardData}
            disabled={loading}
            className="flex items-center gap-2 bg-white border rounded-lg px-4 py-3 text-sm hover:bg-gray-50 disabled:opacity-50"
          >
            <FiRefreshCw
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <div className="bg-white border rounded-lg px-4 py-3 text-sm text-gray-600">
            Administrator
          </div>

        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-6 flex items-center justify-between gap-3">

          <p className="text-sm">{error}</p>

          <button
            onClick={fetchDashboardData}
            className="text-sm font-semibold underline shrink-0"
          >
            Retry
          </button>

        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        {statCards.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl border p-5 hover:shadow-md transition"
            >

              <div className="flex items-center justify-between mb-5">

                <p className="text-sm text-gray-500 font-medium">
                  {stat.title}
                </p>

                <div className="bg-gray-100 p-3 rounded-lg">
                  <Icon size={20} />
                </div>

              </div>

              <h3 className="text-3xl font-bold mb-2">
                {loading ? "—" : stat.value}
              </h3>

              <p className="text-xs text-gray-500">
                {stat.description}
              </p>

            </motion.div>
          );
        })}

      </div>

      {/* Additional Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">
            Processing Orders
          </p>

          <h3 className="text-2xl font-bold mt-2">
            {loading ? "—" : stats.processingOrders}
          </h3>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <p className="text-sm text-gray-500">
            Cancelled Orders
          </p>

          <h3 className="text-2xl font-bold mt-2">
            {loading ? "—" : stats.cancelledOrders}
          </h3>
        </div>

      </div>

      {/* Recent Orders */}
      <section className="bg-white rounded-xl border overflow-hidden">

        <div className="flex items-center justify-between p-5 border-b">

          <div>
            <h3 className="font-bold text-lg">
              Recent Orders
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Latest customer orders
            </p>
          </div>

          <FiShoppingBag
            size={21}
            className="text-gray-500"
          />

        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-sm text-left">

            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">
                  Order ID
                </th>

                <th className="px-5 py-4 font-medium">
                  Customer
                </th>

                <th className="px-5 py-4 font-medium">
                  Type
                </th>

                <th className="px-5 py-4 font-medium">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">

              {loading ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-16 text-center text-gray-400"
                  >
                    Loading orders...
                  </td>
                </tr>
              ) : recentOrders.length > 0 ? (

                recentOrders.map((order) => (
                  <tr
                    key={order._id}
                    className="hover:bg-gray-50"
                  >

                    <td className="px-5 py-4 font-medium">
                      #{order._id.slice(-6).toUpperCase()}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">
                        {order.user?.name || "Unknown"}
                      </p>

                      <p className="text-xs text-gray-400 mt-1">
                        {order.user?.email || "—"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      {order.printingType}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-medium ${getStatusStyle(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>

                  </tr>
                ))

              ) : (

                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-16 text-center"
                  >
                    <FiShoppingBag
                      size={32}
                      className="mx-auto text-gray-300 mb-3"
                    />

                    <p className="font-medium text-gray-600">
                      No orders to display
                    </p>

                    <p className="text-gray-400 text-xs mt-1">
                      Your recent orders will appear here.
                    </p>
                  </td>
                </tr>

              )}

            </tbody>
          </table>

        </div>
      </section>

      <p className="text-center text-xs text-gray-400 mt-8">
        RL Printers Admin Panel
      </p>

    </div>
  );
}
