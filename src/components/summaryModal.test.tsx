import { fireEvent, render, screen } from "@testing-library/react";
import SummaryModal, { type AssignedSplit } from "./summaryModal";
import type { Invoice } from "../services/InvoiceService";

const invoice: Invoice = { id: 1, customerName: "Apollo Creed" };
const splits: AssignedSplit[] = [
  { id: "platform", name: "Platform fee", amount: 4.5 },
  { id: "merchant", name: "Remaining merchant amount", amount: 95.5 },
];

const formatAmount = (amount: number) =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "USD",
  })
    .format(amount)
    .replace(/\u00a0/g, " ");

test("shows split details and confirms only after review", () => {
  const onConfirm = jest.fn();
  render(
    <SummaryModal
      open
      splits={splits}
      currency="USD"
      invoice={invoice}
      onClose={() => {}}
      onConfirm={onConfirm}
    />,
  );

  expect(screen.getByRole("dialog")).toBeInTheDocument();
  expect(screen.getByText("Platform fee").nextElementSibling).toHaveTextContent(
    formatAmount(4.5),
  );
  expect(
    screen.getByText("Total assigned").nextElementSibling,
  ).toHaveTextContent(formatAmount(100));

  const confirmButton = screen.getByRole("button", {
    name: "Confirm assignment",
  });
  expect(confirmButton).toBeDisabled();

  fireEvent.click(
    screen.getByRole("checkbox", {
      name: "I have reviewed these splits and confirm they are correct.",
    }),
  );
  expect(confirmButton).toBeEnabled();

  fireEvent.click(confirmButton);
  expect(onConfirm).toHaveBeenCalledTimes(1);
});

test("does not render when closed", () => {
  render(
    <SummaryModal
      open={false}
      splits={splits}
      invoice={invoice}
      onClose={() => {}}
      onConfirm={() => {}}
    />,
  );

  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("closes when the close button is clicked", () => {
  const onClose = jest.fn();
  render(
    <SummaryModal
      open
      splits={splits}
      invoice={invoice}
      onClose={onClose}
      onConfirm={() => {}}
    />,
  );

  fireEvent.click(screen.getByRole("button", { name: "Close summary" }));

  expect(onClose).toHaveBeenCalledTimes(1);
});
