import { invoices } from "../data/invoices";

export interface Invoice {
  id: number;
  customerName: string;
  assignedPayment?: number;
}

export class InvoiceService {

  // Added timeouts to all functions to simulate delay of real api calls
  async getInvoices() {

    await new Promise((resolve) => setTimeout(resolve, 1000));
    // following comment be used for testing error handling in useInvoiceService hook
    // throw new Error("InvoiceService API error fetching invoices, please try again later");
    return JSON.stringify(invoices);
  }

  async assignPayment(invoice: Invoice, paymentId: number) {
    // hypothetical post request to store the assignment of the payment to the invoice
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return JSON.stringify({
      "status": "success",
      "message": "Payment as assigned"
    }
    )
  }
}