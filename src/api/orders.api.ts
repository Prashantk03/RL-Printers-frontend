
import api from "./axios";

export interface OrderItem {
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  amount: number;
}

export interface CustomerOrder {
  _id: string;
  user: string;
  quotationId?: {
    _id?: string;
    quotationNumber: string;
  } | null;
  printingType: string;
  quantity: number;
  width?: number;
  height?: number;
  unit?: string;
  items?: OrderItem[];
  totalAmount?: number;
  price?: number;
  message?: string;
  status:
    | "Pending"
    | "Processing"
    | "Printing"
    | "Completed"
    | "Cancelled";
  createdAt: string;
  updatedAt: string;
}

export interface OrderTimeline {
  orderId: string;
  currentStatus: CustomerOrder["status"];
  isCancelled: boolean;
  timeline: {
    step: string;
    completed: boolean;
  }[];
}

// Fetch logged-in customer's orders
export const getMyOrders = async () => {
  const response = await api.get<CustomerOrder[]>("/orders/my");
  return response.data;
};

// Fetch individual order details
export const getMyOrderById = async (id: string) => {
  const response = await api.get<CustomerOrder>(`/orders/${id}`);
  return response.data;
};

// Fetch order timeline
export const getMyOrderTimeline = async (id: string) => {
  const response = await api.get<OrderTimeline>(
    `/orders/${id}/timeline`
  );

  return response.data;
};
