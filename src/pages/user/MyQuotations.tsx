
import { useEffect, useMemo, useState } from "react";
import {
    FiFileText,
    FiDownload,
    FiSearch,
    FiCalendar,
    FiRefreshCw,
} from "react-icons/fi";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
    getMyQuotations,
    downloadMyQuotationPdf,
} from "../../api/customerQuotations.api";

import type { CustomerQuotation } from "../../api/customerQuotations.api";

type StatusFilter = "All" | "Sent" | "Accepted" | "Rejected" | "Expired";

const statusStyles: Record<string, string> = {
    Sent: "bg-blue-50 text-blue-700",
    Accepted: "bg-green-50 text-green-700",
    Rejected: "bg-red-50 text-red-700",
    Expired: "bg-gray-100 text-gray-600",
};

const formatCurrency = (amount: number) =>
    amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
    });

export default function MyQuotations() {
    const navigate = useNavigate();
    const [quotations, setQuotations] = useState<CustomerQuotation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
    const [downloadingId, setDownloadingId] = useState<string | null>(null);

    const fetchQuotations = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getMyQuotations();
            setQuotations(data);
        } catch (err: any) {
            setError(
                err.response?.data?.message ||
                "Unable to load your quotations."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuotations();
    }, []);

    const filteredQuotations = useMemo(() => {
        return quotations.filter((quotation) => {
            const matchesSearch = quotation.quotationNumber
                .toLowerCase()
                .includes(search.toLowerCase().trim());

            const matchesStatus =
                statusFilter === "All" ||
                quotation.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [quotations, search, statusFilter]);

    const handleDownload = async (quotation: CustomerQuotation) => {
        try {
            setDownloadingId(quotation._id);

            const blob = await downloadMyQuotationPdf(quotation._id);
            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `${quotation.quotationNumber}.pdf`;

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);

            toast.success("Quotation PDF downloaded.");
        } catch (err: any) {
            toast.error(
                err.response?.data?.message ||
                "Unable to download quotation PDF."
            );
        } finally {
            setDownloadingId(null);
        }
    };

    return (
        <div className="space-y-7">

            {/* Page Header */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-sm font-medium text-[#F36B21]">
                        CUSTOMER PORTAL
                    </p>

                    <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                        My Quotations
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        View and download quotations prepared for your printing requirements.
                    </p>
                </div>

                <button
                    onClick={fetchQuotations}
                    disabled={loading}
                    className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-[#37317F] hover:text-[#37317F] disabled:opacity-50"
                >
                    <FiRefreshCw className={loading ? "animate-spin" : ""} />
                    Refresh
                </button>
            </section>

            {/* Search and Filter */}
            <section className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search quotation number..."
                        className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#37317F] focus:ring-2 focus:ring-indigo-100"
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) =>
                        setStatusFilter(e.target.value as StatusFilter)
                    }
                    className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#37317F]"
                >
                    <option value="All">All Statuses</option>
                    <option value="Sent">Sent</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Expired">Expired</option>
                </select>
            </section>

            {/* Results Count */}
            <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">
                    {filteredQuotations.length} quotation
                    {filteredQuotations.length !== 1 ? "s" : ""} found
                </p>
            </div>

            {/* Loading */}
            {loading && (
                <div className="rounded-2xl border border-gray-100 bg-white p-12 text-center">
                    <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-gray-200 border-t-[#37317F]" />
                    <p className="mt-4 text-sm text-gray-500">
                        Loading your quotations...
                    </p>
                </div>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
                    <p className="text-sm text-red-600">{error}</p>
                    <button
                        onClick={fetchQuotations}
                        className="mt-4 rounded-lg bg-[#37317F] px-5 py-2 text-sm font-semibold text-white"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredQuotations.length === 0 && (
                <div className="rounded-2xl border border-gray-100 bg-white px-5 py-14 text-center shadow-sm">
                    <FiFileText className="mx-auto text-4xl text-gray-300" />

                    <h2 className="mt-4 text-lg font-semibold text-gray-800">
                        {quotations.length === 0
                            ? "No quotations yet"
                            : "No matching quotations"}
                    </h2>

                    <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                        {quotations.length === 0
                            ? "Once our team prepares a quotation for your enquiry, it will appear here."
                            : "Try changing your search or status filter."}
                    </p>
                </div>
            )}

            {/* Quotations List */}
            {!loading && !error && filteredQuotations.length > 0 && (
                <div className="space-y-4">
                    {filteredQuotations.map((quotation) => (
                        <article
                            key={quotation._id}
                            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
                        >
                            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

                                {/* Quotation Information */}
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <h2 className="text-base font-bold text-gray-900">
                                            {quotation.quotationNumber}
                                        </h2>

                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[quotation.status] ||
                                                "bg-gray-100 text-gray-600"
                                                }`}
                                        >
                                            {quotation.status}
                                        </span>
                                    </div>

                                    <p className="mt-2 text-sm text-gray-500">
                                        {quotation.items.length} quotation item
                                        {quotation.items.length !== 1 ? "s" : ""}
                                    </p>

                                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500">
                                        <span className="inline-flex items-center gap-1.5">
                                            <FiCalendar />
                                            Valid until{" "}
                                            {new Date(quotation.validUntil).toLocaleDateString("en-IN")}
                                        </span>

                                        <span>
                                            Received{" "}
                                            {new Date(quotation.sentAt || quotation.createdAt).toLocaleDateString("en-IN")}
                                        </span>
                                    </div>
                                </div>

                                {/* Amount and Action */}
                                <div className="flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between lg:border-0 lg:pt-0">
                                    <div className="lg:text-right">
                                        <p className="text-xs text-gray-500">
                                            Grand Total
                                        </p>
                                        <p className="mt-1 text-xl font-bold text-gray-900">
                                            {formatCurrency(quotation.grandTotal)}
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-2 sm:flex-row">
                                        <button
                                            onClick={() =>
                                                navigate(`/account/quotations/${quotation._id}`)
                                            }
                                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#37317F] px-4 py-3 text-sm font-semibold text-[#37317F] transition hover:bg-[#37317F]/5"
                                        >
                                            <FiFileText />
                                            View Details
                                        </button>

                                        <button
                                            onClick={() => handleDownload(quotation)}
                                            disabled={downloadingId === quotation._id}
                                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#37317F] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#29245F] disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            <FiDownload />
                                            {downloadingId === quotation._id
                                                ? "Downloading..."
                                                : "Download PDF"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}

        </div>
    );
}
