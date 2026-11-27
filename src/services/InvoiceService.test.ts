import { invoices } from "../data/invoices";
import { InvoiceService } from "./InvoiceService";

afterEach(() => {
  jest.useRealTimers();
});

test("getInvoices returns the invoices after the simulated delay", async () => {
  jest.useFakeTimers();
  const service = new InvoiceService();

  const result = service.getInvoices();
  jest.advanceTimersByTime(1000);

  await expect(result).resolves.toEqual(invoices);
});
