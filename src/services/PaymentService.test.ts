import { payments } from "../data/payments";
import { PaymentService } from "./PaymentService";

afterEach(() => {
  jest.useRealTimers();
});

test("getPayment returns the matching payment after the simulated delay", async () => {
  jest.useFakeTimers();
  const service = new PaymentService();

  const result = service.getPayment(3);
  jest.advanceTimersByTime(1000);

  await expect(result).resolves.toEqual(payments[2]);
});

test("getPayment returns undefined for an unknown payment ID", async () => {
  jest.useFakeTimers();
  const service = new PaymentService();

  const result = service.getPayment(999);
  jest.advanceTimersByTime(1000);

  await expect(result).resolves.toBeUndefined();
});
