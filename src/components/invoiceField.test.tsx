import { fireEvent, render, screen } from "@testing-library/react";
import InvoiceField from "./invoiceField";
import type { Invoice } from "../services/InvoiceService";
import type { Payment } from "../services/PaymentService";

const payment: Payment = {
  id: 1,
  senderName: "Apollo Creed",
  amount: 100,
  currency: "USD",
};

const invoices: Invoice[] = [
  { id: 1, customerName: "Apollo Creed" },
  { id: 2, customerName: "Hideo Kojima" },
];

test("assigns the selected invoice when it matches the sender", () => {
  const onAssignInvoice = jest.fn();
  render(
    <InvoiceField
      payment={payment}
      invoices={invoices}
      onAssignInvoice={onAssignInvoice}
    />,
  );

  fireEvent.change(screen.getByLabelText("Select invoice"), {
    target: { value: "Apollo Creed" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Assign payment" }));

  expect(onAssignInvoice).toHaveBeenNthCalledWith(1, invoices[0], false);
  expect(onAssignInvoice).toHaveBeenNthCalledWith(2, invoices[0], true);
  expect(
    screen.queryByText("Selected invoice does not match the payment sender name."),
  ).not.toBeInTheDocument();
});

test("shows a warning and does not assign an invoice that does not match", () => {
  const onAssignInvoice = jest.fn();
  render(
    <InvoiceField
      payment={payment}
      invoices={invoices}
      onAssignInvoice={onAssignInvoice}
    />,
  );

  fireEvent.change(screen.getByLabelText("Select invoice"), {
    target: { value: "Hideo Kojima" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Assign payment" }));

  expect(
    screen.getByText("Selected invoice does not match the payment sender name."),
  ).toBeInTheDocument();
  expect(onAssignInvoice).toHaveBeenCalledWith(invoices[1], false);
  expect(onAssignInvoice).not.toHaveBeenCalledWith(invoices[1], true);
});

test("filters and suggests invoices by customer name", () => {
  render(
    <InvoiceField
      payment={payment}
      invoices={invoices}
      onAssignInvoice={() => {}}
    />,
  );

  const search = screen.getByLabelText("Find an invoice");
  const suggestions = document.querySelector("datalist");
  expect(suggestions?.querySelectorAll("option")).toHaveLength(0);

  fireEvent.change(search, { target: { value: "Apollo" } });

  expect(
    screen.getByRole("option", { name: "1 — Apollo Creed" }),
  ).toBeInTheDocument();
  expect(screen.queryByRole("option", { name: "2 — Hideo Kojima" })).toBeNull();

  expect(suggestions?.querySelector("option")).toHaveAttribute(
    "value",
    "1 — Apollo Creed",
  );
  expect(search).toHaveAttribute("list", suggestions?.id);

  fireEvent.change(search, { target: { value: "1 — Apollo Creed" } });
  expect(screen.getByLabelText("Select invoice")).toHaveValue("Apollo Creed");
});
