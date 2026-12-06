
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FiArrowLeft,
    FiLoader,
    FiUser,
    FiMail,
    FiPhone,
    FiPrinter,
    FiPackage,
    FiFileText,
} from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../../api/axios";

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
}

interface QuotationItem {
    description: string;
    quantity: number;
    unit: string;
    unitPrice: number | "";
}

const CreateQuotation = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
    const [loading, setLoading] = useState(true);

    const [items, setItems] = useState<QuotationItem[]>([]);
    const [discount, setDiscount] = useState<number | "">(0);
    const [gstRate, setGstRate] = useState(18);

    const [validUntil, setValidUntil] = useState(() => {
        const date = new Date();
        date.setDate(date.getDate() + 15);
        return date.toISOString().split("T")[0];
    });

    const [termsAndConditions, setTermsAndConditions] = useState(
        "50% advance payment required. Balance payment before delivery."
    );

    const [adminNotes, setAdminNotes] = useState("");

    const [saving, setSaving] = useState(false);
    const [sending, setSending] = useState(false);

    const fetchEnquiry = async () => {
        try {
            setLoading(true);

            const response = await api.get(`/enquiries/${id}`);

            setEnquiry(response.data.data);

            const data: Enquiry = response.data.data;

            const dimensions =
                data.width && data.height
                    ? ` - ${data.width} × ${data.height} ${data.measurementUnit || "inch"}`
                    : "";

            const material = data.material ? ` (${data.material})` : "";

            setItems([
                {
                    description: `${data.service}${dimensions}${material}`,
                    quantity: data.quantity || 1,
                    unit: "piece",
                    unitPrice: 0,
                },
            ]);
        } catch (error: any) {
            console.error("Failed to fetch enquiry:", error);
            toast.error(
                error.response?.data?.message || "Unable to load enquiry."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchEnquiry();
        }
    }, [id]);

    const addItem = () => {
        setItems((prev) => [
            ...prev,
            {
                description: "",
                quantity: 1,
                unit: "piece",
                unitPrice: 0,
            },
        ]);
    };

    const removeItem = (index: number) => {
        setItems((prev) => prev.filter((_, i) => i !== index));
    };

    const updateItem = (
        index: number,
        field: keyof QuotationItem,
        value: string | number
    ) => {
        setItems((prev) =>
            prev.map((item, i) =>
                i === index ? { ...item, [field]: value } : item
            )
        );
    };

    const roundAmount = (value: number) =>
        Math.round((value + Number.EPSILON) * 100) / 100;

    const subtotal = roundAmount(
        items.reduce(
            (total, item) =>
                total + item.quantity * Number(item.unitPrice || 0),
            0
        )
    );
    const taxableAmount = roundAmount(
        subtotal - Number(discount || 0)
    );

    const gstAmount = roundAmount((taxableAmount * gstRate) / 100);

    const grandTotal = roundAmount(taxableAmount + gstAmount);

    const formatCurrency = (amount: number) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        }).format(amount);

    const validateQuotation = () => {
        if (items.length === 0) {
            toast.error("Add at least one quotation item.");
            return false;
        }

        for (let i = 0; i < items.length; i++) {
            const item = items[i];

            if (!item.description.trim()) {
                toast.error(`Enter a description for Item ${i + 1}.`);
                return false;
            }

            if (item.quantity <= 0) {
                toast.error(`Enter a valid quantity for Item ${i + 1}.`);
                return false;
            }

            if (item.unitPrice === "" || Number(item.unitPrice) < 0) {
                toast.error(`Enter a valid unit price for Item ${i + 1}.`);
                return false;
            }
        }

        if (Number(discount || 0) < 0 || Number(discount || 0) > subtotal) {
            toast.error("Discount cannot exceed the subtotal.");
            return false;
        }

        if (!validUntil) {
            toast.error("Please select a validity date.");
            return false;
        }

        return true;
    };

    const handleSaveDraft = async () => {
        if (!validateQuotation()) return;

        try {
            setSaving(true);

            const payload = {
                enquiryId: enquiry!._id,
                items: items.map((item) => ({
                    description: item.description.trim(),
                    quantity: Number(item.quantity),
                    unit: item.unit,
                    unitPrice: Number(item.unitPrice),
                })),
                discount: Number(discount || 0),
                gstRate,
                validUntil,
                termsAndConditions,
                adminNotes,
            };

            await api.post("/quotations", payload);

            toast.success("Quotation saved as draft.");
            navigate("/admin/quotations");
        } catch (error: any) {
            console.error("Failed to save quotation:", error);
            toast.error(
                error.response?.data?.message || "Unable to save quotation."
            );
        } finally {
            setSaving(false);
        }
    };


    const handleSendQuotation = async () => {
        if (!validateQuotation()) return;

        try {
            setSending(true);

            const payload = {
                enquiryId: enquiry!._id,
                items: items.map((item) => ({
                    description: item.description.trim(),
                    quantity: Number(item.quantity),
                    unit: item.unit,
                    unitPrice: Number(item.unitPrice),
                })),
                discount: Number(discount || 0),
                gstRate,
                validUntil,
                termsAndConditions,
                adminNotes,
            };

            // First create the quotation as Draft
            const createResponse = await api.post("/quotations", payload);

            const quotationId = createResponse.data.data._id;

            if (!quotationId) {
                throw new Error("Quotation was created but its ID was not returned.");
            }

            // Then send the quotation email with PDF attachment
            await api.post(`/quotations/${quotationId}/send`);

            toast.success("Quotation sent successfully!");
            navigate("/admin/quotations");

        } catch (error: any) {
            console.error("Failed to send quotation:", error);

            const message =
                error.response?.data?.message || error.message;

            toast.error(
                message === "Only draft quotations can be sent."
                    ? "This quotation has already been sent."
                    : `Quotation could not be sent: ${message || "Please try again."}`
            );
        } finally {
            setSending(false);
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

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            {/* Header */}
            <div>
                <button
                    onClick={() => navigate(`/admin/enquiries/${enquiry._id}`)}
                    className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#37317F]"
                >
                    <FiArrowLeft />
                    Back to Enquiry
                </button>

                <h1 className="text-2xl font-bold text-gray-900">
                    Create Quotation
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Prepare a quotation for {enquiry.customerName}.
                </p>
            </div>

            {/* Customer Information */}
            <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Customer Information
                    </h2>

                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${enquiry.customerId
                        ? "bg-green-50 text-green-700"
                        : "bg-gray-100 text-gray-600"
                        }`}>
                        {enquiry.customerId ? "Registered Customer" : "Guest Customer"}
                    </span>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="flex gap-3">
                        <FiUser className="mt-0.5 text-gray-400" size={18} />
                        <div>
                            <p className="text-xs text-gray-500">Customer Name</p>
                            <p className="mt-1 text-sm font-medium text-gray-800">
                                {enquiry.customerName}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <FiMail className="mt-0.5 text-gray-400" size={18} />
                        <div>
                            <p className="text-xs text-gray-500">Email Address</p>
                            <p className="mt-1 text-sm font-medium text-gray-800">
                                {enquiry.email}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <FiPhone className="mt-0.5 text-gray-400" size={18} />
                        <div>
                            <p className="text-xs text-gray-500">Phone Number</p>
                            <p className="mt-1 text-sm font-medium text-gray-800">
                                {enquiry.phone}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <FiPackage className="mt-0.5 text-gray-400" size={18} />
                        <div>
                            <p className="text-xs text-gray-500">Company</p>
                            <p className="mt-1 text-sm font-medium text-gray-800">
                                {enquiry.companyName || "Not provided"}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Printing Requirements */}
            <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold text-gray-900">
                    Printing Requirements
                </h2>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="flex gap-3">
                        <FiPrinter className="mt-0.5 text-gray-400" size={18} />
                        <div>
                            <p className="text-xs text-gray-500">Service</p>
                            <p className="mt-1 text-sm font-medium text-gray-800">
                                {enquiry.service}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <FiPackage className="mt-0.5 text-gray-400" size={18} />
                        <div>
                            <p className="text-xs text-gray-500">Quantity</p>
                            <p className="mt-1 text-sm font-medium text-gray-800">
                                {enquiry.quantity ?? "Not provided"}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <FiFileText className="mt-0.5 text-gray-400" size={18} />
                        <div>
                            <p className="text-xs text-gray-500">Material</p>
                            <p className="mt-1 text-sm font-medium text-gray-800">
                                {enquiry.material || "Not provided"}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <FiFileText className="mt-0.5 text-gray-400" size={18} />
                        <div>
                            <p className="text-xs text-gray-500">Dimensions</p>
                            <p className="mt-1 text-sm font-medium text-gray-800">
                                {enquiry.width && enquiry.height
                                    ? `${enquiry.width} × ${enquiry.height} ${enquiry.measurementUnit || "inch"
                                    }`
                                    : "Not provided"}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-6 border-t border-gray-100 pt-5">
                    <p className="mb-2 text-xs text-gray-500">
                        Customer Description
                    </p>

                    <p className="whitespace-pre-wrap text-sm leading-6 text-gray-700">
                        {enquiry.description}
                    </p>
                </div>
            </section>


            {/* Quotation Items */}
            <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">
                            Quotation Items
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Add printing services and their pricing.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={addItem}
                        className="rounded-lg bg-[#37317F] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#2d286a]"
                    >
                        + Add Item
                    </button>
                </div>

                <div className="space-y-5">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="rounded-lg border border-gray-200 p-4"
                        >
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="font-semibold text-gray-800">
                                    Item {index + 1}
                                </h3>

                                {items.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeItem(index)}
                                        className="text-sm font-medium text-red-600 hover:text-red-700"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>

                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                                <div className="lg:col-span-2">
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Description
                                    </label>
                                    <input
                                        type="text"
                                        value={item.description}
                                        onChange={(e) =>
                                            updateItem(index, "description", e.target.value)
                                        }
                                        placeholder="Printing service description"
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#37317F]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Quantity
                                    </label>
                                    <input
                                        type="number"
                                        min="0.01"
                                        step="any"
                                        value={item.quantity}
                                        onChange={(e) =>
                                            updateItem(index, "quantity", Number(e.target.value))
                                        }
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#37317F]"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Unit
                                    </label>
                                    <select
                                        value={item.unit}
                                        onChange={(e) =>
                                            updateItem(index, "unit", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#37317F]"
                                    >
                                        <option value="piece">Piece</option>
                                        <option value="sq.ft">Sq. Ft.</option>
                                        <option value="sq.m">Sq. M.</option>
                                        <option value="running ft">Running Ft.</option>
                                        <option value="set">Set</option>
                                        <option value="job">Job</option>
                                        <option value="box">Box</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Unit Price (₹)
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        step="any"
                                        value={item.unitPrice}
                                        onChange={(e) =>
                                            updateItem(
                                                index,
                                                "unitPrice",
                                                e.target.value === "" ? "" : Number(e.target.value)
                                            )
                                        }
                                        onWheel={(e) => e.currentTarget.blur()}
                                        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-[#37317F] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                                    />
                                </div>

                                <div className="flex flex-col justify-end">
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Amount
                                    </label>
                                    <div className="rounded-lg bg-gray-50 px-3 py-2.5 text-sm font-semibold text-gray-900">
                                        {formatCurrency(
                                            roundAmount(
                                                item.quantity * Number(item.unitPrice || 0)
                                            )
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Pricing Summary */}
            <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold text-gray-900">
                    Pricing Summary
                </h2>

                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Discount (₹)
                        </label>
                        <input
                            type="number"
                            min="0"
                            step="any"
                            value={discount}
                            onChange={(e) =>
                                setDiscount(
                                    e.target.value === "" ? "" : Number(e.target.value)
                                )
                            }
                            onWheel={(e) => e.currentTarget.blur()}
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#37317F] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            GST Rate
                        </label>
                        <select
                            value={gstRate}
                            onChange={(e) => setGstRate(Number(e.target.value))}
                            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#37317F]"
                        >
                            <option value={0}>0% GST</option>
                            <option value={5}>5% GST</option>
                            <option value={12}>12% GST</option>
                            <option value={18}>18% GST</option>
                            <option value={28}>28% GST</option>
                        </select>
                    </div>
                </div>

                <div className="mt-6 border-t border-gray-100 pt-5">
                    <div className="ml-auto max-w-sm space-y-3">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Subtotal</span>
                            <span>{formatCurrency(subtotal)}</span>
                        </div>

                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Discount</span>
                            <span>- {formatCurrency(Number(discount || 0))}</span>
                        </div>

                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Taxable Amount</span>
                            <span>{formatCurrency(taxableAmount)}</span>
                        </div>

                        <div className="flex justify-between text-sm text-gray-600">
                            <span>GST ({gstRate}%)</span>
                            <span>{formatCurrency(gstAmount)}</span>
                        </div>

                        <div className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold text-gray-900">
                            <span>Grand Total</span>
                            <span className="text-[#37317F]">
                                {formatCurrency(grandTotal)}
                            </span>
                        </div>
                    </div>
                </div>
            </section>


            {/* Quotation Settings */}
            <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold text-gray-900">
                    Quotation Settings
                </h2>

                <div className="space-y-5">
                    <div className="max-w-md">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Valid Until
                        </label>

                        <input
                            type="date"
                            value={validUntil}
                            min={new Date().toLocaleDateString("en-CA")}
                            onChange={(e) => setValidUntil(e.target.value)}
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#37317F]"
                        />

                        <p className="mt-1 text-xs text-gray-400">
                            Date until which this quotation remains valid.
                        </p>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Terms and Conditions
                        </label>

                        <textarea
                            rows={4}
                            value={termsAndConditions}
                            onChange={(e) => setTermsAndConditions(e.target.value)}
                            placeholder="Enter payment terms, delivery conditions, etc."
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none resize-y focus:border-[#37317F]"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Internal Admin Notes
                        </label>

                        <textarea
                            rows={3}
                            value={adminNotes}
                            onChange={(e) => setAdminNotes(e.target.value)}
                            placeholder="Private notes for internal use only..."
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none resize-y focus:border-[#37317F]"
                        />

                        <p className="mt-1 text-xs text-gray-400">
                            These notes are for admin use and should not appear in the customer quotation.
                        </p>
                    </div>
                </div>
            </section>


            {/* Quotation Actions */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                    type="button"
                    onClick={() => navigate(`/admin/enquiries/${enquiry._id}`)}
                    disabled={saving || sending}
                    className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Cancel
                </button>

                <button
                    type="button"
                    onClick={handleSaveDraft}
                    disabled={saving || sending}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#37317F] px-6 py-3 text-sm font-semibold text-[#37317F] hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {saving && <FiLoader className="animate-spin" />}
                    {saving ? "Saving..." : "Save as Draft"}
                </button>

                <button
                    type="button"
                    disabled={saving || sending}
                    onClick={handleSendQuotation}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#37317F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2d286a] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {sending ? "Sending..." : "Send Quotation"}
                </button>
            </div>

        </div>
    );
};

export default CreateQuotation;
