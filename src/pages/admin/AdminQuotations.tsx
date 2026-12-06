
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiEye, FiFileText } from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../../api/axios";

interface Quotation {
  _id: string;
  quotationNumber: string;
  customerDetails: {
    name: string;
    email: string;
    phone: string;
    companyName?: string;
  };
  grandTotal: number;
  status: "Draft" | "Sent" | "Accepted" | "Rejected" | "Expired";
  validUntil: string;
  createdAt: string;
}

const statuses = ["All", "Draft", "Sent", "Accepted", "Rejected", "Expired"];

const AdminQuotations = () => {
  const navigate = useNavigate();

  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const fetchQuotations = async () => {
    try {
      setLoading(true);

      const response = await api.get("/quotations", {
        params: {
          page,
          limit: 10,
          search,
          status,
        },
      });

      setQuotations(response.data.data);
      setPagination(response.data.pagination);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Failed to fetch quotations."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotations();
  }, [page, search, status]);

  const getStatusStyle = (value: Quotation["status"]) => {
    const styles = {
      Draft: "bg-gray-100 text-gray-700",
      Sent: "bg-blue-100 text-blue-700",
      Accepted: "bg-green-100 text-green-700",
      Rejected: "bg-red-100 text-red-700",
      Expired: "bg-orange-100 text-orange-700",
    };

    return styles[value];
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Quotations
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage customer quotations and pricing proposals.
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Quotations", value: pagination.total },
          {
            label: "Draft",
            value: quotations.filter((q) => q.status === "Draft").length,
          },
          {
            label: "Sent",
            value: quotations.filter((q) => q.status === "Sent").length,
          },
          {
            label: "Accepted",
            value: quotations.filter((q) => q.status === "Accepted").length,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
          >
            <p className="text-sm text-gray-500">{item.label}</p>
            <h2 className="text-2xl font-bold text-gray-900 mt-2">
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search quotation number or customer..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-[#37317F]/20 focus:border-[#37317F]"
          />
        </div>

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className="px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-[#37317F]"
        >
          {statuses.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All Statuses" : item}
            </option>
          ))}
        </select>
      </div>

      {/* Quotations Table */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left px-6 py-4 font-semibold">
                  Quotation
                </th>
                <th className="text-left px-6 py-4 font-semibold">
                  Customer
                </th>
                <th className="text-left px-6 py-4 font-semibold">
                  Amount
                </th>
                <th className="text-left px-6 py-4 font-semibold">
                  Valid Until
                </th>
                <th className="text-left px-6 py-4 font-semibold">
                  Status
                </th>
                <th className="text-right px-6 py-4 font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-500">
                    Loading quotations...
                  </td>
                </tr>
              ) : quotations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12">
                    <FiFileText className="mx-auto text-3xl text-gray-300 mb-2" />
                    <p className="text-gray-600 font-medium">
                      No quotations found
                    </p>
                    <p className="text-gray-400 text-xs mt-1">
                      Quotations will appear here once created.
                    </p>
                  </td>
                </tr>
              ) : (
                quotations.map((quotation) => (
                  <tr key={quotation._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-[#37317F]">
                        {quotation.quotationNumber}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Created {formatDate(quotation.createdAt)}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">
                        {quotation.customerDetails.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {quotation.customerDetails.email}
                      </p>
                    </td>

                    <td className="px-6 py-4 font-semibold text-gray-900">
                      {formatCurrency(quotation.grandTotal)}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {formatDate(quotation.validUntil)}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                          quotation.status
                        )}`}
                      >
                        {quotation.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() =>
                          navigate(`/admin/quotations/${quotation._id}`)
                        }
                        className="inline-flex items-center gap-2 px-3 py-2 text-[#37317F] hover:bg-[#37317F]/10 rounded-lg font-medium"
                      >
                        <FiEye />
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
        {!loading && pagination.totalPages > 1 && (
          <div className="flex items-center justify-between gap-4 px-6 py-4 border-t border-gray-100">
            <p className="text-sm text-gray-500">
              Page {pagination.page} of {pagination.totalPages}
            </p>

            <div className="flex gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((prev) => prev - 1)}
                className="px-4 py-2 border rounded-lg text-sm disabled:opacity-40"
              >
                Previous
              </button>

              <button
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((prev) => prev + 1)}
                className="px-4 py-2 border rounded-lg text-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminQuotations;
