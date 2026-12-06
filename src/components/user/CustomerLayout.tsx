
import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiFileText,
  FiPackage,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiPrinter,
  FiChevronRight,
  FiHome,
} from "react-icons/fi";

import logo from "../../assets/rl-printers-logo.png";

const navigation = [
  { name: "Dashboard", path: "/dashboard", icon: FiGrid, end: true },
  { name: "My Quotations", path: "/account/quotations", icon: FiFileText },
  { name: "My Orders", path: "/account/orders", icon: FiPackage },
  { name: "Account Settings", path: "/account/settings", icon: FiSettings },
];

interface AuthUser {
  name?: string;
  email?: string;
}

export default function CustomerLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user");
  let user: AuthUser = {};

  try {
    user = storedUser ? JSON.parse(storedUser) : {};
  } catch {
    user = {};
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#17172F] text-white">
      <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
        <img
          src={logo}
          alt="RL Printers"
          className="h-12 w-auto rounded bg-white p-1 object-contain"
        />
        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-2 text-gray-300 hover:bg-white/10 lg:hidden"
          aria-label="Close menu"
        >
          <FiX size={22} />
        </button>
      </div>

      <div className="px-5 py-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
          Customer Portal
        </p>
        <p className="mt-1 text-sm text-gray-300">
          Manage your printing services
        </p>
      </div>

      <nav className="flex-1 space-y-2 px-3">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${isActive
                  ? "bg-[#37317F] text-white shadow-lg"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <span className="flex items-center gap-3">
                <Icon size={19} />
                {item.name}
              </span>
              <FiChevronRight size={16} />
            </NavLink>
          );
        })}

        {/* Back to Website */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="mt-4 flex items-center gap-3 rounded-xl border border-white/15 px-4 py-3 text-sm font-medium text-orange-300 transition hover:bg-white/10 hover:text-orange-200"
        >
          <FiHome size={19} />
          Back to Website
        </Link>
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="mb-4 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F36B21] font-semibold text-white">
            {(user.name?.charAt(0) || "C").toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {user.name || "Customer"}
            </p>
            <p className="truncate text-xs text-gray-400">
              {user.email || ""}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/10"
        >
          <FiLogOut size={19} />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm lg:hidden">
        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-lg p-2 text-[#37317F] hover:bg-gray-100"
          aria-label="Open menu"
        >
          <FiMenu size={23} />
        </button>

        <img
          src={logo}
          alt="RL Printers"
          className="h-10 w-auto object-contain"
        />

        <FiPrinter size={22} className="text-[#37317F]" />
      </header>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
          />

          <aside className="absolute inset-y-0 left-0 w-[min(18rem,85vw)] shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="min-h-screen min-w-0 lg:ml-64">
        <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
