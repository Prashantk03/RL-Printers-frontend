
import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiChevronDown,
  FiUser,
  FiPackage,
  FiFileText,
  FiSettings,
  FiLogOut,
  FiGrid,
} from "react-icons/fi";

import logo from "../../assets/rl-printers-logo.png";

interface AuthUser {
  name?: string;
  email?: string;
  role?: "user" | "admin";
}

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState<AuthUser | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [accountMenu, setAccountMenu] = useState(false);

  // Read authentication details
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, [location.pathname]);

  // Close menus after navigation
  useEffect(() => {
    setMobileMenu(false);
    setAccountMenu(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setAccountMenu(false);

    navigate("/login");
  };

  const isAdmin = user?.role === "admin";
  const isCustomer = user?.role === "user";

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isPortalPage =
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/account") ||
    location.pathname.startsWith("/admin");

  if (isPortalPage) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">

        {/* Logo */}
        <Link to="/" className="flex items-center shrink-0">
          <img
            src={logo}
            alt="RL Printers"
            className="h-14 w-auto object-contain sm:h-16"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors ${location.pathname === link.path
                  ? "text-[#37317F]"
                  : "text-gray-600 hover:text-[#37317F]"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-3 md:flex">

          {!user && (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-[#37317F] transition hover:bg-indigo-50"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-[#37317F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#F36B21]"
              >
                Sign Up
              </Link>
            </>
          )}

          {isCustomer && (
            <div className="relative">
              <button
                onClick={() => setAccountMenu(!accountMenu)}
                className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-[#37317F] hover:text-[#37317F]"
              >
                <FiUser size={17} />
                My Account
                <FiChevronDown
                  className={`transition-transform ${accountMenu ? "rotate-180" : ""
                    }`}
                />
              </button>

              {accountMenu && (
                <div className="absolute right-0 mt-3 w-56 overflow-hidden rounded-xl border border-gray-100 bg-white py-2 shadow-xl">

                  <div className="border-b border-gray-100 px-4 py-3">
                    <p className="font-semibold text-gray-800">
                      {user.name || "My Account"}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      {user.email}
                    </p>
                  </div>

                  <Link
                    to="/dashboard"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#37317F]"
                  >
                    <FiGrid /> Dashboard
                  </Link>

                  <Link
                    to="/account/quotations"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#37317F]"
                  >
                    <FiFileText /> My Quotations
                  </Link>

                  <Link
                    to="/account/orders"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#37317F]"
                  >
                    <FiPackage /> My Orders
                  </Link>

                  <Link
                    to="/account/settings"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#37317F]"
                  >
                    <FiSettings /> Account Settings
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 border-t border-gray-100 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                  >
                    <FiLogOut /> Logout
                  </button>
                </div>
              )}
            </div>
          )}

          {isAdmin && (
            <Link
              to="/admin/dashboard"
              className="rounded-lg bg-[#37317F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#F36B21]"
            >
              Admin Panel
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="text-2xl text-[#37317F] md:hidden"
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenu && (
        <div className="border-t border-gray-100 bg-white px-5 py-4 shadow-lg md:hidden">

          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="rounded-lg px-3 py-3 text-sm font-medium text-gray-700 hover:bg-indigo-50 hover:text-[#37317F]"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-4 border-t border-gray-100 pt-4">

            {!user && (
              <div className="flex flex-col gap-2">
                <Link
                  to="/login"
                  className="rounded-lg border border-[#37317F] px-4 py-3 text-center text-sm font-semibold text-[#37317F]"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="rounded-lg bg-[#37317F] px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {isCustomer && (
              <div className="flex flex-col gap-1">
                <p className="px-3 pb-2 text-sm font-semibold text-gray-800">
                  Hello, {user.name || "Customer"}
                </p>

                <Link
                  to="/dashboard"
                  className="rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
                >
                  My Dashboard
                </Link>

                <Link
                  to="/account/quotations"
                  className="rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
                >
                  My Quotations
                </Link>

                <Link
                  to="/account/orders"
                  className="rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
                >
                  My Orders
                </Link>

                <Link
                  to="/account/settings"
                  className="rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
                >
                  Account Settings
                </Link>

                <button
                  onClick={handleLogout}
                  className="rounded-lg px-3 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </div>
            )}

            {isAdmin && (
              <Link
                to="/admin/dashboard"
                className="block rounded-lg bg-[#37317F] px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Admin Panel
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
