import { invoices } from "../data/invoices";
import type { Invoice, InvoiceAssignmentResult } from "../types";

export class InvoiceService {
  // Added timeouts to all functions to simulate delay of real api calls
  async getInvoices(): Promise<Invoice[]> {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // following comment be used for testing error handling in useInvoiceService hook
    // throw new Error("InvoiceService API error fetching invoices, please try again later");
    return invoices;
  }

  async assignPayment(
    invoice: Invoice,
    paymentId: number,
  ): Promise<InvoiceAssignmentResult> {
    // hypothetical post request to store the assignment of the payment to the invoice
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      status: "success",
      message: "Payment as assigned",
    };
  }
}