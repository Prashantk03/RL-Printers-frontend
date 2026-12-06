
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import UserDashboard from "../pages/user/UserDashboard";
import MyQuotations from "../pages/user/MyQuotations";
import QuotationDetails from "../pages/user/QuotationDetails";
import MyOrders from "../pages/user/MyOrders";
import UserOrderDetails from "../pages/user/OrderDetails";
import AccountSettings from "../pages/user/AccountSettings";

import AdminDashboard from "../pages/admin/AdminDashboard";
import Orders from "../pages/admin/AdminOrders";
import OrderDetails from "../pages/admin/OrderDetails";
import Customers from "../pages/admin/Customers";
import CustomerDetails from "../pages/admin/CustomerDetails";
import Settings from "../pages/admin/Settings";
import AdminEnquiries from "../pages/admin/AdminEnquiries";
import EnquiryDetails from "../pages/admin/EnquiryDetails";
import AdminQuotations from "../pages/admin/AdminQuotations";
import CreateQuotation from "../pages/admin/CreateQuotation";

import Home from "../pages/public/Home";
import Services from "../pages/public/Services";
import About from "../pages/public/About";
import Contact from "../pages/public/Contact";

import PublicLayout from "../components/public/PublicLayout";
import AdminLayout from "../components/admin/AdminLayout";
import CustomerLayout from "../components/user/CustomerLayout";

import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Website */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected User Routes */}
      <Route element={<ProtectedRoute />}>
        {/* Customer Portal */}
        <Route element={<CustomerLayout />}>
          <Route
            path="/dashboard"
            element={<UserDashboard />}
          />

          <Route
            path="account/quotations"
            element={<MyQuotations />}
          />

          <Route
            path="account/quotations/:id"
            element={<QuotationDetails />}
          />

          <Route
            path="account/orders"
            element={<MyOrders />}
          />

          <Route
            path="account/orders/:id"
            element={<UserOrderDetails />}
          />

          <Route
            path="account/settings"
            element={<AccountSettings />}
          />
        </Route>

        {/* Admin Routes */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route
              path="dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="orders"
              element={<Orders />}
            />

            <Route
              path="orders/:id"
              element={<OrderDetails />}
            />

            <Route
              path="customers"
              element={<Customers />}
            />

            <Route
              path="customers/:id"
              element={<CustomerDetails />}
            />

            <Route
              path="settings"
              element={<Settings />}
            />

            <Route
              path="enquiries"
              element={<AdminEnquiries />}
            />

            <Route
              path="enquiries/:id"
              element={<EnquiryDetails />}
            />

            <Route
              path="quotations"
              element={<AdminQuotations />}
            />

            <Route
              path="quotations/create/:id"
              element={<CreateQuotation />}
            />
          </Route>
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
