
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    FiArrowLeft,
    FiUser,
    FiMail,
    FiCalendar,
    FiShoppingBag,
    FiDollarSign,
    FiEye,
} from "react-icons/fi";

import api from "../../api/axios";

export default function CustomerDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [customerData, setCustomerData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCustomer = async () => {
            try {
                setLoading(true);
                setError("");

                const { data } = await api.get(`/customers/${id}`);

                setCustomerData(data);
            } catch (err: any) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load customer details."
                );
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchCustomer();
    }, [id]);

    if (loading) {
        return (
            <div className="p-8 text-gray-500">
                Loading customer details...
            </div>
        );
    }

    if (error || !customerData) {
        return (
            <div className="p-8">
                <button
                    onClick={() => navigate("/admin/customers")}
                    className="flex items-center gap-2 text-gray-600 mb-5"
                >
                    <FiArrowLeft /> Back to Customers
                </button>

                <p className="text-red-600">
                    {error || "Customer not found."}
                </p>
            </div>
        );
    }

    const { customer, stats, orders } = customerData;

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
            maximumFractionDigits: 0,
        }).format(amount || 0);

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <button
                        onClick={() => navigate("/admin/customers")}
                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-black mb-3"
                    >
                        <FiArrowLeft /> Back to Customers
                    </button>

                    <h1 className="text-3xl font-bold text-gray-900">
                        Customer Details
                    </h1>

                    <p className="text-gray-500 mt-1">
                        View customer information and order history.
                    </p>
                </div>
            </div>

            {/* Customer Information */}
            <div className="bg-white border rounded-xl p-6">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-2xl font-bold">
                        {customer.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h2 className="text-xl font-bold">
                            {customer.name}
                        </h2>
                        <p className="text-gray-500">
                            Customer ID: #{customer._id.slice(-6).toUpperCase()}
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5 mt-6 pt-5 border-t">
                    <div className="flex items-center gap-3">
                        <FiMail className="text-gray-400" />
                        <div>
                            <p className="text-sm text-gray-500">Email</p>
                            <p className="font-medium">{customer.email}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <FiCalendar className="text-gray-400" />
                        <div>
                            <p className="text-sm text-gray-500">Joined Date</p>
                            <p className="font-medium">
                                {formatDate(customer.createdAt)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Statistics */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

                <StatCard
                    title="Total Orders"
                    value={stats.totalOrders}
                    icon={<FiShoppingBag />}
                />

                <StatCard
                    title="Total Spent"
                    value={formatCurrency(stats.totalSpent)}
                    icon={<FiDollarSign />}
                />

                <StatCard
                    title="Completed Orders"
                    value={stats.statusCounts.Completed}
                    icon={<FiUser />}
                />

            </div>

            {/* Order Status */}
            <div className="bg-white border rounded-xl p-6">
                <h2 className="text-lg font-bold mb-5">
                    Order Status Overview
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {Object.entries(stats.statusCounts).map(
                        ([status, count]: [string, any]) => (
                            <div
                                key={status}
                                className="bg-gray-50 rounded-lg p-4"
                            >
                                <p className="text-sm text-gray-500">{status}</p>
                                <p className="text-2xl font-bold mt-1">
                                    {count}
                                </p>
                            </div>
                        )
                    )}
                </div>
            </div>

            {/* Order History */}
            <div className="bg-white border rounded-xl overflow-hidden">
                <div className="p-6 border-b">
                    <h2 className="text-lg font-bold">
                        Order History
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        {orders.length} orders placed by this customer.
                    </p>
                </div>

                {orders.length === 0 ? (
                    <div className="p-10 text-center text-gray-500">
                        No orders found for this customer.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500">
                                <tr>
                                    <th className="p-4">Order ID</th>
                                    <th className="p-4">Printing Type</th>
                                    <th className="p-4">Dimensions</th>
                                    <th className="p-4">Quantity</th>
                                    <th className="p-4">Amount</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Date</th>
                                    <th className="p-4">Action</th>
                                </tr>
                            </thead>


                            <tbody className="divide-y divide-gray-100">
                                {orders.map((order: any) => {
                                    const statusStyles: Record<string, string> = {
                                        Pending: "bg-yellow-100 text-yellow-700",
                                        Processing: "bg-blue-100 text-blue-700",
                                        Printing: "bg-purple-100 text-purple-700",
                                        Completed: "bg-green-100 text-green-700",
                                        Cancelled: "bg-red-100 text-red-700",
                                    };

                                    return (
                                        <tr
                                            key={order._id}
                                            className="hover:bg-gray-50 transition"
                                        >
                                            <td className="p-4 font-semibold">
                                                #{order._id.slice(-6).toUpperCase()}
                                            </td>

                                            <td className="p-4">
                                                {order.printingType}
                                            </td>

                                            <td className="p-4">
                                                {order.width} × {order.height} {order.unit}
                                            </td>

                                            <td className="p-4">
                                                {order.quantity}
                                            </td>

                                            <td className="p-4 font-medium">
                                                {formatCurrency(order.price)}
                                            </td>

                                            <td className="p-4">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[order.status] ||
                                                        "bg-gray-100 text-gray-600"
                                                        }`}
                                                >
                                                    {order.status}
                                                </span>
                                            </td>

                                            <td className="p-4 text-gray-500">
                                                {formatDate(order.createdAt)}
                                            </td>

                                            <td className="p-4">
                                                <button
                                                    onClick={() =>
                                                        navigate(`/admin/orders/${order._id}`)
                                                    }
                                                    className="flex items-center gap-2 px-3 py-2 border rounded-lg hover:bg-gray-100 transition"
                                                >
                                                    <FiEye /> View
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>

                        </table>
                    </div>
                )}
            </div>

        </div>
    );
}

function StatCard({
    title,
    value,
    icon,
}: {
    title: string;
    value: string | number;
    icon: React.ReactNode;
}) {
    return (
        <div className="bg-white border rounded-xl p-5">
            <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{title}</p>
                <span className="text-xl text-gray-600">{icon}</span>
            </div>

            <h3 className="text-2xl font-bold mt-3">
                {value}
            </h3>
        </div>
    );
}
