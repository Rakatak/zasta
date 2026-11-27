export interface Invoice {
  id: number;
  customerName: string;
  assignedPayment?: number | null;
}

export interface Payment {
  id: number;
  senderName: string;
  amount: number;
  currency: string;
}

export interface InvoiceAssignmentResult {
  status: "success";
  message: string;
}
