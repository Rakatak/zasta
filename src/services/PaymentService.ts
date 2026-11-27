import { payments } from "../data/payments";

export interface Payment {
  id: number;
  senderName: string
  amount: number;
	currency: string;
}

export class PaymentService {
  
  // Added timeouts to all functions to simulate delay of real api calls

  async getPayment(id: number) {    
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // following comment be used for testing error handling in usePaymentService hook
    // throw new Error("PaymentService API error fetching payment, please try again later");
    const res = payments.find((payment) => payment.id === id);
    return JSON.stringify(res);
  }
}
