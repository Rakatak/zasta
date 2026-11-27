import { payments } from "../data/payments";
import type { Payment } from "../types";

export class PaymentService {
  // Added timeouts to all functions to simulate delay of real api calls

  async getPayment(id: number): Promise<Payment | undefined> {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // following comment be used for testing error handling in usePaymentService hook
    // throw new Error("PaymentService API error fetching payment, please try again later");
    return payments.find((payment) => payment.id === id);
  }
}
