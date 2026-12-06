
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  getMyQuotationById,
  downloadMyQuotationPdf,
  acceptMyQuotation,
} from "../../api/customerQuotations.api";
import type { CustomerQuotation } from "../../api/customerQuotations.api";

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

export default function QuotationDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [quotation, setQuotation] =
    useState<CustomerQuotation | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [accepting, setAccepting] = useState(false);
  const [error, setError] = useState("");

  const fetchQuotation = async () => {
    if (!id) {
      setError("Invalid quotation ID.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await getMyQuotationById(id);
      setQuotation(data);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Unable to load quotation."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotation();
  }, [id]);

  const handleDownload = async () => {
    if (!id) return;

    try {
      setDownloading(true);

      const blob = await downloadMyQuotationPdf(id);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `${quotation?.quotationNumber || "quotation"}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      toast.success("Quotation downloaded successfully.");
    } catch {
      toast.error("Unable to download quotation.");
    } finally {
      setDownloading(false);
    }
  };

  const handleAccept = async () => {
    if (!id || !quotation || accepting) return;

    const confirmed = window.confirm(
      `Are you sure you want to accept quotation ${quotation.quotationNumber} for ${formatCurrency(quotation.grandTotal)}? Accepting will create an order.`
    );

    if (!confirmed) return;

    try {
      setAccepting(true);

      const response = await acceptMyQuotation(id);

      toast.success(
        response.message || "Quotation accepted and order created successfully."
      );

      await fetchQuotation();
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Unable to accept quotation."
      );
    } finally {
      setAccepting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500">Loading quotation...</p>
      </div>
    );
  }

  if (error || !quotation) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
        <h2 className="text-xl font-semibold text-gray-900">
          Quotation not found
        </h2>

        <p className="mt-2 text-gray-500">
          {error || "This quotation is unavailable."}
        </p>

        <button
          onClick={() => navigate("/account/quotations")}
          className="mt-5 rounded-lg bg-[#37317F] px-5 py-2.5 text-white"
        >
          Back to My Quotations
        </button>
      </div>
    );
  }

  const statusStyles: Record<string, string> = {
    Sent: "bg-blue-50 text-blue-700",
    Accepted: "bg-green-50 text-green-700",
    Rejected: "bg-red-50 text-red-700",
    Expired: "bg-gray-100 text-gray-600",
  };

  const isExpired =
    new Date(quotation.validUntil).getTime() < Date.now();

  const canAccept =
    quotation.status === "Sent" && !isExpired;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <button
            onClick={() => navigate("/account/quotations")}
            className="mb-3 text-sm font-medium text-[#37317F] hover:underline"
          >
            ← Back to My Quotations
          </button>

          <p className="text-sm font-medium uppercase tracking-wide text-[#F36B21]">
            Customer Portal
          </p>

          <h1 className="mt-1 text-2xl font-bold text-gray-900">
            Quotation Details
          </h1>

          <p className="mt-1 text-gray-500">
            Review your printing quotation and pricing.
          </p>
        </div>

        <button
          onClick={handleDownload}
          disabled={downloading}
          className="rounded-lg bg-[#37317F] px-5 py-3 font-medium text-white transition hover:bg-[#29245F] disabled:opacity-60"
        >
          {downloading ? "Downloading..." : "↓ Download PDF"}
        </button>
      </div>

      {/* Quotation information */}
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          <div>
            <p className="text-sm text-gray-500">Quotation Number</p>

            <h2 className="mt-1 text-xl font-bold text-gray-900">
              {quotation.quotationNumber}
            </h2>
          </div>

          <span
            className={`h-fit w-fit rounded-full px-4 py-2 text-sm font-semibold ${
              statusStyles[quotation.status] ||
              "bg-gray-100 text-gray-600"
            }`}
          >
            {quotation.status}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 border-t border-gray-100 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-sm text-gray-500">Quotation Date</p>
            <p className="mt-1 font-medium text-gray-900">
              {formatDate(quotation.sentAt || quotation.createdAt)}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Valid Until</p>
            <p className="mt-1 font-medium text-gray-900">
              {formatDate(quotation.validUntil)}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Customer</p>
            <p className="mt-1 font-medium text-gray-900">
              {quotation.customerDetails.name}
            </p>
          </div>
        </div>
      </div>

      {/* Quotation items */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Printing Items
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Details of the items included in this quotation.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Quantity</th>
                <th className="px-6 py-4 font-semibold">Unit Price</th>
                <th className="px-6 py-4 text-right font-semibold">
                  Amount
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {quotation.items.map((item, index) => (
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

        {/* Price summary */}
        <div className="flex justify-end border-t border-gray-100 p-6">
          <div className="w-full space-y-3 sm:max-w-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatCurrency(quotation.subtotal)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Discount</span>
              <span>- {formatCurrency(quotation.discount)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Taxable Amount</span>
              <span>{formatCurrency(quotation.taxableAmount)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>GST ({quotation.gstRate}%)</span>
              <span>{formatCurrency(quotation.gstAmount)}</span>
            </div>

            <div className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold text-gray-900">
              <span>Grand Total</span>
              <span className="text-[#37317F]">
                {formatCurrency(quotation.grandTotal)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Terms and conditions */}
      {quotation.termsAndConditions && (
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Terms & Conditions
          </h2>

          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-gray-600">
            {quotation.termsAndConditions}
          </p>
        </div>
      )}

      {/* Accept quotation */}
      {canAccept && (
        <div className="rounded-xl border border-[#37317F]/20 bg-white p-6">
          <h2 className="text-lg font-bold text-gray-900">
            Ready to proceed?
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            By accepting this quotation, you confirm the quoted items
            and total amount. An order will be created in your account.
          </p>

          <button
            onClick={handleAccept}
            disabled={accepting}
            className="mt-5 w-full rounded-lg bg-[#F36B21] px-6 py-3 font-semibold text-white transition hover:bg-[#D95713] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {accepting ? "Processing..." : "Accept Quotation"}
          </button>
        </div>
      )}

      {/* Already accepted */}
      {quotation.status === "Accepted" && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-6">
          <h2 className="font-bold text-green-800">
            Quotation Accepted
          </h2>

          <p className="mt-2 text-sm text-green-700">
            Your quotation has been accepted and an order has been
            created. You can track it from My Orders.
          </p>
        </div>
      )}

      {/* Expired */}
      {(quotation.status === "Expired" ||
        (quotation.status === "Sent" && isExpired)) && (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
          <h2 className="font-bold text-gray-800">
            Quotation Expired
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            This quotation is no longer valid. Please contact us if
            you need an updated quotation.
          </p>
        </div>
      )}
    </div>
  );
}
