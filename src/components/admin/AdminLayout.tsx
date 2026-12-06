
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
    FiHome,
    FiShoppingBag,
    FiUsers,
    FiSettings,
    FiLogOut,
    FiPrinter,
    FiMenu,
    FiX,
    FiInbox,
    FiFileText,
} from "react-icons/fi";

export default function AdminLayout() {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const user = JSON.parse(
        localStorage.getItem("user") || "{}"
    );

    const navigation = [
        {
            name: "Dashboard",
            icon: FiHome,
            path: "/admin/dashboard",
        },
        {
            name: "Orders",
            icon: FiShoppingBag,
            path: "/admin/orders",
        },
        {
            name: "Enquiries",
            icon: FiInbox,
            path: "/admin/enquiries",
        },
        {
            name: "Quotations",
            icon: FiFileText,
            path: "/admin/quotations",
        },
        {
            name: "Customers",
            icon: FiUsers,
            path: "/admin/customers",
        },
        {
            name: "Settings",
            icon: FiSettings,
            path: "/admin/settings",
        },
    ];

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login", { replace: true });
    };

    return (
        <div className="min-h-screen bg-gray-100 text-gray-900">

            {/* Mobile Header */}
            <header className="lg:hidden flex items-center justify-between bg-white border-b px-5 py-4">
                <div className="flex items-center gap-3">
                    <div className="bg-black text-white p-2 rounded-lg">
                        <FiPrinter size={22} />
                    </div>

                    <h1 className="text-xl font-bold">RL Printers</h1>
                </div>

                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="p-2 rounded-lg hover:bg-gray-100"
                >
                    {sidebarOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                </button>
            </header>

            <div className="flex min-h-screen">

                {/* Sidebar */}
                <aside
                    className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r flex flex-col transform transition-transform duration-300 lg:translate-x-0 lg:static lg:shrink-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                        }`}
                >


                    {/* Branding */}
                    <div className="h-20 shrink-0 flex items-center gap-3 px-5 border-b border-gray-200">
                        <div className="bg-black text-white w-12 h-12 shrink-0 rounded-xl flex items-center justify-center">
                            <FiPrinter size={24} />
                        </div>

                        <div className="min-w-0">
                            <h1 className="text-xl font-bold text-gray-900 leading-tight tracking-normal">
                                RL Printers
                            </h1>
                            <p className="text-xs text-gray-500 mt-1">
                                Admin Panel
                            </p>
                        </div>
                    </div>


                    {/* Navigation */}
                    <div className="p-5 flex-1">
                        <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-4">
                            Main Menu
                        </p>

                        <nav className="space-y-2">
                            {navigation.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.name}
                                        to={item.path}
                                        end={item.path === "/admin/dashboard"}
                                        onClick={() => setSidebarOpen(false)}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${isActive
                                                ? "bg-black text-white"
                                                : "text-gray-600 hover:bg-gray-100"
                                            }`
                                        }
                                    >
                                        <Icon size={19} />
                                        {item.name}
                                    </NavLink>
                                );
                            })}
                        </nav>
                    </div>

                    {/* User Information and Logout */}
                    <div className="border-t p-5">
                        <div className="mb-4">
                            <p className="font-semibold text-sm">
                                {user.name || "Administrator"}
                            </p>

                            <p className="text-xs text-gray-500">
                                {user.email || "Admin Account"}
                            </p>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 text-sm text-red-600 hover:bg-red-50 w-full p-3 rounded-lg transition"
                        >
                            <FiLogOut size={18} />
                            Logout
                        </button>
                    </div>

                </aside>

                {/* Mobile Overlay */}
                {sidebarOpen && (
                    <div
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                    />
                )}

                {/* Main Content */}
                <main className="flex-1 min-w-0 p-5 md:p-8">
                    <Outlet />
                </main>

            </div>
        </div>
    );
}
