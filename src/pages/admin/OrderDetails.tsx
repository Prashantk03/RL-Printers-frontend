
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
    FiArrowLeft,
    FiUser,
    FiPackage,
    FiFile,
    FiMessageSquare,
    FiRefreshCw,
    FiClock,
    FiCheckCircle,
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
    user: {
        _id: string;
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

interface TimelineStep {
    step: string;
    completed: boolean;
}

interface OrderTimeline {
    orderId: string;
    currentStatus: OrderStatus;
    timeline: TimelineStep[];
}

const statuses: OrderStatus[] = [
    "Pending",
    "Processing",
    "Printing",
    "Completed",
    "Cancelled",
];

const statusColors: Record<OrderStatus, string> = {
    Pending: "bg-yellow-100 text-yellow-700",
    Processing: "bg-blue-100 text-blue-700",
    Printing: "bg-purple-100 text-purple-700",
    Completed: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
};

export default function OrderDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState<Order | null>(null);
    const [timeline, setTimeline] = useState<TimelineStep[]>([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    const fetchOrderDetails = async () => {
        if (!id) return;

        try {
            setLoading(true);

            const [orderResponse, timelineResponse] = await Promise.all([
                api.get<Order>(`/orders/${id}`),
                api.get<OrderTimeline>(`/orders/${id}/timeline`),
            ]);

            setOrder(orderResponse.data);
            setTimeline(timelineResponse.data.timeline);
        } catch (error: any) {
            console.error("Order details error:", error);
            toast.error(
                error.response?.data?.message || "Failed to fetch order details"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrderDetails();
    }, [id]);

    const handleStatusChange = async (newStatus: OrderStatus) => {
        if (!order || newStatus === order.status) return;

        try {
            setUpdating(true);

            await api.patch(`/orders/${id}`, {
                status: newStatus,
            });

            toast.success("Order status updated successfully");

            await fetchOrderDetails();
        } catch (error: any) {
            console.error("Status update error:", error);
            toast.error(
                error.response?.data?.message || "Failed to update status"
            );
        } finally {
            setUpdating(false);
        }
    };

    const formatDate = (date: string) => {
        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <FiRefreshCw className="animate-spin text-2xl" />
                <span className="ml-3 text-gray-500">Loading order details...</span>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center">
                <FiPackage size={40} className="text-gray-400 mb-4" />
                <h2 className="text-xl font-bold">Order not found</h2>
                <button
                    onClick={() => navigate("/admin/orders")}
                    className="mt-5 text-blue-600 hover:underline"
                >
                    Back to Orders
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                <div>
                    <button
                        onClick={() => navigate("/admin/orders")}
                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-black mb-4"
                    >
                        <FiArrowLeft />
                        Back to Orders
                    </button>

                    <h1 className="text-2xl md:text-3xl font-bold">
                        Order Details
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Order ID: #{order._id.slice(-6).toUpperCase()}
                    </p>
                </div>

                <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold w-fit ${statusColors[order.status]}`}
                >
                    {order.status}
                </span>

            </div>

            {/* Order Information */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Main Information */}
                <div className="lg:col-span-2 space-y-6">

                    <section className="bg-white border rounded-xl p-6">

                        <div className="flex items-center gap-3 mb-6">
                            <FiPackage size={22} />
                            <h2 className="text-lg font-bold">Order Information</h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                            <div>
                                <p className="text-sm text-gray-500">Printing Type</p>
                                <p className="font-semibold mt-1">{order.printingType}</p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">Quantity</p>
                                <p className="font-semibold mt-1">{order.quantity}</p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">Dimensions</p>
                                <p className="font-semibold mt-1">
                                    {order.width} × {order.height} {order.unit}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">Order Date</p>
                                <p className="font-semibold mt-1">
                                    {formatDate(order.createdAt)}
                                </p>
                            </div>

                            {order.price != null && (
                                <div>
                                    <p className="text-sm text-gray-500">Price</p>
                                    <p className="font-semibold mt-1">
                                        ₹{order.price.toLocaleString("en-IN")}
                                    </p>
                                </div>
                            )}

                        </div>

                    </section>

                    {/* Design File */}
                    <section className="bg-white border rounded-xl p-6">

                        <div className="flex items-center gap-3 mb-5">
                            <FiFile size={22} />
                            <h2 className="text-lg font-bold">Design File</h2>
                        </div>

                        {order.designFile ? (
                            <div className="flex items-center gap-3 bg-gray-50 border rounded-lg p-4">
                                <FiFile size={24} className="text-gray-500" />
                                <div>
                                    <p className="font-medium text-sm">
                                        {order.designFile}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        Uploaded design file
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500">
                                No design file uploaded.
                            </p>
                        )}

                    </section>

                    {/* Customer Message */}
                    <section className="bg-white border rounded-xl p-6">

                        <div className="flex items-center gap-3 mb-5">
                            <FiMessageSquare size={22} />
                            <h2 className="text-lg font-bold">Customer Message</h2>
                        </div>

                        <p className="text-sm text-gray-600">
                            {order.message || "No additional instructions provided."}
                        </p>

                    </section>

                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">

                    {/* Customer Details */}
                    <section className="bg-white border rounded-xl p-6">

                        <div className="flex items-center gap-3 mb-5">
                            <FiUser size={22} />
                            <h2 className="text-lg font-bold">Customer</h2>
                        </div>

                        <p className="font-semibold">
                            {order.user?.name || "Unknown Customer"}
                        </p>

                        <p className="text-sm text-gray-500 mt-1 break-all">
                            {order.user?.email || "No email available"}
                        </p>

                    </section>

                    {/* Status Management */}
                    <section className="bg-white border rounded-xl p-6">

                        <h2 className="text-lg font-bold mb-4">
                            Update Order Status
                        </h2>

                        <select
                            value={order.status}
                            disabled={updating}
                            onChange={(e) =>
                                handleStatusChange(e.target.value as OrderStatus)
                            }
                            className="w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-black disabled:opacity-50"
                        >
                            {statuses.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>

                        {updating && (
                            <p className="text-xs text-gray-500 mt-2">
                                Updating order status...
                            </p>
                        )}

                    </section>

                    {/* Timeline */}
                    <section className="bg-white border rounded-xl p-6">

                        {order.status === "Cancelled" && (
                            <div className="mb-5 rounded-lg bg-red-50 border border-red-200 p-3">
                                <p className="text-sm font-semibold text-red-700">
                                    This order has been cancelled.
                                </p>
                            </div>
                        )}

                        <div className="flex items-center gap-3 mb-6">
                            <FiClock size={22} />
                            <h2 className="text-lg font-bold">Order Timeline</h2>
                        </div>

                        <div className="space-y-5">
                            {timeline.map((item, index) => (
                                <div key={`${item.step}-${index}`} className="flex gap-3">

                                    <div className="pt-1">
                                        <FiCheckCircle
                                            size={19}
                                            className={
                                                item.completed
                                                    ? "text-green-600"
                                                    : "text-gray-300"
                                            }
                                        />
                                    </div>

                                    <div>
                                        <p
                                            className={`text-sm font-medium ${item.completed
                                                    ? "text-gray-900"
                                                    : "text-gray-400"
                                                }`}
                                        >
                                            {item.step}
                                        </p>

                                        <p className="text-xs text-gray-400 mt-1">
                                            {item.completed ? "Completed" : "Pending"}
                                        </p>
                                    </div>

                                </div>
                            ))}
                        </div>

                    </section>

                </div>

            </div>

        </div>
    );
}
