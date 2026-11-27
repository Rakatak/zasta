import { render, screen } from "@testing-library/react";
import PaymentDetails from "./paymentDetails";
import type { Payment } from "../services/PaymentService";

const payment: Payment = {
  id: 1,
  senderName: "Rey Mysterio",
  amount: 619,
  currency: "USD",
};

const formattedAmount = (amount: number, currency: string) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency,
  })
    .format(amount)
    .replace(/\u00a0/g, " ");

test("renders the payment details", () => {
  render(<PaymentDetails payment={payment} />);

  expect(
    screen.getByRole("heading", { name: "Payment details" }),
  ).toBeInTheDocument();
  expect(
    screen.getByText("Payment amount").parentElement,
  ).toHaveTextContent(formattedAmount(payment.amount, payment.currency));
  expect(screen.getByText(payment.senderName)).toBeInTheDocument();
  expect(screen.getByText(payment.id)).toBeInTheDocument();
});

test("renders updated payment details when the payment changes", () => {
  const { rerender } = render(<PaymentDetails payment={payment} />);
  const updatedPayment: Payment = {
    id: 2,
    senderName: "Shawn Michaels",
    amount: 777,
    currency: "EUR",
  };

  rerender(<PaymentDetails payment={updatedPayment} />);

  expect(screen.getByText(updatedPayment.senderName)).toBeInTheDocument();
  expect(screen.getByText(updatedPayment.id)).toBeInTheDocument();
  expect(
    screen.getByText("Payment amount").parentElement,
  ).toHaveTextContent(
    formattedAmount(updatedPayment.amount, updatedPayment.currency),
  );
});

test("formats the amount as USD when the payment currency is empty", () => {
  render(<PaymentDetails payment={{ ...payment, currency: "" }} />);

  expect(
    screen.getByText("Payment amount").parentElement,
  ).toHaveTextContent(formattedAmount(payment.amount, "USD"));
});
