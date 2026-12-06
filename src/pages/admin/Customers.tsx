
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiUsers,
  FiUserPlus,
  FiRepeat,
  FiSearch,
  FiRefreshCw,
  FiChevronLeft,
  FiChevronRight,
  FiEye,
  FiMail,
  FiShoppingBag,
} from "react-icons/fi";

import api from "../../api/axios";

interface Customer {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  totalOrders: number;
}

interface CustomerStats {
  totalCustomers: number;
  newCustomers: number;
  repeatCustomers: number;
}

interface Pagination {
  currentPage: number;
  totalPages: number;
  totalCustomers: number;
  limit: number;
}

export default function Customers() {
  const navigate = useNavigate();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [stats, setStats] = useState<CustomerStats>({
    totalCustomers: 0,
    newCustomers: 0,
    repeatCustomers: 0,
  });

  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
    totalCustomers: 0,
    limit: 10,
  });

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch customers and statistics
  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const [customersResponse, statsResponse] = await Promise.all([
        api.get("/customers", {
          params: {
            page,
            limit: 10,
            search: debouncedSearch,
          },
        }),
        api.get("/customers/stats"),
      ]);

      setCustomers(customersResponse.data.customers || []);

      setPagination(
        customersResponse.data.pagination || {
          currentPage: 1,
          totalPages: 1,
          totalCustomers: 0,
          limit: 10,
        }
      );

      setStats({
        totalCustomers: statsResponse.data.totalCustomers || 0,
        newCustomers: statsResponse.data.newCustomers || 0,
        repeatCustomers: statsResponse.data.repeatCustomers || 0,
      });
    } catch (err: any) {
      console.error("Failed to fetch customers:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load customers. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      setDebouncedSearch(search.trim());
    }, 350);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch customers whenever page or search changes
  useEffect(() => {
    fetchCustomers();
  }, [page, debouncedSearch]);

  // Search within the currently loaded page

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statCards = [
    {
      title: "Total Customers",
      value: stats.totalCustomers,
      icon: FiUsers,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "New Customers",
      value: stats.newCustomers,
      icon: FiUserPlus,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Repeat Customers",
      value: stats.repeatCustomers,
      icon: FiRepeat,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <div className="space-y-7">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Customers Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage and track all your customers.
          </p>
        </div>

        <button
          onClick={fetchCustomers}
          disabled={loading}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition disabled:opacity-50"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="bg-white border border-gray-200 rounded-xl p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {card.title}
                  </p>

                  <h2 className="text-2xl font-bold text-gray-900 mt-2">
                    {card.value}
                  </h2>
                </div>

                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}
                >
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="relative">
          <FiSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by customer name, email or ID..."
            className="w-full border border-gray-300 rounded-lg pl-11 pr-4 py-3 outline-none focus:border-gray-500 transition"
          />
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4 flex items-center justify-between gap-3">
          <p className="text-sm">{error}</p>

          <button
            onClick={fetchCustomers}
            className="text-sm font-semibold underline shrink-0"
          >
            Retry
          </button>
        </div>
      )}

      {/* Customers Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

        <div className="p-5 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              All Customers
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              {loading
                ? "Loading customers..."
                : `${customers.length} customers shown`}
            </p>
          </div>

          <FiUsers size={22} className="text-gray-500" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[750px]">

            <thead className="bg-gray-50">
              <tr className="text-sm text-gray-500">
                <th className="px-5 py-4 font-medium">Customer</th>
                <th className="px-5 py-4 font-medium">Email</th>
                <th className="px-5 py-4 font-medium">Customer ID</th>
                <th className="px-5 py-4 font-medium">Total Orders</th>
                <th className="px-5 py-4 font-medium">Joined Date</th>
                <th className="px-5 py-4 font-medium text-center">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">

              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-500">
                    Loading customers...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-500">
                    Customer data could not be loaded.
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12">
                    <FiUsers size={30} className="mx-auto text-gray-300 mb-3" />

                    <p className="font-medium text-gray-700">
                      No customers found
                    </p>

                    <p className="text-sm text-gray-400 mt-1">
                      Try another search term.
                    </p>
                  </td>
                </tr>
              ) : (
                customers.map((customer) => (
                  <tr
                    key={customer._id}
                    className="hover:bg-gray-50 transition"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-semibold text-gray-700">
                          {customer.name?.charAt(0).toUpperCase() || "C"}
                        </div>

                        <span className="font-semibold text-gray-900">
                          {customer.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <FiMail size={15} />
                        {customer.email}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-gray-700">
                      #{customer._id.slice(-6).toUpperCase()}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <FiShoppingBag size={15} />
                        {customer.totalOrders ?? 0}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-500">
                      {formatDate(customer.createdAt)}
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() =>
                          navigate(`/admin/customers/${customer._id}`)
                        }
                        title="View customer details"
                        className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-black hover:text-white hover:border-black transition"
                      >
                        <FiEye size={16} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-5 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-sm text-gray-500">
            Showing page {pagination.currentPage} of {pagination.totalPages}
            {" · "}
            {pagination.totalCustomers} total customers
          </p>

          <div className="flex items-center gap-2">

            <button
              disabled={page <= 1 || loading}
              onClick={() => setPage((prev) => prev - 1)}
              className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <FiChevronLeft />
              Previous
            </button>

            <span className="px-4 py-2 bg-black text-white rounded-lg text-sm">
              {pagination.currentPage}
            </span>

            <button
              disabled={page >= pagination.totalPages || loading}
              onClick={() => setPage((prev) => prev + 1)}
              className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
              <FiChevronRight />
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}
