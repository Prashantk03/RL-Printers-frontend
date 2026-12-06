import api from "./axios";

// ==========================================
// ADMIN SETTINGS
// ==========================================

export interface BusinessSettings {
  name: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  logo: string;
}

export interface OrderPreferences {
  measurementUnit: "inch" | "cm" | "ft" | "m";
  defaultOrderStatus: "Pending" | "Processing" | "Printing";
}

export interface NotificationSettings {
  newOrders: boolean;
  orderUpdates: boolean;
  newCustomers: boolean;
  emailNotifications: boolean;
}

export interface AdminSettings {
  business: BusinessSettings;
  orderPreferences: OrderPreferences;
  notifications: NotificationSettings;
}

export const getAdminSettings = async () => {
  const response = await api.get("/settings/admin");
  return response.data.data as AdminSettings;
};

export const updateAdminSettings = async (data: Partial<AdminSettings>) => {
  const response = await api.put("/settings", data);
  return response.data;
};

export const getPublicBusinessSettings = async () => {
  const response = await api.get("/settings");
  return response.data.data.business as BusinessSettings;
};

// ==========================================
// USER / ADMIN PROFILE
// ==========================================

export interface AccountProfile {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
  customerType: "individual" | "business";
  phone: string;
  companyName: string;
  address: string;
  gstNumber: string;
  createdAt?: string;
  isEmailVerified?: boolean;
  emailVerifiedAt?: string | null;
}

export interface AdminProfile {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
}

export interface UpdateAccountProfileData {
  name: string;
  email: string;
  phone: string;
  customerType: "individual" | "business";
  companyName: string;
  address: string;
  gstNumber: string;
}

// Get logged-in user's profile
export const getAccountProfile = async () => {
  const response = await api.get("/auth/me");
  return response.data.user as AccountProfile;
};

// Update logged-in user's profile
export const updateAccountProfile = async (data: UpdateAccountProfileData) => {
  const response = await api.put("/auth/me", data);
  return response.data;
};

// ==========================================
// ADMIN PROFILE (EXISTING FUNCTIONS)
// ==========================================

export const getAdminProfile = async () => {
  const response = await api.get("/auth/me");
  return response.data.user as AdminProfile;
};

export const updateAdminProfile = async (data: {
  name: string;
  email: string;
}) => {
  const response = await api.put("/auth/me", data);
  return response.data;
};

// ==========================================
// PASSWORD MANAGEMENT
// ==========================================

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

// Change admin password
export const changeAdminPassword = async (data: ChangePasswordData) => {
  const response = await api.put("/auth/change-password", data);
  return response.data;
};

// Change customer password
export const changeAccountPassword = async (data: ChangePasswordData) => {
  const response = await api.put("/auth/change-password", data);
  return response.data;
};

// ==========================================
// EMAIL CHANGE VERIFICATION
// ==========================================

export interface RequestEmailChangeResponse {
  success: boolean;
  message: string;
  email: string;
  expiresIn: number;
  resendAfter: number;
}

export interface VerifyEmailChangeResponse {
  success: boolean;
  message: string;
  email: string;
}

// Request OTP for a new email address
export const requestEmailChangeOTP = async (newEmail: string) => {
  const response = await api.post("/auth/request-email-change", { newEmail });

  return response.data as RequestEmailChangeResponse;
};

// Verify OTP and update account email
export const verifyEmailChangeOTP = async (newEmail: string, otp: string) => {
  const response = await api.post("/auth/verify-email-change", {
    newEmail,
    otp,
  });

  return response.data as VerifyEmailChangeResponse;
};
