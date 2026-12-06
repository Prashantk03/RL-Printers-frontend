
import { useEffect, useState } from "react";
import {
    FiSearch,
    FiRefreshCw,
    FiEye,
    FiChevronLeft,
    FiChevronRight,
    FiInbox,
} from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

type EnquiryStatus =
    | "New"
    | "In Progress"
    | "Quoted"
    | "Converted"
    | "Closed";

interface Enquiry {
    _id: string;
    customerId: {
        _id: string;
        name: string;
        email: string;
    } | null;
    customerName: string;
    email: string;
    phone: string;
    companyName?: string;
    service: string;
    quantity?: number;
    width?: number;
    height?: number;
    measurementUnit?: string;
    material?: string;
    description: string;
    status: EnquiryStatus;
    createdAt: string;
}

interface Pagination {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

const statusStyles: Record<EnquiryStatus, string> = {
    New: "bg-blue-50 text-blue-700",
    "In Progress": "bg-amber-50 text-amber-700",
    Quoted: "bg-purple-50 text-purple-700",
    Converted: "bg-green-50 text-green-700",
    Closed: "bg-gray-100 text-gray-600",
};

const AdminEnquiries = () => {
    const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [page, setPage] = useState(1);

    const navigate = useNavigate();

    const [pagination, setPagination] = useState<Pagination>({
        total: 0,
        page: 1,
        limit: 10,
        totalPages: 1,
    });

    const fetchEnquiries = async () => {
        try {
            setLoading(true);

            const response = await api.get("/enquiries", {
                params: {
                    page,
                    limit: 10,
                    search,
                    status,
                },
            });

            setEnquiries(response.data.data);
            setPagination(response.data.pagination);
        } catch (error) {
            console.error("Failed to fetch enquiries:", error);
            toast.error("Unable to load enquiries.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEnquiries();
    }, [page, search, status]);

    const handleSearch = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatusChange = (value: string) => {
        setStatus(value);
        setPage(1);
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Enquiry Requests
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage and review customer printing enquiries.
                    </p>
                </div>

                <button
                    onClick={fetchEnquiries}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                >
                    <FiRefreshCw className={loading ? "animate-spin" : ""} />
                    Refresh
                </button>
            </div>

            {/* Summary */}
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                <p className="text-sm font-medium text-gray-500">
                    Total Enquiries
                </p>
                <p className="mt-2 text-3xl font-bold text-[#37317F]">
                    {pagination.total}
                </p>
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row">
                <div className="relative flex-1">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => handleSearch(e.target.value)}
                        placeholder="Search customer, email, phone or service..."
                        className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#37317F] focus:ring-2 focus:ring-[#37317F]/10"
                    />
                </div>

                <select
                    value={status}
                    onChange={(e) => handleStatusChange(e.target.value)}
                    className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#37317F]"
                >
                    <option value="All">All Statuses</option>
                    <option value="New">New</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Quoted">Quoted</option>
                    <option value="Converted">Converted</option>
                    <option value="Closed">Closed</option>
                </select>
            </div>

            {/* Enquiries Table */}
            <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
                        <thead className="border-b border-gray-100 bg-gray-50">
                            <tr>
                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Customer
                                </th>
                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Service
                                </th>
                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Quantity
                                </th>
                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Date
                                </th>
                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Status
                                </th>
                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="px-5 py-12 text-center text-sm text-gray-500">
                                        Loading enquiries...
                                    </td>
                                </tr>
                            ) : enquiries.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-5 py-12 text-center">
                                        <FiInbox className="mx-auto mb-3 text-3xl text-gray-300" />
                                        <p className="font-medium text-gray-700">
                                            No enquiries found
                                        </p>
                                        <p className="mt-1 text-sm text-gray-400">
                                            Try changing your search or status filter.
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                enquiries.map((enquiry) => (
                                    <tr key={enquiry._id} className="transition hover:bg-gray-50">
                                        <td className="px-5 py-4">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <p className="font-semibold text-gray-800">
                                                    {enquiry.customerName}
                                                </p>

                                                <span
                                                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${enquiry.customerId
                                                        ? "bg-green-50 text-green-700"
                                                        : "bg-gray-100 text-gray-600"
                                                        }`}
                                                >
                                                    {enquiry.customerId ? "Registered" : "Guest"}
                                                </span>
                                            </div>
                                            <p className="mt-1 text-xs text-gray-500">
                                                {enquiry.email}
                                            </p>
                                            <p className="text-xs text-gray-400">
                                                {enquiry.phone}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-gray-700">
                                            {enquiry.service}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-gray-700">
                                            {enquiry.quantity ?? "—"}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-gray-500">
                                            {new Date(enquiry.createdAt).toLocaleDateString("en-IN")}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[enquiry.status]}`}
                                            >
                                                {enquiry.status}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <button
                                                onClick={() => navigate(`/admin/enquiries/${enquiry._id}`)}
                                                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-[#37317F] transition hover:bg-purple-50"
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
                <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-500">
                        Showing {enquiries.length > 0 ? (page - 1) * 10 + 1 : 0}
                        {" "}to{" "}
                        {(page - 1) * 10 + enquiries.length}
                        {" "}of {pagination.total} enquiries
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            disabled={page <= 1 || loading}
                            onClick={() => setPage((prev) => prev - 1)}
                            className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <FiChevronLeft />
                        </button>

                        <span className="px-3 text-sm font-medium text-gray-700">
                            Page {page} of {pagination.totalPages || 1}
                        </span>

                        <button
                            disabled={page >= pagination.totalPages || loading}
                            onClick={() => setPage((prev) => prev + 1)}
                            className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <FiChevronRight />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminEnquiries;
