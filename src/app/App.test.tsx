import { render, screen } from "@testing-library/react";
import App from "./App";

// Mock the useInvoiceService hook to return a fixed list of invoices
jest.mock("../hooks/useInvoiceService", () => ({
  useInvoiceService: () => ({
    invoices: [{ id: 1, customerName: "The Undertaker" }],
    loading: false,
    error: null,
  }),
}));

// Mock the usePaymentService hook to return a fixed payment object
jest.mock("../hooks/usePaymentService", () => ({
  usePaymentService: () => ({
    payment: {
      id: 1,
      senderName: "The Undertaker",
      amount: 1000000,
      currency: "USD",
    },
    pLoading: false,
    pError: null,
  }),
}));

test("renders payment details and fee splitter", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: "Payment details" }),
  ).toBeInTheDocument();
  expect(screen.getByText("The Undertaker")).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /Fee splitter \| Total amount:/ }),
  ).toBeInTheDocument();
});
