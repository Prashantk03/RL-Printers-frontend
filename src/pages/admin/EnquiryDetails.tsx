
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FiArrowLeft,
    FiUser,
    FiMail,
    FiPhone,
    FiBriefcase,
    FiPrinter,
    FiPackage,
    FiFileText,
    FiCalendar,
    FiSave,
    FiLoader,
    FiPaperclip,
    FiPlusCircle,
    FiDownload,
    FiExternalLink,
} from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../../api/axios";

type EnquiryStatus =
    | "New"
    | "In Progress"
    | "Quoted"
    | "Converted"
    | "Closed";

interface EnquiryAttachment {
    url: string;
    publicId: string;
    originalName: string;
    format: string;
    resourceType: string;
}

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
    measurementUnit?: "inch" | "cm" | "ft" | "m";
    material?: string;
    description: string;
    selectedSize?: string;

    attachments: string[];
    attachmentDetails?: EnquiryAttachment[];

    status: EnquiryStatus;
    adminNotes?: string;
    createdAt: string;
    updatedAt: string;
}

const getDownloadUrl = (url: string): string => {
  return url.replace("/upload/", "/upload/fl_attachment/");
};

const EnquiryDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
    const [status, setStatus] = useState<EnquiryStatus>("New");
    const [adminNotes, setAdminNotes] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [originalStatus, setOriginalStatus] = useState<EnquiryStatus>("New");
    const [originalAdminNotes, setOriginalAdminNotes] = useState("");

    const fetchEnquiry = async () => {
        try {
            setLoading(true);

            const response = await api.get(`/enquiries/${id}`);
            const data: Enquiry = response.data.data;

            setEnquiry(data);
            setStatus(data.status);
            setAdminNotes(data.adminNotes || "");

            setOriginalStatus(data.status);
            setOriginalAdminNotes(data.adminNotes || "");
        } catch (error) {
            console.error("Failed to fetch enquiry:", error);
            toast.error("Unable to load enquiry details.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) fetchEnquiry();
    }, [id]);

    const hasChanges =
        status !== originalStatus ||
        adminNotes !== originalAdminNotes;

    const handleSave = async () => {
        if (!id) return;

        try {
            setSaving(true);

            const response = await api.patch(`/enquiries/${id}`, {
                status,
                adminNotes,
            });

            setEnquiry(response.data.data);
            setOriginalStatus(response.data.data.status);
            setOriginalAdminNotes(response.data.data.adminNotes || "");
            toast.success("Enquiry updated successfully.");
        } catch (error) {
            console.error("Failed to update enquiry:", error);
            toast.error("Unable to update enquiry.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <FiLoader className="animate-spin text-3xl text-[#37317F]" />
            </div>
        );
    }

    if (!enquiry) {
        return (
            <div className="rounded-xl border bg-white p-10 text-center">
                <h2 className="text-lg font-semibold text-gray-800">
                    Enquiry not found
                </h2>
                <button
                    onClick={() => navigate("/admin/enquiries")}
                    className="mt-4 text-sm font-medium text-[#37317F]"
                >
                    Back to Enquiries
                </button>
            </div>
        );
    }

    const DetailItem = ({
        icon: Icon,
        label,
        value,
    }: {
        icon: React.ElementType;
        label: string;
        value?: string | number;
    }) => (
        <div className="flex gap-3">
            <div className="mt-0.5 text-gray-400">
                <Icon size={18} />
            </div>
            <div>
                <p className="text-xs text-gray-500">{label}</p>
                <p className="mt-1 text-sm font-medium text-gray-800">
                    {value || "Not provided"}
                </p>
            </div>
        </div>
    );

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <button
                        onClick={() => navigate("/admin/enquiries")}
                        className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#37317F]"
                    >
                        <FiArrowLeft />
                        Back to Enquiries
                    </button>

                    <div className="flex flex-wrap items-center gap-3">
                        <h1 className="text-2xl font-bold text-gray-900">
                            Enquiry Details
                        </h1>

                        <span className="rounded-md bg-purple-50 px-2.5 py-1 text-xs font-semibold text-[#37317F]">
                            #{enquiry._id.slice(-8).toUpperCase()}
                        </span>
                    </div>

                    <p className="mt-1 text-sm text-gray-500">
                        Review customer requirements and manage this enquiry.
                    </p>
                </div>


                <div className="flex flex-col sm:flex-row gap-3">
                    <button
                        onClick={() => navigate(`/admin/quotations/create/${enquiry._id}`)}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#37317F] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#2d286a]"
                    >
                        <FiPlusCircle />
                        Create Quotation
                    </button>

                    <button
                        onClick={handleSave}
                        disabled={saving || !hasChanges}
                        className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed ${saving || !hasChanges
                            ? "bg-gray-300 text-gray-500"
                            : "bg-gray-800 text-white hover:bg-gray-700"
                            }`}
                    >
                        {saving ? <FiLoader className="animate-spin" /> : <FiSave />}
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>

            </div>

            {/* Customer Information */}
            <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Customer Information
                    </h2>

                    <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${enquiry.customerId
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-600"
                            }`}
                    >
                        {enquiry.customerId ? "Registered Customer" : "Guest Customer"}
                    </span>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <DetailItem
                        icon={FiUser}
                        label="Customer Name"
                        value={enquiry.customerName}
                    />
                    <div className="flex gap-3">
                        <FiMail size={18} className="mt-0.5 text-gray-400" />
                        <div>
                            <p className="text-xs text-gray-500">Email Address</p>
                            <a
                                href={`mailto:${enquiry.email}`}
                                className="mt-1 block text-sm font-medium text-[#37317F] hover:underline"
                            >
                                {enquiry.email}
                            </a>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <FiPhone size={18} className="mt-0.5 text-gray-400" />
                        <div>
                            <p className="text-xs text-gray-500">Phone Number</p>
                            <a
                                href={`tel:${enquiry.phone}`}
                                className="mt-1 block text-sm font-medium text-[#37317F] hover:underline"
                            >
                                {enquiry.phone}
                            </a>
                        </div>
                    </div>
                    <DetailItem
                        icon={FiBriefcase}
                        label="Company"
                        value={enquiry.companyName}
                    />
                    <DetailItem
                        icon={FiCalendar}
                        label="Submitted On"
                        value={new Date(enquiry.createdAt).toLocaleString("en-IN")}
                    />
                </div>
            </section>

            {/* Printing Requirements */}
            <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold text-gray-900">
                    Printing Requirements
                </h2>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <DetailItem
                        icon={FiPrinter}
                        label="Service"
                        value={enquiry.service}
                    />
                    <DetailItem
                        icon={FiFileText}
                        label="Selected Printing Size"
                        value={enquiry.selectedSize}
                    />
                    <DetailItem
                        icon={FiPackage}
                        label="Quantity"
                        value={enquiry.quantity}
                    />
                    <DetailItem
                        icon={FiFileText}
                        label="Material"
                        value={enquiry.material}
                    />
                    <DetailItem
                        icon={FiFileText}
                        label="Dimensions"
                        value={
                            enquiry.width && enquiry.height
                                ? `${enquiry.width} × ${enquiry.height} ${enquiry.measurementUnit || "inch"}`
                                : undefined
                        }
                    />
                </div>

                <div className="mt-6 border-t border-gray-100 pt-5">
                    <p className="mb-2 text-xs text-gray-500">
                        Customer Description
                    </p>
                    <p className="whitespace-pre-wrap text-sm leading-6 text-gray-700">
                        {enquiry.description}
                    </p>
                </div>

                {((enquiry.attachmentDetails?.length ?? 0) > 0 ||
                    (enquiry.attachments?.length ?? 0) > 0) && (
                        <div className="mt-6 border-t border-gray-100 pt-5">
                            <div className="mb-4">
                                <h3 className="text-sm font-semibold text-gray-800">
                                    Uploaded Files
                                </h3>
                                <p className="mt-1 text-xs text-gray-500">
                                    Files provided by the customer with this enquiry.
                                </p>
                            </div>

                            <div className="space-y-3">
                                {(enquiry.attachmentDetails?.length
                                    ? enquiry.attachmentDetails
                                    : enquiry.attachments.map((url, index) => ({
                                        url,
                                        publicId: "",
                                        originalName: `Attachment ${index + 1}`,
                                        format: "",
                                        resourceType: "image",
                                    }))
                                ).map((file, index) => (
                                    <div
                                        key={file.publicId || index}
                                        className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#37317F]/10 text-[#37317F]">
                                                <FiPaperclip size={20} />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-semibold text-gray-800">
                                                    {file.originalName}
                                                </p>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    {file.format
                                                        ? file.format.toUpperCase() + " file"
                                                        : "Uploaded attachment"}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex shrink-0 flex-wrap gap-2">
                                            <a
                                                href={file.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-100"
                                            >
                                                <FiExternalLink size={14} />
                                                View File
                                            </a>

                                            <a
                                                href={getDownloadUrl(file.url)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#37317F] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#29245F]"
                                            >
                                                <FiDownload size={14} />
                                                Download File
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
            </section>

            {/* Enquiry Management */}
            <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold text-gray-900">
                    Manage Enquiry
                </h2>

                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                            <label className="text-sm font-medium text-gray-700">
                                Enquiry Status
                            </label>

                            <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${status === "New"
                                    ? "bg-blue-50 text-blue-700"
                                    : status === "In Progress"
                                        ? "bg-amber-50 text-amber-700"
                                        : status === "Quoted"
                                            ? "bg-purple-50 text-purple-700"
                                            : status === "Converted"
                                                ? "bg-green-50 text-green-700"
                                                : "bg-gray-100 text-gray-600"
                                    }`}
                            >
                                {status}
                            </span>
                        </div>

                        <select
                            value={status}
                            onChange={(e) =>
                                setStatus(e.target.value as EnquiryStatus)
                            }
                            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#37317F]"
                        >
                            <option value="New">New</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Quoted">Quoted</option>
                            <option value="Converted">Converted</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Last Updated
                        </label>
                        <p className="rounded-lg border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-600">
                            {new Date(enquiry.updatedAt).toLocaleString("en-IN")}
                        </p>
                    </div>
                </div>

                <div className="mt-6">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Internal Admin Notes
                    </label>

                    <textarea
                        rows={5}
                        value={adminNotes}
                        onChange={(e) => setAdminNotes(e.target.value)}
                        placeholder="Add internal notes about customer requirements, follow-ups, pricing discussions..."
                        className="w-full resize-y rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#37317F] focus:ring-2 focus:ring-[#37317F]/10"
                    />
                    <p className="mt-2 text-xs text-gray-400">
                        These notes are for internal administration only.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default EnquiryDetails;
