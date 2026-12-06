
import { useEffect, useState, type FormEvent } from "react";
import {
  FiUser,
  FiBriefcase,
  FiLock,
  FiSave,
  FiShield,
  FiLoader,
  FiMail,
  FiCheckCircle,
  FiEdit2,
  FiX,
  FiRefreshCw,
} from "react-icons/fi";
import toast from "react-hot-toast";

import {
  getAccountProfile,
  updateAccountProfile,
  changeAccountPassword,
  requestEmailChangeOTP,
  verifyEmailChangeOTP,
  type AccountProfile,
} from "../../api/settings.api";

const initialProfile: AccountProfile = {
  id: "",
  name: "",
  email: "",
  role: "user",
  customerType: "individual",
  phone: "",
  companyName: "",
  address: "",
  gstNumber: "",
  isEmailVerified: false,
  emailVerifiedAt: null,
};

export default function AccountSettings() {
  const [profile, setProfile] =
    useState<AccountProfile>(initialProfile);

  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  // Email change states
  const [emailChangeOpen, setEmailChangeOpen] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [sendingOTP, setSendingOTP] = useState(false);
  const [verifyingOTP, setVerifyingOTP] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Load profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);

        const user = await getAccountProfile();

        setProfile({
          ...initialProfile,
          ...user,
          customerType: user.customerType || "individual",
        });
      } catch (error: any) {
        toast.error(
          error.response?.data?.message ||
          "Unable to load account information."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Resend OTP countdown
  useEffect(() => {
    if (!otpSent || resendCountdown <= 0) return;

    const timer = window.setTimeout(() => {
      setResendCountdown((previous) => previous - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [otpSent, resendCountdown]);

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#37317F] focus:ring-2 focus:ring-[#37317F]/10";

  const labelClass = "text-sm font-semibold text-gray-700";

  const handleProfileChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Save profile information
  const handleProfileSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!profile.name.trim() || !profile.email.trim()) {
      toast.error("Name and email are required.");
      return;
    }

    try {
      setSavingProfile(true);

      const response = await updateAccountProfile({
        name: profile.name.trim(),
        email: profile.email.trim(),
        phone: profile.phone || "",
        customerType: profile.customerType,
        companyName:
          profile.customerType === "business"
            ? profile.companyName || ""
            : "",
        address: profile.address || "",
        gstNumber:
          profile.customerType === "business"
            ? profile.gstNumber || ""
            : "",
      });

      if (response.user) {
        setProfile({
          ...initialProfile,
          ...response.user,
          customerType:
            response.user.customerType || "individual",
        });

        const storedUser = localStorage.getItem("user");

        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);

          localStorage.setItem(
            "user",
            JSON.stringify({
              ...parsedUser,
              id: response.user.id,
              name: response.user.name,
              email: response.user.email,
              role: response.user.role,
              customerType: response.user.customerType,
            })
          );
        }
      }

      toast.success(
        response.message || "Account updated successfully."
      );
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
        "Unable to update account information."
      );
    } finally {
      setSavingProfile(false);
    }
  };

  // Open email change section
  const openEmailChange = () => {
    setNewEmail("");
    setOtp("");
    setOtpSent(false);
    setResendCountdown(0);
    setEmailChangeOpen(true);
  };

  // Cancel email change
  const cancelEmailChange = () => {
    setEmailChangeOpen(false);
    setNewEmail("");
    setOtp("");
    setOtpSent(false);
    setResendCountdown(0);
  };

  // Request OTP
  const handleRequestEmailOTP = async () => {

    const normalizedEmail = newEmail.trim().toLowerCase();

    if (!normalizedEmail) {
      toast.error("Please enter your new email address.");
      return;
    }

    if (normalizedEmail === profile.email.toLowerCase()) {
      toast.error("This is already your current email address.");
      return;
    }

    try {
      setSendingOTP(true);

      const response = await requestEmailChangeOTP(
        normalizedEmail
      );

      setNewEmail(response.email);
      setOtp("");
      setOtpSent(true);
      setResendCountdown(response.resendAfter || 60);

      toast.success(
        response.message || "Verification OTP sent successfully."
      );
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
        "Unable to send verification OTP."
      );
    } finally {
      setSendingOTP(false);
    }
  };

  // Resend OTP
  const handleResendOTP = async () => {
    if (resendCountdown > 0 || sendingOTP) return;

    try {
      setSendingOTP(true);

      const response = await requestEmailChangeOTP(
        newEmail.trim().toLowerCase()
      );

      setResendCountdown(response.resendAfter || 60);
      setOtp("");

      toast.success("A new verification OTP has been sent.");
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        "Unable to resend verification OTP.";

      toast.error(message);

      // Synchronize countdown with server cooldown if provided.
      const match = message.match(/wait (\d+) seconds/i);

      if (match) {
        setResendCountdown(Number(match[1]));
      }
    } finally {
      setSendingOTP(false);
    }
  };

  // Verify OTP and update email
  const handleVerifyEmailOTP = async () => {

    if (!/^\d{6}$/.test(otp)) {
      toast.error("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setVerifyingOTP(true);

      const response = await verifyEmailChangeOTP(
        newEmail.trim().toLowerCase(),
        otp
      );

      const updatedEmail = response.email;

      setProfile((previous) => ({
        ...previous,
        email: updatedEmail,
        isEmailVerified: true,
        emailVerifiedAt: new Date().toISOString(),
      }));

      // Update local login information.
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);

        localStorage.setItem(
          "user",
          JSON.stringify({
            ...parsedUser,
            email: updatedEmail,
          })
        );
      }

      toast.success(
        response.message || "Email updated successfully."
      );

      cancelEmailChange();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
        "Unable to verify your new email address."
      );
    } finally {
      setVerifyingOTP(false);
    }
  };

  // Change password
  const handlePasswordSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const {
      currentPassword,
      newPassword,
      confirmPassword,
    } = passwordData;

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      toast.error(
        "New password must contain at least 8 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      toast.error(
        "New password must be different from your current password."
      );
      return;
    }

    try {
      setChangingPassword(true);

      const response = await changeAccountPassword(passwordData);

      toast.success(
        response.message || "Password changed successfully."
      );

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
        "Unable to change password."
      );
    } finally {
      setChangingPassword(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#37317F]" />
          <p className="mt-4 text-sm text-gray-500">
            Loading account settings...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Page Heading */}
      <section>
        <p className="text-sm font-medium text-[#F36B21]">
          ACCOUNT MANAGEMENT
        </p>

        <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
          Account Settings
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Manage your personal details, business information and account
          security.
        </p>
      </section>

      {/* Profile Information */}
      <form onSubmit={handleProfileSubmit}>
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:px-6">
            <div className="rounded-xl bg-indigo-50 p-3 text-[#37317F]">
              <FiUser size={21} />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">
                Personal Information
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Your basic contact and account details.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <label className={labelClass} htmlFor="name">
                Full Name *
              </label>

              <input
                id="name"
                name="name"
                type="text"
                value={profile.name}
                onChange={handleProfileChange}
                placeholder="Enter your full name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass} htmlFor="email">
                Email Address
              </label>

              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={profile.email}
                  readOnly
                  className={`${inputClass} cursor-not-allowed bg-gray-50 pr-28`}
                />

                <div className="absolute right-3 top-1/2 mt-1 -translate-y-1/2">
                  {profile.isEmailVerified ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-xs font-semibold text-green-700">
                      <FiCheckCircle size={13} />
                      Verified
                    </span>
                  ) : (
                    <span className="rounded-full bg-orange-50 px-2 py-1 text-xs font-semibold text-orange-700">
                      Unverified
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={openEmailChange}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#37317F] transition hover:text-[#F36B21]"
              >
                <FiEdit2 size={13} />
                Change Email Address
              </button>
            </div>

            <div>
              <label className={labelClass} htmlFor="phone">
                Phone Number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                value={profile.phone}
                onChange={handleProfileChange}
                placeholder="Enter your phone number"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass} htmlFor="customerType">
                Customer Type *
              </label>

              <select
                id="customerType"
                name="customerType"
                value={profile.customerType}
                onChange={handleProfileChange}
                className={inputClass}
              >
                <option value="individual">
                  Individual Customer
                </option>
                <option value="business">
                  Business Customer
                </option>
              </select>
            </div>
          </div>

          {/* Email Change Section */}
          {emailChangeOpen && (
            <div className="border-t border-gray-100 bg-indigo-50/40 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-indigo-100 p-3 text-[#37317F]">
                    <FiMail size={20} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">
                      Change Email Address
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Verify your new email to update your account.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={cancelEmailChange}
                  className="rounded-lg p-2 text-gray-500 transition hover:bg-white hover:text-red-500"
                  aria-label="Cancel email change"
                >
                  <FiX size={19} />
                </button>
              </div>

              {!otpSent ? (
                <div className="mt-5">
                  <label
                    htmlFor="newEmail"
                    className={labelClass}
                  >
                    New Email Address
                  </label>

                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <input
                      id="newEmail"
                      type="email"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="Enter your new email address"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#37317F] focus:ring-2 focus:ring-[#37317F]/10"
                      autoComplete="email"
                      required
                    />

                    <button
                      type="button"
                      onClick={handleRequestEmailOTP}
                      disabled={sendingOTP}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#37317F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#29245F] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {sendingOTP ? (
                        <FiLoader className="animate-spin" size={17} />
                      ) : (
                        <FiMail size={17} />
                      )}

                      {sendingOTP ? "Sending..." : "Send OTP"}
                    </button>
                  </div>

                  <p className="mt-2 text-xs text-gray-500">
                    A verification code will be sent to your new email
                    address.
                  </p>
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-indigo-100 bg-white p-4">
                    <p className="text-xs text-gray-500">
                      Verification code sent to
                    </p>

                    <p className="mt-1 break-all font-semibold text-gray-900">
                      {newEmail}
                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                      Your OTP expires in 5 minutes.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="emailOTP"
                      className={labelClass}
                    >
                      Enter 6-Digit Verification Code
                    </label>

                    <input
                      id="emailOTP"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      pattern="[0-9]{6}"
                      value={otp}
                      onChange={(e) =>
                        setOtp(
                          e.target.value.replace(/\D/g, "").slice(0, 6)
                        )
                      }
                      placeholder="000000"
                      className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-4 text-center text-xl font-bold tracking-[0.5em] text-[#37317F] outline-none transition focus:border-[#37317F] focus:ring-2 focus:ring-[#37317F]/10"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleVerifyEmailOTP}
                      disabled={verifyingOTP || otp.length !== 6}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#37317F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#29245F] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {verifyingOTP ? (
                        <FiLoader className="animate-spin" size={17} />
                      ) : (
                        <FiCheckCircle size={17} />
                      )}

                      {verifyingOTP
                        ? "Verifying..."
                        : "Verify & Update Email"}
                    </button>

                    <button
                      type="button"
                      onClick={handleResendOTP}
                      disabled={sendingOTP || resendCountdown > 0}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-[#37317F] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {sendingOTP ? (
                        <FiLoader className="animate-spin" size={16} />
                      ) : (
                        <FiRefreshCw size={16} />
                      )}

                      {resendCountdown > 0
                        ? `Resend in ${resendCountdown}s`
                        : "Resend OTP"}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setOtp("");
                      setResendCountdown(0);
                    }}
                    className="text-xs font-semibold text-gray-500 transition hover:text-[#37317F]"
                  >
                    Change the new email address
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Business Information */}
          {profile.customerType === "business" && (
            <div className="border-t border-gray-100">
              <div className="flex items-center gap-3 p-5 sm:px-6">
                <div className="rounded-xl bg-orange-50 p-3 text-[#F36B21]">
                  <FiBriefcase size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-gray-900">
                    Business Information
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Details for your company or business.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 p-5 pt-0 sm:grid-cols-2 sm:p-6 sm:pt-0">
                <div>
                  <label
                    className={labelClass}
                    htmlFor="companyName"
                  >
                    Company Name
                  </label>

                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    value={profile.companyName}
                    onChange={handleProfileChange}
                    placeholder="Enter company name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    className={labelClass}
                    htmlFor="gstNumber"
                  >
                    GST Number
                  </label>

                  <input
                    id="gstNumber"
                    name="gstNumber"
                    type="text"
                    value={profile.gstNumber}
                    onChange={handleProfileChange}
                    placeholder="Enter GST number"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    className={labelClass}
                    htmlFor="address"
                  >
                    Business Address
                  </label>

                  <textarea
                    id="address"
                    name="address"
                    rows={3}
                    value={profile.address}
                    onChange={handleProfileChange}
                    placeholder="Enter your business address"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end border-t border-gray-100 p-5 sm:px-6">
            <button
              type="submit"
              disabled={savingProfile}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#37317F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#29245F] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {savingProfile ? (
                <FiLoader className="animate-spin" size={17} />
              ) : (
                <FiSave size={17} />
              )}

              {savingProfile ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </section>
      </form>

      {/* Change Password */}
      <form onSubmit={handlePasswordSubmit}>
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:px-6">
            <div className="rounded-xl bg-orange-50 p-3 text-[#F36B21]">
              <FiLock size={21} />
            </div>

            <div>
              <h2 className="font-bold text-gray-900">
                Change Password
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Keep your account secure with a strong password.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
            <div className="sm:col-span-2">
              <label
                className={labelClass}
                htmlFor="currentPassword"
              >
                Current Password *
              </label>

              <input
                id="currentPassword"
                type="password"
                autoComplete="current-password"
                value={passwordData.currentPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    currentPassword: e.target.value,
                  })
                }
                placeholder="Enter current password"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label
                className={labelClass}
                htmlFor="newPassword"
              >
                New Password *
              </label>

              <input
                id="newPassword"
                type="password"
                autoComplete="new-password"
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    newPassword: e.target.value,
                  })
                }
                placeholder="Minimum 8 characters"
                className={inputClass}
                minLength={8}
                required
              />
            </div>

            <div>
              <label
                className={labelClass}
                htmlFor="confirmPassword"
              >
                Confirm New Password *
              </label>

              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    confirmPassword: e.target.value,
                  })
                }
                placeholder="Re-enter new password"
                className={inputClass}
                minLength={8}
                required
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-gray-100 p-5 sm:flex-row sm:items-center sm:px-6">
            <p className="flex items-center gap-2 text-xs text-gray-500">
              <FiShield className="shrink-0 text-green-600" size={16} />
              Your password is securely updated.
            </p>

            <button
              type="submit"
              disabled={changingPassword}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F36B21] px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {changingPassword ? (
                <FiLoader className="animate-spin" size={17} />
              ) : (
                <FiLock size={17} />
              )}

              {changingPassword
                ? "Updating..."
                : "Update Password"}
            </button>
          </div>
        </section>
      </form>
    </div>
  );
}
