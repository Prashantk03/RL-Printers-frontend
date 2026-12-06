
import { useState, useEffect } from "react";
import {
  FiBriefcase,
  FiUser,
  FiShoppingBag,
  FiBell,
  FiShield,
  FiSave,
  FiCheckCircle,
} from "react-icons/fi";
import {
  getAdminSettings,
  updateAdminSettings,
  getAdminProfile,
  updateAdminProfile,
  changeAdminPassword,
  type AdminSettings,
  type AdminProfile,
} from "../../api/settings.api";

import { FiEye, FiEyeOff } from "react-icons/fi";

type SettingsTab =
  | "business"
  | "account"
  | "orders"
  | "notifications"
  | "security";

export default function Settings() {
  const [activeTab, setActiveTab] =
    useState<SettingsTab>("business");

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [settings, setSettings] = useState<AdminSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [profile, setProfile] = useState<AdminProfile | null>(null);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAdminSettings();

        setSettings(data);
      } catch (error) {
        console.error("Failed to load settings:", error);
        setError("Unable to load settings. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getAdminProfile();
        setProfile(data);
      } catch (error) {
        console.error("Failed to load admin profile:", error);
      }
    };

    loadProfile();
  }, []);

  const updateBusiness = (
    field: keyof AdminSettings["business"],
    value: string
  ) => {
    setSettings((prev) =>
      prev
        ? {
          ...prev,
          business: {
            ...prev.business,
            [field]: value,
          },
        }
        : prev
    );
  };

  const updateOrderPreference = (
    field: keyof AdminSettings["orderPreferences"],
    value: string
  ) => {
    setSettings((prev) =>
      prev
        ? {
          ...prev,
          orderPreferences: {
            ...prev.orderPreferences,
            [field]: value,
          },
        }
        : prev
    );
  };

  const updateNotification = (
    field: keyof AdminSettings["notifications"],
    value: boolean
  ) => {
    setSettings((prev) =>
      prev
        ? {
          ...prev,
          notifications: {
            ...prev.notifications,
            [field]: value,
          },
        }
        : prev
    );
  };

  const navigation = [
    { id: "business", label: "Business Profile", icon: FiBriefcase },
    { id: "account", label: "Account Settings", icon: FiUser },
    { id: "orders", label: "Order Preferences", icon: FiShoppingBag },
    { id: "notifications", label: "Notifications", icon: FiBell },
    { id: "security", label: "Security", icon: FiShield },
  ] as const;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!settings) return;

    try {
      setSaving(true);
      setSaved(false);
      setError("");

      await updateAdminSettings({
        business: settings.business,
        orderPreferences: settings.orderPreferences,
        notifications: settings.notifications,
      });

      setSaved(true);

      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error("Failed to save settings:", error);
      setError("Unable to save settings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!profile) return;

    try {
      setSaving(true);
      setSaved(false);
      setError("");

      const response = await updateAdminProfile({
        name: profile.name,
        email: profile.email,
      });

      setProfile(response.user);
      setSaved(true);

      // Update stored user information
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);

        localStorage.setItem(
          "user",
          JSON.stringify({
            ...parsedUser,
            name: response.user.name,
            email: response.user.email,
          })
        );
      }

      setTimeout(() => setSaved(false), 3000);
    } catch (error: any) {
      console.error("Failed to update profile:", error);

      setError(
        error.response?.data?.message ||
        "Unable to update account settings."
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSave = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSaving(true);
      setSaved(false);
      setError("");

      await changeAdminPassword(passwordData);

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error: any) {
      console.error("Failed to change password:", error);

      setError(
        error.response?.data?.message ||
        "Unable to change password."
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-1 focus:ring-black";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-700";

  const renderContent = () => {
    switch (activeTab) {
      case "business":
        return (
          <>
            <div>
              <h3 className="text-lg font-semibold">Business Profile</h3>
              <p className="mt-1 text-sm text-gray-500">
                Manage your printing business information.
              </p>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Business Name</label>
                <input
                  className={inputClass}
                  value={settings?.business.name ?? ""}
                  onChange={(e) => updateBusiness("name", e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Business Email</label>
                <input
                  type="email"
                  className={inputClass}
                  placeholder="business@example.com"
                  value={settings?.business.email ?? ""}
                  onChange={(e) => updateBusiness("email", e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Contact Number</label>
                <input
                  className={inputClass}
                  placeholder="Enter phone number"
                  value={settings?.business.phone ?? ""}
                  onChange={(e) => updateBusiness("phone", e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Website</label>
                <input
                  className={inputClass}
                  placeholder="https://example.com"
                  value={settings?.business.website ?? ""}
                  onChange={(e) => updateBusiness("website", e.target.value)}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Business Address</label>
                <textarea
                  rows={3}
                  className={inputClass}
                  placeholder="Enter complete business address"
                  value={settings?.business.address ?? ""}
                  onChange={(e) => updateBusiness("address", e.target.value)}
                />
              </div>
            </div>
          </>
        );

      case "account":
        return (
          <>
            <div>
              <h3 className="text-lg font-semibold">Account Settings</h3>
              <p className="mt-1 text-sm text-gray-500">
                Manage your administrator account information.
              </p>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Full Name</label>
                <input
                  className={inputClass}
                  placeholder="Admin name"
                  value={profile?.name ?? ""}
                  onChange={(e) =>
                    setProfile((prev) =>
                      prev ? { ...prev, name: e.target.value } : prev
                    )
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  type="email"
                  className={inputClass}
                  placeholder="admin@example.com"
                  value={profile?.email ?? ""}
                  onChange={(e) =>
                    setProfile((prev) =>
                      prev ? { ...prev, email: e.target.value } : prev
                    )
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Account Role</label>
                <input
                  className={`${inputClass} bg-gray-50`}
                  value="Administrator"
                  readOnly
                />
              </div>
            </div>
          </>
        );

      case "orders":
        return (
          <>
            <div>
              <h3 className="text-lg font-semibold">Order Preferences</h3>
              <p className="mt-1 text-sm text-gray-500">
                Configure default preferences for printing orders.
              </p>
            </div>

            <div className="mt-7 space-y-6">
              <div>
                <label className={labelClass}>Default Measurement Unit</label>
                <select
                  className={inputClass}
                  value={settings?.orderPreferences.measurementUnit ?? "inch"}
                  onChange={(e) =>
                    updateOrderPreference("measurementUnit", e.target.value)
                  }
                >
                  <option value="inch">Inches (in)</option>
                  <option value="cm">Centimeters (cm)</option>
                  <option value="ft">Feet (ft)</option>
                  <option value="m">Meters (m)</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Default Order Status</label>
                <select
                  className={inputClass}
                  value={settings?.orderPreferences.defaultOrderStatus ?? "Pending"}
                  onChange={(e) =>
                    updateOrderPreference("defaultOrderStatus", e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Printing">Printing</option>
                </select>
              </div>

              <div className="rounded-lg border border-gray-200 p-4">
                <p className="font-medium text-gray-800">
                  Order Status Workflow
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Your current order statuses are:
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Pending", "Processing", "Printing", "Completed", "Cancelled"].map(
                    (status) => (
                      <span
                        key={status}
                        className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700"
                      >
                        {status}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </>
        );

      case "notifications":
        return (
          <>
            <div>
              <h3 className="text-lg font-semibold">Notifications</h3>
              <p className="mt-1 text-sm text-gray-500">
                Choose which notifications you want to receive.
              </p>
            </div>

            <div className="mt-7 divide-y divide-gray-100">
              {[
                {
                  key: "newOrders",
                  title: "New Orders",
                  description: "Get notified when a new order is placed.",
                },
                {
                  key: "orderUpdates",
                  title: "Order Updates",
                  description: "Get notified when an order status changes.",
                },
                {
                  key: "newCustomers",
                  title: "New Customers",
                  description: "Get notified when a new customer registers.",
                },
                {
                  key: "emailNotifications",
                  title: "Email Notifications",
                  description: "Receive business updates through email.",
                },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex cursor-pointer items-center justify-between gap-4 py-5"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {item.description}
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    checked={
                      settings?.notifications[
                      item.key as keyof AdminSettings["notifications"]
                      ] ?? false
                    }
                    onChange={(e) =>
                      updateNotification(
                        item.key as keyof AdminSettings["notifications"],
                        e.target.checked
                      )
                    }
                    className="h-5 w-5 accent-black"
                  />
                </label>
              ))}
            </div>
          </>
        );

      case "security":
        return (
          <>
            <div>
              <h3 className="text-lg font-semibold">Security</h3>
              <p className="mt-1 text-sm text-gray-500">
                Keep your administrator account secure.
              </p>
            </div>

            <div className="mt-7 space-y-5">
              <div>
                <label className={labelClass}>Current Password</label>
                <div className="relative">
                  <input
                    type={showPasswords.current ? "text" : "password"}
                    value={passwordData.currentPassword}
                    onChange={(e) =>
                      setPasswordData({
                        ...passwordData,
                        currentPassword: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 pr-12"
                    placeholder="Enter current password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPasswords((prev) => ({
                        ...prev,
                        current: !prev.current,
                      }))
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showPasswords.current ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className={labelClass}>New Password</label>
                <div className="relative">
                  <input
                    type={showPasswords.new ? "text" : "password"}
                    value={passwordData.newPassword}
                    onChange={(e) =>
                      setPasswordData({
                        ...passwordData,
                        newPassword: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 pr-12"
                    placeholder="Enter new password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPasswords((prev) => ({
                        ...prev,
                        new: !prev.new,
                      }))
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
                  >
                    {showPasswords.new ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className={labelClass}>Confirm New Password</label>
                <div className="relative">
                  <input
                    type={showPasswords.confirm ? "text" : "password"}
                    value={passwordData.confirmPassword}
                    onChange={(e) =>
                      setPasswordData({
                        ...passwordData,
                        confirmPassword: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 pr-12"
                    placeholder="Confirm new password"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPasswords((prev) => ({
                        ...prev,
                        confirm: !prev.confirm,
                      }))
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
                  >
                    {showPasswords.confirm ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm text-gray-500">Loading settings...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Settings
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your business and administrator preferences.
          </p>
        </div>
      </div>

      {/* Settings Layout */}
      <div className="grid items-start gap-6 lg:grid-cols-[260px_1fr]">

        {/* Sidebar */}
        <div className="rounded-xl border border-gray-200 bg-white p-3">
          <p className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            General Settings
          </p>

          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSaved(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${isActive
                    ? "bg-black text-white"
                    : "text-gray-600 hover:bg-gray-100"
                    }`}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <form
          onSubmit={
            activeTab === "account"
              ? handleProfileSave
              : activeTab === "security"
                ? handlePasswordSave
                : handleSave
          }
          className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8"
        >
          {renderContent()}

          <div className="mt-8 flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-center">
            {saved && (
              <span className="flex items-center gap-2 text-sm text-green-600">
                <FiCheckCircle />
                Settings saved successfully
              </span>
            )}

            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FiSave size={17} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
