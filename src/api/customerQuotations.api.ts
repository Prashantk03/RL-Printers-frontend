
import api from "./axios";

export interface CustomerQuotation {
  _id: string;
  quotationNumber: string;
  customerDetails: {
    name: string;
    email: string;
    phone: string;
    companyName?: string;
  };
  items: {
    description: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    amount: number;
  }[];
  subtotal: number;
  discount: number;
  taxableAmount: number;
  gstRate: number;
  gstAmount: number;
  grandTotal: number;
  validUntil: string;
  status: "Sent" | "Accepted" | "Rejected" | "Expired";
  termsAndConditions?: string;
  sentAt?: string;
  respondedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AcceptedOrder {
  _id: string;
  quotationId: string;
  totalAmount: number;
  status: "Pending" | "Processing" | "Printing" | "Completed" | "Cancelled";
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Fetch all customer quotations
export const getMyQuotations = async () => {
  const response = await api.get<ApiResponse<CustomerQuotation[]>>(
    "/customer/quotations"
  );

  return response.data.data;
};

// Fetch a single quotation
export const getMyQuotationById = async (id: string) => {
  const response = await api.get<ApiResponse<CustomerQuotation>>(
    `/customer/quotations/${id}`
  );

  return response.data.data;
};

// Download quotation PDF
export const downloadMyQuotationPdf = async (id: string) => {
  const response = await api.get(
    `/customer/quotations/${id}/pdf`,
    {
      responseType: "blob",
    }
  );

  return response.data as Blob;
};

// Accept quotation and create an order
export const acceptMyQuotation = async (id: string) => {
  const response = await api.post<ApiResponse<AcceptedOrder>>(
    `/customer/quotations/${id}/accept`
  );

  return response.data;
};
