
import api from "./axios";

export interface EnquiryAttachment {
  url: string;
  publicId: string;
  originalName: string;
  format: string;
  resourceType: string;
}

export interface Enquiry {
  _id: string;
  customerId: {
    _id: string;
    name: string;
    email: string;
  } | null;

  customerName: string;
  email: string;
  phone: string;
  companyName?: string;

  service: string;
  quantity?: number;
  width?: number;
  height?: number;
  measurementUnit?: "inch" | "cm" | "ft" | "m";
  material?: string;
  description: string;
  selectedSize?: string;

  attachments: string[];
  attachmentDetails?: EnquiryAttachment[];

  status:
    | "New"
    | "In Progress"
    | "Quoted"
    | "Converted"
    | "Closed";

  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryResponse {
  success: boolean;
  data: Enquiry[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface EnquiryFilters {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

export const getEnquiries = async (
  filters: EnquiryFilters = {}
): Promise<EnquiryResponse> => {
  const response = await api.get("/enquiries", {
    params: filters,
  });

  return response.data;
};

export interface CreateEnquiryPayload {
  customerName: string;
  email: string;
  phone: string;
  service: string;
  description: string;

  companyName?: string;
  quantity?: number;
  width?: number;
  height?: number;
  measurementUnit?: "inch" | "cm" | "ft" | "m";
  material?: string;
  selectedSize?: string;
  attachment?: File | null;
}

export const createEnquiry = async (
  enquiryData: CreateEnquiryPayload
) => {
  const formData = new FormData();

  Object.entries(enquiryData).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") {
      return;
    }

    if (key === "attachment") {
      if (value instanceof File) {
        formData.append("attachment", value);
      }
      return;
    }

    formData.append(key, String(value));
  });

  const response = await api.post("/enquiries", formData);

  return response.data;
};
