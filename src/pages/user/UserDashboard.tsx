
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiFileText,
  FiClock,
  FiPackage,
  FiCheckCircle,
  FiPlus,
  FiArrowRight,
  FiPrinter,
} from "react-icons/fi";

import api from "../../api/axios";

interface DashboardStats {
  totalQuotations: number;
  pendingResponses: number;
  activeOrders: number;
  completedOrders: number;
}

interface CustomerQuotation {
  _id: string;
  quotationNumber: string;
  grandTotal: number;
  status: string;
  validUntil: string;
}

interface CustomerOrder {
  _id: string;
  printingType: string;
  quantity: number;
  width?: number;
  height?: number;
  unit?: string;
  price?: number;
  status: string;
}

interface DashboardResponse {
  success: boolean;
  data: {
    statistics: DashboardStats;
    recentQuotations: CustomerQuotation[];
    recentOrders: CustomerOrder[];
  };
}

const statConfig = [
  {
    title: "Total Quotations",
    key: "totalQuotations" as const,
    description: "Quotations received",
    icon: FiFileText,
    color: "bg-indigo-50 text-[#37317F]",
  },
  {
    title: "Pending Responses",
    key: "pendingResponses" as const,
    description: "Awaiting your decision",
    icon: FiClock,
    color: "bg-orange-50 text-[#F36B21]",
  },
  {
    title: "Active Orders",
    key: "activeOrders" as const,
    description: "Currently in progress",
    icon: FiPackage,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Completed Orders",
    key: "completedOrders" as const,
    description: "Successfully completed",
    icon: FiCheckCircle,
    color: "bg-green-50 text-green-600",
  },
];

const getStatusStyle = (status: string) => {
  switch (status) {
    case "Completed":
      return "bg-green-50 text-green-700";
    case "Printing":
    case "Processing":
      return "bg-blue-50 text-blue-700";
    case "Pending":
    case "Sent":
      return "bg-orange-50 text-orange-700";
    case "Cancelled":
    case "Rejected":
      return "bg-red-50 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const formatCurrency = (amount?: number) =>
  typeof amount === "number"
    ? amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      })
    : "Awaiting price";

export default function UserDashboard() {
  const [dashboard, setDashboard] = useState<DashboardResponse["data"] | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  let customerName = "Customer";

  try {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      customerName = JSON.parse(storedUser).name || "Customer";
    }
  } catch {
    customerName = "Customer";
  }

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get<DashboardResponse>(
          "/customer/dashboard"
        );

        setDashboard(response.data.data);
      } catch (err: any) {
        setError(
          err.response?.data?.message ||
            "Unable to load your dashboard. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#37317F]" />
          <p className="mt-4 text-sm text-gray-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error || !dashboard) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-6 text-center">
        <p className="font-medium text-red-600">
          {error || "Dashboard data is unavailable."}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-[#37317F] px-5 py-2 text-sm font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  const { statistics, recentOrders, recentQuotations } = dashboard;

  return (
    <div className="space-y-7">

      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#F36B21]">
            CUSTOMER OVERVIEW
          </p>
          <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
            Welcome back, {customerName}!
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Here's an overview of your printing activity.
          </p>
        </div>

        <Link
          to="/contact"
          className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-[#37317F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#29245F]"
        >
          <FiPlus size={18} />
          Request a Quote
        </Link>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statConfig.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.key}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>
                  <h2 className="mt-3 text-3xl font-bold text-gray-900">
                    {statistics[stat.key]}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={23} />
                </div>
              </div>

              <p className="mt-3 text-xs text-gray-400">
                {stat.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Quick Actions */}
      <section className="rounded-2xl bg-gradient-to-r from-[#37317F] to-[#51499B] p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-orange-300">
              <FiPrinter size={19} />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Printing made simple
              </span>
            </div>

            <h2 className="mt-3 text-xl font-bold sm:text-2xl">
              Have a new printing requirement?
            </h2>

            <p className="mt-2 max-w-xl text-sm text-indigo-100">
              Tell us what you need. Our team will prepare a quotation
              based on your requirements.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F36B21] px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Get a Quote
            <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* Recent Orders */}
      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Recent Orders
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              A quick look at your recent printing orders.
            </p>
          </div>

          <Link
            to="/account/orders"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#37317F] hover:text-[#F36B21]"
          >
            View All <FiArrowRight />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-10 text-center">
            <FiPackage className="mx-auto text-3xl text-gray-300" />
            <p className="mt-3 font-medium text-gray-700">
              No orders yet
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Your printing orders will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentOrders.map((order) => (
              <div
                key={order._id}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900">
                    {order.printingType}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {order.quantity} pieces
                    {order.width && order.height
                      ? ` · ${order.width} × ${order.height} ${order.unit || ""}`
                      : ""}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p className="text-sm font-bold text-gray-900">
                    {formatCurrency(order.price)}
                  </p>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(order.status)}`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent Quotations */}
      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Your Quotations
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Review quotations and manage your printing requests.
            </p>
          </div>

          <Link
            to="/account/quotations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#37317F] hover:text-[#F36B21]"
          >
            View Quotations <FiArrowRight />
          </Link>
        </div>

        {recentQuotations.length === 0 ? (
          <div className="p-10 text-center">
            <FiFileText className="mx-auto text-3xl text-gray-300" />
            <p className="mt-3 font-medium text-gray-700">
              No quotations yet
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Quotations prepared for you will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentQuotations.map((quotation) => (
              <div
                key={quotation._id}
                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {quotation.quotationNumber}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Valid until{" "}
                    {new Date(quotation.validUntil).toLocaleDateString("en-IN")}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p className="text-sm font-bold text-gray-900">
                    {formatCurrency(quotation.grandTotal)}
                  </p>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(quotation.status)}`}
                  >
                    {quotation.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
